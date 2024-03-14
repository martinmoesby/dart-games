import { IPlayerBase } from "../../../models/IPlayerBase";
import { ITarget } from "./Target";

export interface IPlayer extends IPlayerBase {
    targets: ITarget[];
    hitRequirement : number
}