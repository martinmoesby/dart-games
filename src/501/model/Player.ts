import { IScore } from "./Score";

export interface IPlayer {
    id:number,
    name:string,
    handicap:number,
    currentScore:number,
    wonSets: number,
    scores: IScore[]
}