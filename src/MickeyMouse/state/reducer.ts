import { IPlayer } from "../model/Player";
import { IHit, ITarget } from "../model/Target";
import { ActionType, HitPlayerTarget, MickeyMouseGameActions, RemoveTargetHit, SetPlayer1, SetPlayer2 , SetGameRounds } from "./actions";
import { IMickeyMouseGameState, Status} from "./state";

export function mickeyMousGameReducer(state: IMickeyMouseGameState, action: MickeyMouseGameActions): IMickeyMouseGameState {


    switch (action.type) {
        case ActionType.SetPlayer1:
            state.player1 = action.payload;
            state.player1.targets = initPlayerTargets(state.player1);

            if (state.player1 && state.player2) {
                state.GameStatus = Status.InProgress;
            }
            // Define targets based on player's hit-requirements
            // state.player1.tar
            // const p1State = {
            //      ...state, 
            //      player1:{
            //          ...state.player1,
            //          targets:[...initPlayerTargets(action.payload) ]
            //     };
            
            //     if (p1State.player1 && p1State.player2)
            //         p1State.GameStatus= Status.InProgress;
            
            // return { ...p1State}
            return {...state}
        case ActionType.SetPlayer2:
            state.player2 = action.payload;
            state.player2.targets = initPlayerTargets(state.player2);

            if (state.player1 && state.player2) {
                state.GameStatus = Status.InProgress;
            }
        //     console.log(state.player2);
        //     const p2State = {
        //         ...state, player2: initPlayerTargets(action.payload) 
        //        };
           
        //        if (p2State.player1 && p2State.player2)
        //            p2State.GameStatus= Status.InProgress;
           
        //    return { ...p2State}
            return {...state};

        case ActionType.HitPlayerTarget:

//            const newTargets = addPlayerHit(action.payload.playerid === 1 ? [...state.player1!.targets] : [...state.player2!.targets], action.payload.targetid);

            const newTargets = (action.payload.playerid === 1 ? [...state.player1!.targets] : [...state.player2!.targets]);

            console.log("Adding hit");
            const hitTarget = newTargets.find(tg => {
                return tg.id === action.payload.targetid;
            });
        
            if (hitTarget) {
                const newTarget = {...hitTarget}
                newTarget.count = hitTarget.count-1;
        
                newTargets.splice(newTargets.indexOf(hitTarget),1);
        
                console.log("removing hit - targets",newTargets, "Hit target:", hitTarget, "new target:", newTarget);
        
                newTargets.push(newTarget);
                //return [...targets, newTarget]
            }
            
            console.log("Updated Targets :", newTargets);

            if (action.payload.playerid === 1) {
                state.player1!.targets = [...newTargets];
            }

            if (action.payload.playerid === 2) {
                state.player2!.targets = [...newTargets];
            }

            
            let newState: IMickeyMouseGameState = {
                ...state,
                player1: {
                    ...state.player1!,
                    targets: [...state.player1!.targets]
                },
                player2: {
                    ...state.player2!,
                    targets: [...state.player2!.targets]
                }
            }
            console.log(newState);
            return newState;

        case ActionType.RemovePlayerHit:

            const newTargets2 = removePlayerHit(action.payload.playerid === 1 ? [...state.player1!.targets] : [...state.player2!.targets]
                    , action.payload.targetid
                    ,action.payload.playerid === 1 ? state.player1?.hitRequirement: state.player2?.hitRequirement);

            if (action.payload.playerid === 1) {
                state.player1!.targets = [...newTargets2];
            }

            if (action.payload.playerid === 2) {
                state.player2!.targets = [...newTargets2];
            }

            let newState2: IMickeyMouseGameState = {
                ...state,
                player1: {
                    ...state.player1!,
                    targets: [...state.player1!.targets]
                },
                player2: {
                    ...state.player2!,
                    targets: [...state.player2!.targets]
                }
            }
            return newState2;
        case ActionType.SetGameRounds:
            return { 
                ...state,
                TotalRounds: action.payload,
            }
        default:
            return state;
    }
}

// internal Helper functions

const initPlayerTargets = (player: IPlayer): ITarget[] => {

    const { hitRequirement } = player;
    const targets:ITarget[] = [];

    for (let targetCount = 0; targetCount < 8; targetCount++) {
        targets.push({
            count: hitRequirement,
            id: targetCount,
            value: (20 - targetCount).toString()
        });
    };

    targets.push({
        count : hitRequirement,
        id : 10,
        value: "D"
    })

    targets.push({
        count :hitRequirement,
        id :11,
        value:"T"
    });

    targets.push({
        count :hitRequirement,
        id :12,
        value:"B"
    });
    
    return targets;
}

// const addPlayerHit = (targets: ITarget[], targetid: number): ITarget[] => {
//     console.log("Adding hit");
//     const hitTarget = targets.find(tg => {
//         return tg.id === targetid;
//     });

//     if (hitTarget) {
//         const newTarget = {...hitTarget}
//         newTarget.count--;

//         targets.splice(targets.indexOf(hitTarget),1);

//         console.log("removing hit - targets",targets, "Hit target:", hitTarget, "new target:", newTarget);

//         return [...targets, newTarget]
//     }
//     return [...targets];
// }

const removePlayerHit = (targets: ITarget[], targetid: number, totalhits: number | undefined): ITarget[] => {
    console.log("Removing hit");
    const hitTarget = targets.find(tg => {
        return tg.id === targetid;
    });

    if (hitTarget && hitTarget.count < (totalhits ? totalhits : 3)) {
        hitTarget.count++;
        return [...targets]
    }
    return [...targets];
}

//Public helper functions
export const setPlayer1 = (player: IPlayer): SetPlayer1 => ({
    type: ActionType.SetPlayer1,
    payload: player
});

export const setPlayer2 = (player: IPlayer): SetPlayer2 => ({
    type: ActionType.SetPlayer2,
    payload: player
});

export const targetHit = (hit: IHit): HitPlayerTarget => ({
    type: ActionType.HitPlayerTarget,
    payload: hit
});

export const removeHit = (hit: IHit): RemoveTargetHit => ({
    type: ActionType.RemovePlayerHit,
    payload: hit
});

export const setRounds = (noOfRounds:number) : SetGameRounds => ({
    type:ActionType.SetGameRounds,
    payload:noOfRounds
});
