import { IPlayer } from "./Player";

export interface IGame {
    player1?:IPlayer;
    player2?:IPlayer;
    sets: number;   
    gameover:boolean;
    winner:IPlayer|undefined;
}


// export class Game implements IGame {
//     player1?:Player;
//     player2?:Player;
//     sets: number;   
//     gameover:boolean;
//     winner:Player|undefined;
    
//     constructor(p1?:Player, p2?:Player, sets:number = 3) {
//         this.player1=p1;
//         this.player2=p2;
//         this.sets = sets;
//         this.gameover = false;
//         this.winner = undefined;
//     }

//     removeTarget(target:Target, player: Player){

//         if (player.name === this.player1!.name) {
//             this.player1!.removeTarget(target);
//             if (this.player1!.targets.length === 0){
//                 this.gameover = true;
//                 this.winner = this.player1;
//             }
//         } else {
//             this.player2!.removeTarget(target);
//             if (this.player2!.targets.length === 0){
//                 this.gameover = true;
//                 this.winner = this.player2;
//             }            
//         }
//     }

//     addSetToPlayer(player: Player){
        
//         if (this.gameover) {
//             throw new Error("Game over - game won by " + this.winner?.name);
//         }

//         if (this.player1!.id === player.id)
//         {
//             this.player1!.wonSets = this.player1!.wonSets +1;
//             if (this.player1!.wonSets >= this.sets/2)
//             {
//                 this.gameover = true;
//                 this.winner = this.player1;
//             }
//         } 
        
//         if (this.player2!.id === player.id)
//         {
//             this.player2!.wonSets = this.player2!.wonSets +1;
//             if (this.player2!.wonSets >= this.sets/2)
//             {
//                 this.gameover = true;
//                 this.winner = this.player2;
//             }
//         }
//     }
// }

