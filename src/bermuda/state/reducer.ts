import { Status } from "../../common/Status";
import { IPlayer, Player } from "../model/Player";
import { IScore } from "../model/Score";
import  {
    ActionType,
    AddPlayer1,
    AddPlayer2,
    AddScore,
    BermudaGameActions,
    SetActivePlayer,
    StartGame,
    StartNextRound,
    ResetGame,
    NewGame
} from "./actions"

import { IBermudaGameState, initialBermudaGameState } from "./state";

export function bermudaGameReduce (
    state: IBermudaGameState,
    action:BermudaGameActions
): IBermudaGameState {

    switch (action.type) {
      case ActionType.AddPlayer1:
        state.player1 = action.payload;
        return { ...state };

      case ActionType.AddPlayer2:
        state.player2 = action.payload;

        return { ...state };

      case ActionType.SetActivePlayer:
        state.activePlayerId = action.payload;
        return { ...state };

      case ActionType.AddScore:
        let score = action.payload;
        const addScoreState: IBermudaGameState = { ...state };

        const addScoreNewPlayer =
          state.activePlayerId === 1
            ? { ...addScoreState.player1! }
            : { ...addScoreState.player2! };
        
        const addScoreNewPlayer2 =
            state.activePlayerId !== 1
              ? { ...addScoreState.player1! }
              : { ...addScoreState.player2! };
  
            addScoreNewPlayer.addScore(score);

        if (score.value === 0) {
          addScoreNewPlayer.zeroScoreCount++;
        } else {
            addScoreNewPlayer.zeroScoreCount = 0;
        }
        if (state.activePlayerId === 2)
          addScoreState.activeField++;

        if (addScoreState.activeField > 10 || addScoreNewPlayer.zeroScoreCount === 3)
        {
          if (addScoreNewPlayer.totalScore(10) > addScoreNewPlayer2.totalScore(10) && addScoreNewPlayer.zeroScoreCount !== 3) 
          {
            addScoreNewPlayer.wonSets++;
          }

          if (addScoreNewPlayer2.totalScore(10) > addScoreNewPlayer.totalScore(10) || addScoreNewPlayer.zeroScoreCount === 3) 
          {
            addScoreNewPlayer2.wonSets++;
          }

          if (addScoreNewPlayer.totalScore(10) === addScoreNewPlayer2.totalScore(10) && addScoreNewPlayer.zeroScoreCount)
          {
            addScoreNewPlayer2.wonSets++;
            addScoreNewPlayer.wonSets++;
          }

        }

        if (state.activePlayerId === 1) {
          addScoreState.player1 = { ...addScoreNewPlayer };
          addScoreState.player2 = { ...addScoreNewPlayer2 };
          addScoreState.activePlayerId = 2;
        } else {
          addScoreState.player2 = { ...addScoreNewPlayer };
          addScoreState.player1 = { ...addScoreNewPlayer2 };          
          addScoreState.activePlayerId = 1;
        }
 
        if (addScoreState.activeField > 10 || addScoreNewPlayer.zeroScoreCount === 3){

            addScoreState.GameStatus = Status.FInished;
        }

        return addScoreState;

      case ActionType.StartGame:
        state.GameStatus = Status.InProgress;
        return { ...state };

      case ActionType.StartNextRound:
        const newPlayer1 = new Player(1, state.player2!.name);
        newPlayer1.wonSets = state.player2!.wonSets;

        const newPlayer2 = new Player(2, state.player1!.name);
        newPlayer2.wonSets = state.player1!.wonSets;

        if (state.useRunningTotals) {
          newPlayer2.startScore = state.player1!.totalScore(10);
          newPlayer1.startScore = state.player2!.totalScore(10);
        }

        newPlayer1.initScores();
        newPlayer2.initScores();

        const nextRoundState: IBermudaGameState = { ...state };

        nextRoundState.player1 = newPlayer1;
        nextRoundState.player2 = newPlayer2;
        nextRoundState.activeField = 1;
        nextRoundState.activePlayerId = 1;
        nextRoundState.activeRound++;
        nextRoundState.GameStatus = Status.InProgress;

        console.log("Player1:", nextRoundState.player1!);
        console.log("Player2:", nextRoundState.player2!);

        return { ...nextRoundState };

      case ActionType.NewGame:
        const newGameState =  { ...initialBermudaGameState };
        newGameState.player1=null;
        newGameState.player2=null;

        return newGameState;

      case ActionType.ResetGame:
        const resetGamePlayer1 = new Player(1, state.player2!.name);
        const resetGamePlayer2 = new Player(2, state.player1!.name);
        const resetGameState: IBermudaGameState = { ...initialBermudaGameState };
        resetGameState.player1 = resetGamePlayer1;
        resetGameState.player2 = resetGamePlayer2;
        resetGameState.GameStatus = Status.InProgress;
        return resetGameState;

      default:
        const gameState = { ...initialBermudaGameState };
        return gameState;
    }
}


// Public helper functions

export const setPlayer = (player:IPlayer) : SetActivePlayer => ({
    type:ActionType.SetActivePlayer,
    payload:player.id
});

export const addPlayer1 = (player:IPlayer) : AddPlayer1 => ({
    type:ActionType.AddPlayer1,
    payload:player
});

export const addPlayer2 = (player:IPlayer) : AddPlayer2 => ({
    type:ActionType.AddPlayer2,
    payload:player
});

export const addScore = (score:IScore) : AddScore => ({
    type:ActionType.AddScore,
    payload: score
});

export const startGame = (Rounds:number, UseRunningTotals:boolean) : StartGame => ({
    type:ActionType.StartGame,
    payload: { Rounds, UseRunningTotals }
});

export const startNextRound = () : StartNextRound => ({
    type:ActionType.StartNextRound
});

export const resetGame = () : ResetGame => ({
    type:ActionType.ResetGame
});

export const startNewGame = () : NewGame => ({
    type:ActionType.NewGame
});