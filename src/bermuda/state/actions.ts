import { IPlayer } from "../model/Player";
import { IScore } from "../model/Score";

export enum  ActionType {
    SetPlayer,
    AddPlayer,
    AddScore,
}

export interface SetPlayer {
    type: ActionType.SetPlayer,
    payload:number
}

export interface AddPlayer {
    type: ActionType.AddPlayer,
    payload:IPlayer
}

export interface AddScore {
    type:ActionType.AddScore,
    payload:IScore
}

export type BermudaGameActions = SetPlayer | AddPlayer| AddScore;