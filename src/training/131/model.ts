export interface IOneThreeOneRound {
    target:number;
    round:number;
    scores:IOneThreeOneRoundScore[];
}

export interface IOneThreeOneRoundScore {
    score:number|null;
    darts:number|null;
}