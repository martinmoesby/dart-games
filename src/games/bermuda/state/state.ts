import { Status } from "../../../common/Status";
import { IPlayer } from "../model/Player";

export interface IBermudaGameState {
    player1: IPlayer | null,
    player2: IPlayer | null,
    rounds: number,
    activeRound:number,
    activePlayerId:number|null,
    activeField:number,
    totalFields:10|11|12,
    GameStatus:Status,
    useRunningTotals:boolean,
    useFullBermudaRules:boolean,
    include41InBermudaRules:boolean

}

export const initialBermudaGameState:IBermudaGameState = {
    player1:null,
    player2:null,
    rounds:3,
    activeRound:1,
    activePlayerId:1,
    activeField:1,
    totalFields:10,
    useRunningTotals:true,
    useFullBermudaRules:false,
    include41InBermudaRules:true,
    GameStatus:Status.NotStarted
}