import { Status } from "../../../common/Status";
import { IPlayer } from "../model/Player";
import { IScore } from "../model/Score";
import {
  addPlayerScore,
  nextGame,
  removeLastScore,
} from "./domain";
import { IFive0OneGameState, initialFive0OneGameState } from "./state";

const player = (
  id: number,
  name: string,
  currentScore: number,
  handicap = 0,
  wonSets = 0,
  scores: IScore[] = []
): IPlayer => ({
  id,
  name,
  handicap,
  currentScore,
  wonSets,
  scores,
});

const gameState = (
  overrides: Partial<IFive0OneGameState> = {}
): IFive0OneGameState => ({
  ...initialFive0OneGameState,
  player1: player(1, "Player 1", 501),
  player2: player(2, "Player 2", 501),
  status: Status.InProgress,
  ...overrides,
});

describe("501 domain", () => {
  test("next game resets each player using its own handicap", () => {
    const state = gameState({
      gameScore: 501,
      player1: player(1, "Player 1", 0, 20, 2),
      player2: player(2, "Player 2", 0, 40, 1),
    });

    const result = nextGame(state);

    expect(result.player1?.currentScore).toBe(481);
    expect(result.player2?.currentScore).toBe(461);
    expect(result.player1?.wonSets).toBe(0);
    expect(result.player2?.wonSets).toBe(0);
  });

  test("undo restores an ordinary score and switches to the player who threw it", () => {
    const state = gameState({
      activePlayerId: 2,
      player1: player(1, "Player 1", 421, 0, 0, [
        {
          value: 80,
          darts: 3,
          setId: 1,
          turnNumber: 1,
          newTotalScore: 421,
          isClosing: false,
        },
      ]),
    });

    const result = removeLastScore(state);

    expect(result.player1?.currentScore).toBe(501);
    expect(result.player1?.scores).toHaveLength(0);
    expect(result.activePlayerId).toBe(1);
  });

  test("undo reverses a closing score, won leg, and finished match", () => {
    const closingScore: IScore = {
      value: 32,
      darts: 2,
      setId: 1,
      turnNumber: 1,
      newTotalScore: 0,
      isClosing: true,
    };
    const state = gameState({
      activePlayerId: 2,
      status: Status.FInished,
      winner: 1,
      roundOver: true,
      totalSets: 3,
      player1: player(1, "Player 1", 0, 0, 2, [closingScore]),
    });

    const result = removeLastScore(state);

    expect(result.player1?.wonSets).toBe(1);
    expect(result.player1?.currentScore).toBe(32);
    expect(result.roundOver).toBe(false);
    expect(result.status).toBe(Status.InProgress);
    expect(result.winner).toBeNull();
  });

  test("undo with no score leaves state unchanged", () => {
    const state = gameState();

    expect(removeLastScore(state)).toBe(state);
  });

  test("adding a closing score sets round over and the match winner", () => {
    const state = gameState({
      totalSets: 3,
      player1: player(1, "Player 1", 32, 0, 1),
    });

    const result = addPlayerScore(state, 1, "*2");

    expect(result.player1?.currentScore).toBe(0);
    expect(result.player1?.wonSets).toBe(2);
    expect(result.roundOver).toBe(true);
    expect(result.status).toBe(Status.FInished);
    expect(result.winner).toBe(1);
  });
});
