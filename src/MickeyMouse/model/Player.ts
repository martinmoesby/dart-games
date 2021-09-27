import { ITarget } from "./Target";

export interface IPlayer {
    id:number;
    name: string;
    targets: ITarget[];
    wonSets: number;
    hitRequirement : number
}