import { IPlayer } from "../model/Player";

export interface IMickeyMouseGameState {
    player1 : IPlayer | null,
    player2 : IPlayer | null,
    winner : IPlayer | null,
    TotalRounds : number,
    GameStatus: Status
    CurrentRound: number
    LastRoundWinner: IPlayer | null;
    ActivePlayer:number
}

export enum Status {
    NotStarted = "Not Started",
    InProgress = "In progress",
    FInished = "Finished"
}

export const initialMickeyMouseGameState: IMickeyMouseGameState = {
    player1: null,
    player2: null,
    winner: null,
    LastRoundWinner : null,
    TotalRounds: 1,
    CurrentRound: 1,
    GameStatus : Status.NotStarted,
    ActivePlayer:1
}