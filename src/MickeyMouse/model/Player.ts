import { ITarget } from "./Target";

export interface IPlayer {
    id:number;
    name: string;
    targets: ITarget[];
    wonSets: number;
    hitRequirement : number
    // addTarget(target: Target) : void;
    // removeTarget(target: Target): void;
}

// export class Player implements IPlayer {

//     name: string;
//     targets: Target[];
//     wonSets: number;

//     constructor(public id:number) {
//         this.id=id;
//         this.name = '';
//         this.targets = [];
//         this.wonSets = 0;
//         //this.initTargets(noOfHits);
//     }

//     addTarget(target: Target) {
//         if (!this.targets) this.targets = [];
//         this.targets.push(target);
//     }

//     removeTarget(target: Target) {
//         if (this.targets) {
//             this.targets.filter(trg => {
//                 return trg.value !== target.value;
//             });
//         }
//     }

//     initTargets(noOfHits: number): void {

//         for (let targetCount = 0; targetCount < 8; targetCount++) {
//             this.addTarget(new Target(targetCount, (20-targetCount).toString(), noOfHits))
//         };

//         this.addTarget(new Target(10, 'D', noOfHits));
//         this.addTarget(new Target(11, 'T', noOfHits));
//         this.addTarget(new Target(12, 'B', noOfHits));
//     }
// }