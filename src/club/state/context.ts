import React from "react";
import { ClubmanagerActions } from "./actions";
import { ICLubManagerState, initialCLubManagerState } from "./state";

export const ClubmanagerContext = React.createContext<{
    state:ICLubManagerState,
    dispatch:React.Dispatch<ClubmanagerActions>
}>({
    state:initialCLubManagerState,
    dispatch: () => undefined
});