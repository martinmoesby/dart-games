import { Status } from "../../common/Status";
import { IPlayer } from "../model/Player";
import { IScore } from "../model/Score";
import  {
    ActionType,
    AddPlayer1,
    AddPlayer2,
    AddScore,
    BermudaGameActions,
    SetActivePlayer,
    StartGame
} from "./actions"

import { IBermudaGameState, initialBermudaGameState } from "./state";

export function bermudaGameReduce (
    state: IBermudaGameState,
    action:BermudaGameActions
): IBermudaGameState {

    switch (action.type) {

        case ActionType.AddPlayer1:
            state.player1 = action.payload;
            return {...state};

        case ActionType.AddPlayer2:
            state.player2 = action.payload;
            
            return {...state}

        case ActionType.SetActivePlayer:
            state.activePlayerId = action.payload
            return {...state};

        case ActionType.AddScore:
            let score = action.payload;
            
            if (state.activePlayerId === 1) {
                state.player1!.addScore(score);
                state.activePlayerId = 2;
            } else {
                state.player2!.addScore(score);
                state.activePlayerId=1;
            }
            return {...state};

        case ActionType.StartGame:
            state.GameStatus = Status.InProgress;
            return  {...state}

        default:
            const gameState = {...initialBermudaGameState}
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

export const startGame = () : StartGame => ({
    type:ActionType.StartGame
});