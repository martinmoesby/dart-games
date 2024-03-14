import { IPlayerBase } from "../../../models/IPlayerBase";
import { IScore } from "./Score";

export interface IPlayer extends IPlayerBase {
    handicap:number,
    currentScore:number,
    scores: IScore[],
}