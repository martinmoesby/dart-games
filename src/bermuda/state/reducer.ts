import { IPlayer } from "../model/Player";
import { IScore } from "../model/Score";
import  {
    ActionType,
    AddPlayer,
    AddScore,
    BermudaGameActions,
    SetPlayer
} from "./actions"

import { IBermudaGameState, initialBermudaGameState } from "./state";

export function bermudaGameReduce (
    state: IBermudaGameState,
    action:BermudaGameActions
): IBermudaGameState {

    switch (action.type) {

        case ActionType.AddPlayer:
            return state;

        case ActionType.SetPlayer:
            return state;

        case ActionType.AddScore:
            return state;

        default:
            const gameState = {...initialBermudaGameState}
            return gameState;
    }
}


// Public helper functions

export const setPlayer = (player:IPlayer) : SetPlayer => ({
    type:ActionType.SetPlayer,
    payload:player.id
});

export const addPlayer = (player:IPlayer) : AddPlayer => ({
    type:ActionType.AddPlayer,
    payload:player
});

export const addScore = (score:IScore) : AddScore => ({
    type:ActionType.AddScore,
    payload:score
});