import { IPlayerBase } from "../../models/IPlayerBase";
import { IScore, Score } from "./Score";

export interface IPlayer extends IPlayerBase {
    scores: IScore[],
    totalScore: number,
    addScore(score:IScore) : void
}

export class Player implements IPlayer {

    id:number;
    name: string;
    wonSets: number=0;
    scores :IScore[] = [];
    totalScore: number = 0;
    
    constructor(id:number,name:string) {
        this.scores = [];
        this.id = id;
        this.name = name;
        this.initScores();
    }

    initScores = () => {
        this.scores.push(new Score(15,0,0));
        this.scores.push(new Score(16,0,0));
        this.scores.push(new Score("D",0,0));
        this.scores.push(new Score(17,0,0));
        this.scores.push(new Score("T",0,0));
        this.scores.push(new Score(18,0,0));
        this.scores.push(new Score(19,0,0));
        this.scores.push(new Score(41,0,0));
        this.scores.push(new Score(20,0,0));
        this.scores.push(new Score("B",0,0));
    }

    getScore = (): number  => {
        if (this.scores.length !== 0)
            return this.scores.reduce((sum, current) => { return sum + current.getScoreValue() }, 0);
        return 0;
    }


    addScore = (score:IScore):void => {

        var updatedItem = this.scores.find((element) => { return element.field === score.field});

        if (updatedItem !== undefined) {
            updatedItem = score;
            this.totalScore = this.getScore();
        }
        
    }
}