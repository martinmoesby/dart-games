import { ApplicationUser, Club } from "../model/ClubModels";

export enum ActionType {
    SetClub,
    SetUser
}

export interface SetClub {
    type:ActionType.SetClub,
    payload:Club
}
export interface SetUser {
    type:ActionType.SetUser,
    payload:ApplicationUser
}

export type ClubmanagerActions = SetClub | SetUser;