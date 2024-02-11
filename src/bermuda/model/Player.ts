import { IPlayerBase } from "../../models/IPlayerBase";
import { IScore, Score } from "./Score";

export interface IPlayer extends IPlayerBase {
    scores: IScore[],
    startScore:number,
    addScore(score:IScore) : void,
    totalScore(roundNumber:number) : number,
    initScores() : void,
    zeroScoreCount: number
}

export class Player implements IPlayer {

    id:number;
    name: string;
    startScore: number = 0;
    wonSets: number=0;
    scores :IScore[] = [];
    zeroScoreCount: number = 0;
    
    constructor(id:number,name:string) {
        this.id = id;
        this.name = name;
        this.initScores();
    }

    initScores = () => {
        console.log("Player ", this.id," - Scores:", this.scores);

        this.scores =[];
        console.log("Player ", this.id," - Scores:", this.scores);

        this.scores.push(new Score(15,undefined,this.startScore));
        this.scores.push(new Score(16,undefined));
        this.scores.push(new Score("D",undefined));
        this.scores.push(new Score(17,undefined));
        this.scores.push(new Score("T",undefined));
        this.scores.push(new Score(18,undefined));
        this.scores.push(new Score(19,undefined));
        this.scores.push(new Score(41,undefined));
        this.scores.push(new Score(20,undefined));
        this.scores.push(new Score("B",undefined));
        console.log("Player ", this.id," - Scores:", this.scores);

    }

    addScore = (score:IScore):void => {
        console.log("Adding score to player:", this);

        var updatedItem = this.scores.find((element) => { return element.field === score.field});

        if (updatedItem !== undefined) {
            updatedItem.value = score.value;
        }

        if (score.value === 0) {
            this.zeroScoreCount++;
            console.log("Incrementing the Zero score count", this.zeroScoreCount);
        }
        else  
        {
            this.zeroScoreCount = 0;
            console.log("Resetting the Zero score count", this.zeroScoreCount);
        }
        
    }

    totalScore = (roundNumber:number):number  => {

        const totalScore: number = this.scores
            .sort((a:IScore, b:IScore) => a.fieldOrder - b.fieldOrder)
            .filter(item => item.fieldOrder <= roundNumber)
            .reduce((sum, current) => {
                return current.value === 0 ? 
                    Number(((sum+current.initialScore)/2).toFixed(0)) : 
                    current.value !== undefined ?
                        sum += current.value + current.initialScore :
                        sum += current.initialScore;

            },0);
        
        
        // .map((targetObj:IScore, index:number) => {
        //     if (index <= roundNumber) {
        //         if (targetObj.value === 0) {
        //             sum = Number((sum/2).toFixed(0));
        //         } else {
        //             sum += targetObj.value;
        //         } 
        //     }
        // });
        return totalScore;
    }
}