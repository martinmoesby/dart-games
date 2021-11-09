import { ApplicationUser, Club } from "../model/ClubModels";

export interface ICLubManagerState {
    currentClub:Club |null,
    currentUser:ApplicationUser | null
}

export const initialCLubManagerState:ICLubManagerState = {
    currentClub:null,
    currentUser:null
}