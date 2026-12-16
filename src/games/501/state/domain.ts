import { Guid } from "guid-typescript";
import { Status } from "../../../common/Status";
import { IPlayer } from "../model/Player";
import { IScore } from "../model/Score";
import { IFive0OneGameState, initialFive0OneGameState } from "./state";

export type EnteredScore = number | "*1" | "*2" | "*3";

export const setPlayer = (
  state: IFive0OneGameState,
  player: IPlayer
): IFive0OneGameState => {
  if (player.id === 1) {
    return { ...state, player1: player };
  }

  if (player.id === 2) {
    return { ...state, player2: player };
  }

  return state;
};

export const setGameSettings = (
  state: IFive0OneGameState,
  settings: {
    score: 170 | 301 | 501 | 701 | 1001;
    rounds: number;
    tiebreak: number;
    tiebreakAllROunds: boolean;
    roundsType: number;
    startPlayerId: number;
    showSuggestions: boolean;
  }
): IFive0OneGameState => ({
  ...state,
  roundStartPlayerId: settings.startPlayerId,
  activePlayerId: settings.startPlayerId,
  totalSets: settings.rounds,
  gameScore: settings.score,
  tiebrakValue: settings.tiebreak,
  roundsTypeBestOf: settings.roundsType,
  tiebreakAllRounds: settings.tiebreakAllROunds,
  showSuggestions: settings.showSuggestions,
  status: Status.InProgress,
  player1: {
    ...state.player1!,
    currentScore: settings.score - state.player1!.handicap,
  },
  player2: {
    ...state.player2!,
    currentScore: settings.score - state.player2!.handicap,
  },
});

export const createScore = (
  enteredScore: EnteredScore,
  currentScore: number,
  totalScoresCount: number,
  setId: number
): IScore => {
  let value = 0;
  let darts = 3;
  let isClosing = false;

  if (enteredScore === "*1" || enteredScore === "*2" || enteredScore === "*3") {
    darts = Number(enteredScore.replace("*", ""));
    value = currentScore;
    isClosing = true;
  } else {
    value = enteredScore;
    isClosing = currentScore - value === 0;
  }

  return {
    value,
    darts,
    newTotalScore: currentScore - value,
    turnNumber: totalScoresCount + 1,
    setId,
    isClosing,
  };
};

export const addPlayerScore = (
  state: IFive0OneGameState,
  playerId: number,
  enteredScore: EnteredScore
): IFive0OneGameState => {
  const playerKey = playerId === 1 ? "player1" : "player2";
  const player = state[playerKey];

  if (!player) {
    return state;
  }

  const scores = [...player.scores];
  const newScore = createScore(
    enteredScore,
    player.currentScore,
    scores.length,
    state.activeSet
  );
  scores.push(newScore);

  const currentScore = player.currentScore - newScore.value;
  const updatedPlayer: IPlayer = {
    ...player,
    currentScore,
    scores,
    wonSets:
      currentScore === 0 ? player.wonSets + 1 : player.wonSets,
  };

  let nextState: IFive0OneGameState = {
    ...state,
    activePlayerId: playerId === 1 ? 2 : 1,
    roundOver: currentScore === 0,
    [playerKey]: updatedPlayer,
  };

  if (state.roundsTypeBestOf === 0) {
    if (updatedPlayer.wonSets > state.totalSets / 2) {
      nextState = {
        ...nextState,
        status: Status.FInished,
        winner: playerId,
      };
    }
  } else if (
    nextState.player1!.wonSets + nextState.player2!.wonSets >=
    state.totalSets
  ) {
    nextState = {
      ...nextState,
      status: Status.FInished,
      winner:
        nextState.player1!.wonSets > nextState.player2!.wonSets
          ? 1
          : 2,
    };
  }

  return nextState;
};

export const nextRound = (
  state: IFive0OneGameState
): IFive0OneGameState => {
  const roundStartPlayerId = state.roundStartPlayerId === 1 ? 2 : 1;

  return {
    ...state,
    roundOver: false,
    activeSet: state.activeSet + 1,
    roundStartPlayerId,
    activePlayerId: roundStartPlayerId,
    player1: {
      ...state.player1!,
      currentScore: state.gameScore - state.player1!.handicap,
    },
    player2: {
      ...state.player2!,
      currentScore: state.gameScore - state.player2!.handicap,
    },
  };
};

export const nextGame = (
  state: IFive0OneGameState
): IFive0OneGameState => ({
  ...state,
  roundOver: false,
  status: Status.InProgress,
  activeSet: 1,
  roundStartPlayerId: 1,
  activePlayerId: 1,
  player1: {
    ...state.player1!,
    wonSets: 0,
    currentScore: state.gameScore - state.player1!.handicap,
    scores: [],
  },
  player2: {
    ...state.player2!,
    wonSets: 0,
    currentScore: state.gameScore - state.player2!.handicap,
    scores: [],
  },
  sessionId: Guid.create().toString(),
});

export const newGame = (): IFive0OneGameState => ({
  ...initialFive0OneGameState,
  status: Status.NotStarted,
  player1: null,
  player2: null,
  sessionId: Guid.create().toString(),
});

export const switchPlayers = (
  state: IFive0OneGameState
): IFive0OneGameState => {
  if (!state.player1 || !state.player2) {
    return state;
  }

  return {
    ...state,
    player1: { ...state.player2, id: 1 },
    player2: { ...state.player1, id: 2 },
  };
};

export const removeLastScore = (
  state: IFive0OneGameState
): IFive0OneGameState => {
  const playerIdToUndo = state.activePlayerId === 1 ? 2 : 1;
  const playerKey = playerIdToUndo === 1 ? "player1" : "player2";
  const player = state[playerKey];

  if (!player) {
    return state;
  }

  const scores = [...player.scores];
  const removedScore = scores.pop();

  if (!removedScore) {
    return state;
  }

  const updatedPlayer: IPlayer = {
    ...player,
    currentScore: player.currentScore + removedScore.value,
    scores,
    wonSets: removedScore.isClosing
      ? Math.max(0, player.wonSets - 1)
      : player.wonSets,
  };

  return {
    ...state,
    activePlayerId: playerIdToUndo,
    roundOver: false,
    status: Status.InProgress,
    winner: null,
    [playerKey]: updatedPlayer,
  };
};
