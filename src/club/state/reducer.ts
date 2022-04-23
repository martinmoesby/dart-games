// import { ApplicationUser, Club } from "../model/ClubModels";
// import { ActionType, ClubmanagerActions, SetClub, SetUser } from "./actions";
// import { ICLubManagerState } from "./state";

// export function clubmanagerReducer(
//   state: ICLubManagerState,
//   action: ClubmanagerActions
// ): ICLubManagerState {
//   switch (action.type) {
    
//     case ActionType.SetClub:
//       console.log(action.payload);
//       return { ...state, currentClub: { ...action.payload } };

//     case ActionType.SetUser:
//       console.log(action.payload);
//       return { ...state, currentUser: { ...action.payload } };

//     default:
//       return state;
//   }
// }

// export const setClub = (club:Club) : SetClub=> ({
//     type:ActionType.SetClub,
//     payload:club
// });

// export const setUser = (user:ApplicationUser) : SetUser=> ({
//     type:ActionType.SetUser,
//     payload:user
// });

export {};