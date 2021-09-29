import { IPlayer } from "./Player";
import { IScore } from "./Score";

export class GameStats {
    private setScores: IScore[] = [];
    private allScores: IScore[];

    private getScoreGroup = (queryLable: ScoreLable): ScoreGroup => {

        let s: number = 0;

        switch (queryLable) {
            case "0-19":
                s = this.setScores.filter(flt => {
                    return flt.value < 20;
                }).length;
                break;
            case "20-39":
                s = this.setScores.filter(flt => {
                    return flt.value >= 20 && flt.value < 40;
                }).length;
                break;
            case "40-59":
                s = this.setScores.filter(flt => {
                    return flt.value >= 40 && flt.value < 60;
                }).length;
                break;
            case "60-79":
                s = this.setScores.filter(flt => {
                    return flt.value >= 60 && flt.value < 80;
                }).length;
                break;
            case "80-99":
                s = this.setScores.filter(flt => {
                    return flt.value >= 80 && flt.value < 100;
                }).length;
                break;
            case "100-119":
                s = this.setScores.filter(flt => {
                    return flt.value >= 100 && flt.value < 120;
                }).length;
                break;
            case "120-139":
                s = this.setScores.filter(flt => {
                    return flt.value >= 120 && flt.value < 140;
                }).length;
                break;
            case "140-159":
                s = this.setScores.filter(flt => {
                    return flt.value >= 140 && flt.value < 160;
                }).length;
                break;
            case "160-180":
                s = this.setScores.filter(flt => {
                    return flt.value >= 160;
                }).length;
                break;
            default:
                break;
        }

        return { ScoresCount: s, Lable: queryLable };

    }

    constructor(public player: IPlayer) {
        this.player = player;
        this.allScores = player.scores;
     }

    getAllDarts = ():{set:number, darts:number}[] => {

        const distinctSets = [...new Set(this.allScores.map(x => x.setId))];
        const result: {set:number, darts:number}[] = [];

        for (let index = 0; index < distinctSets.length; index++) {
            
            const element = this.allScores.filter(flt => {
                return flt.setId === distinctSets[index];
            }).reduce((sum, current) => {return sum + current.darts},0);
            
            result.push({set:index+1, darts:element});
            
        }
        return result;
    }

    getScore = (set:number) => {
        this.setScores = this.allScores.filter(flt => {
            return flt.setId === set
        });
        return this.setScores.reduce((sum, current) => { return sum + current.value }, 0);
    }

    getDarts = (set:number): number => {
        this.setScores = this.allScores.filter(flt => {
            return flt.setId === set
        });
        return this.setScores.reduce((sum, current) => { return sum + current.darts }, 0);
    }

    getClosings = (): IScore[] => {
        return this.allScores
            .filter(flt => { return flt.isCLosing })
            ;
    }

    getTon = (set:number): number => {
        this.setScores = this.allScores.filter(flt => {
            return flt.setId === set
        });

        return this.setScores.filter(flt => {
            return flt.value >= 100
        }).length;
    }

    getPlusTon = (set:number): number => {
        this.setScores = this.allScores.filter(flt => {
            return flt.setId === set
        });
        return this.setScores.filter(flt => {
            return flt.value > 100
        }).length;
    }

    get180s = (set:number): number => {
        this.setScores = this.allScores.filter(flt => {
            return flt.setId === set
        });
        return this.setScores.filter(flt => {
            return flt.value === 180
        }).length;
    }

    getScoreGroups = (): ScoreGroup[] => {
        const groups: ScoreGroup[] = [];

        groups.push(this.getScoreGroup("0-19"));
        groups.push(this.getScoreGroup("20-39"));
        groups.push(this.getScoreGroup("40-59"));
        groups.push(this.getScoreGroup("60-79"));
        groups.push(this.getScoreGroup("80-99"));
        groups.push(this.getScoreGroup("100-119"));
        groups.push(this.getScoreGroup("120-139"));
        groups.push(this.getScoreGroup("140-159"));
        groups.push(this.getScoreGroup("160-180"));

        return groups;
    }
}

type ScoreGroup = {
    Lable:ScoreLable,
    ScoresCount:number
}

type ScoreLable = "0-19" | "20-39" | "40-59" | "60-79" | "80-99" | "100-119" | "120-139" | "140-159" | "160-180";

