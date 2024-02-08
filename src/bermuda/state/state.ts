import { Status } from "../../common/Status";
import { IPlayer } from "../model/Player";

export interface IBermudaGameState {
    player1: IPlayer | null,
    player2: IPlayer | null,
    rounds: number,
    activeRound:number,
    activePlayerId:number|null,
    activeField:number,
    GameStatus:Status

}

export const initialBermudaGameState:IBermudaGameState = {
    player1:null,
    player2:null,
    rounds:3,
    activeRound:1,
    activePlayerId:null,
    activeField:1,
    GameStatus:Status.NotStarted
}