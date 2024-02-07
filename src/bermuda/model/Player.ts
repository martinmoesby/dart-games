import { IPlayerBase } from "../../models/IPlayerBase";
import { IScore, Score } from "./Score";

export interface IPlayer extends IPlayerBase {
    scores: IScore[],
    totalScore: number,
    addScore(field: 15 | 16 | "D" | 17 | "T" | 18 | 19 | 41 | 20 | "B",hits:number | undefined, value:number | undefined) : void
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
        return this.scores.reduce((sum, current) => { return sum + current.getScoreValue() }, 0);
    }


    addScore(field: 15 | 16 | "D" | 17 | "T" | 18 | 19 | 41 | 20 | "B",hits:number | undefined, value:number | undefined) {
        var updatedItem = this.scores.find((element) => { return element.field === field});

        if (updatedItem !== undefined) {
            if (hits !== undefined) {
                updatedItem.hits = hits;
            }
            if (value !== undefined) {
                updatedItem.value = value;
            }
            this.totalScore = this.getScore();
        }
        
    }
}