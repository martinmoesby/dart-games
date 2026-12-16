import { IPlayer } from "../model/Player";
import {
  ActionType,
  AddGameScore,
  Five0OneGameActions,
  NewGame,
  NewRound,
  NextGame,
  RemoveLastScore,
  SetGameSettings,
  SetPlayer,
  StartGame,
  SwitchPlayers,
} from "./actions";
import {
  addPlayerScore as addPlayerScoreToState,
  newGame as createNewGame,
  nextGame as createNextGame,
  nextRound as createNextRound,
  removeLastScore as removeLastScoreFromState,
  setGameSettings as applyGameSettings,
  setPlayer as setPlayerInState,
  switchPlayers as switchPlayersInState,
} from "./domain";
import { IFive0OneGameState } from "./state";

export function five0OneGameReducer(
  state: IFive0OneGameState,
  action: Five0OneGameActions
): IFive0OneGameState {
  switch (action.type) {
    case ActionType.SetPlayer:
      return setPlayerInState(state, action.payload);

    case ActionType.SetGameSettings:
      return applyGameSettings(state, action.payload);

    case ActionType.StartGame:
      return state;

    case ActionType.AddPlayerScore:
      return addPlayerScoreToState(
        state,
        action.payload.playerId,
        action.payload.score
      );

    case ActionType.NextRound:
      return createNextRound(state);

    case ActionType.NextGame:
      return createNextGame(state);

    case ActionType.NewGame:
      return createNewGame();

    case ActionType.SwitchPlayer:
      return switchPlayersInState(state);

    case ActionType.RemoveLastScore:
      return removeLastScoreFromState(state);

    default:
      return state;
  }
}

export const addPlayerScore = (
  playerId: number,
  score: number | "*1" | "*2" | "*3"
): AddGameScore => ({
  type: ActionType.AddPlayerScore,
  payload: { playerId, score },
});

export const setPlayer = (player: IPlayer): SetPlayer => ({
  type: ActionType.SetPlayer,
  payload: player,
});

export const setGameSettings = (
  score: 170 | 301 | 501 | 701 | 1001,
  rounds: number,
  tiebreak: number,
  tiebreakAllROunds: boolean,
  roundsType: number,
  startPlayerId: number,
  showSuggestions: boolean
): SetGameSettings => ({
  type: ActionType.SetGameSettings,
  payload: {
    rounds,
    score,
    tiebreak,
    tiebreakAllROunds,
    roundsType,
    startPlayerId,
    showSuggestions,
  },
});

export const startGame = (): StartGame => ({
  type: ActionType.StartGame,
});

export const newRound = (_player: IPlayer): NewRound => ({
  type: ActionType.NextRound,
  payload: _player,
});

export const nextGame = (): NextGame => ({
  type: ActionType.NextGame,
});

export const newGame = (): NewGame => ({
  type: ActionType.NewGame,
});

export const switchPlayers = (): SwitchPlayers => ({
  type: ActionType.SwitchPlayer,
});

export const removeLastScore = (): RemoveLastScore => ({
  type: ActionType.RemoveLastScore,
});
