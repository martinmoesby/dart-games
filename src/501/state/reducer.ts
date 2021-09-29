import { Status } from "../../common/Status";
import { IPlayer } from "../model/Player";
import { IScore } from "../model/Score";
import { ActionType, AddGameScore, Five0OneGameActions, NewRound, SetGameSettings, SetPlayer, StartGame, SwitchPlayers } from "./actions";
import { IFive0OneGameState } from "./state";

export function five0OneGameReducer(state: IFive0OneGameState, action: Five0OneGameActions): IFive0OneGameState {

    switch (action.type) {

        case ActionType.SetPlayer:
            const setPlayerState = { ...state }
            if (action.payload.id === 1) {
                return {
                    ...setPlayerState,
                    player1: action.payload
                }
            }
            if (action.payload.id === 2) {
                return {
                    ...setPlayerState,
                    player2: action.payload
                }
            }

            return state

        case ActionType.SetGameSettings:
            const p1Hcp = state.player1!.handicap;
            const p2Hcp = state.player2!.handicap;
            const s = {
                ...state,
                roundStartPlayerId:action.payload.startPlayerId,
                activePlayerId:action.payload.startPlayerId,
                totalSets: action.payload.rounds,
                gameScore: action.payload.score,
                tiebrakValue: action.payload.tiebreak,
                roundsTypeBestOf: action.payload.roundsType,
                tiebreakAllRounds: action.payload.tiebreakAllROunds,
                status: Status.InProgress,
                player1: {
                    ...state.player1!,
                    currentScore: action.payload.score - p1Hcp
                },
                player2: {
                    ...state.player2!,
                    currentScore: action.payload.score - p2Hcp
                }
            }
            return s;

        case ActionType.StartGame:
            return state;

        case ActionType.AddPlayerScore:

            const newAddScoreState: IFive0OneGameState = { ...state }; // shallow copy

            const newScores = action.payload.playerId === 1 ?
                [...newAddScoreState.player1!.scores] :
                [...newAddScoreState.player2!.scores];

            const playerCurrentScore = action.payload.playerId === 1 ? newAddScoreState.player1!.currentScore : newAddScoreState.player2!.currentScore;
            const newScore = createScore(action.payload.score, playerCurrentScore, newScores.length, newAddScoreState.activeSet);
            newScores.push(newScore);

            const newPlayerCurrentScore = playerCurrentScore - newScore.value;

            if (action.payload.playerId === 1) {
                newAddScoreState.player1 = {
                    ...newAddScoreState.player1!, // Shallow copy
                    currentScore: newPlayerCurrentScore,
                    scores: newScores,
                    wonSets : newPlayerCurrentScore === 0 ? newAddScoreState.player1!.wonSets +1 : newAddScoreState.player1!.wonSets
                };
            };

            if (action.payload.playerId === 2) {
                newAddScoreState.player2 = {
                    ...newAddScoreState.player2!,
                    currentScore: playerCurrentScore - newScore.value,
                    scores: newScores,
                    wonSets : newPlayerCurrentScore === 0 ? newAddScoreState.player2!.wonSets +1 : newAddScoreState.player2!.wonSets
                };
            };
            newAddScoreState.activePlayerId = action.payload.playerId === 1 ? 2 : 1;

            if (newPlayerCurrentScore === 0)
                newAddScoreState.roundOver = true;

            if (newAddScoreState.roundsTypeBestOf === 0)
            {
                if (newAddScoreState.player1!.wonSets > newAddScoreState.totalSets / 2) {
                    newAddScoreState.status = Status.FInished;
                    newAddScoreState.winner = 1
                } else if (newAddScoreState.player2!.wonSets > newAddScoreState.totalSets / 2) {
                    newAddScoreState.status = Status.FInished;
                    newAddScoreState.winner = 2
                };
            } else if (newAddScoreState.roundsTypeBestOf === 1) {
                if (newAddScoreState.player1!.wonSets + newAddScoreState.player2!.wonSets >= newAddScoreState.totalSets)
                {
                    newAddScoreState.status = Status.FInished;
                    newAddScoreState.winner = newAddScoreState.player1!.wonSets > newAddScoreState.player2!.wonSets ? 1 : 2
                }
            }

            return newAddScoreState;

        case ActionType.NewRound:
            const p1Hcp_ = state.player1!.handicap;
            const p2Hcp_ = state.player2!.handicap;

            const roundStartPlayerId = state.roundStartPlayerId === 1 ? 2 : 1;

            const newRoundState = {...state
                ,roundOver:false
                ,activeSet: state.activeSet+1
                ,roundStartPlayerId: roundStartPlayerId
                ,activePlayerId: roundStartPlayerId
            };

            newRoundState.player1 = {...state.player1!
                ,currentScore: state.gameScore - p1Hcp_
            }

            newRoundState.player2 = {...state.player2!
                ,currentScore: state.gameScore - p2Hcp_
            }

            return newRoundState;

        case ActionType.SwitchPlayer:
            // const swithPlayerState = {...state};
            // const tempPlayer = {...swithPlayerState.player2!};
            // swithPlayerState.player2 = {...swithPlayerState.player1!};
            // swithPlayerState.player1 =  tempPlayer;

            // return swithPlayerState;
            return state;
        default:
            return state;
    }
}

// const checkForWinner = () => {

// }

const createScore = (s: number | "*1" | "*2" | "*3", current: number, totalScoresCount: number, set: number): IScore => {
    let sc: number = 0;
    let d: number = 3;
    let c:boolean = false;
    switch (s) {
        case "*1":
            d = 1;
            sc = current;
            c=true;
            break;
        case "*2":
            d = 2;
            sc = current;
            c=true;
            break;
        case "*3":
            sc = current;
            c=true;
            break;
        default:
            sc = s;
            c = current - sc === 0
            break;
    }

    const score: IScore = {
        value: sc,
        darts: d,
        newTotalScore: current - sc,
        turnNumber: totalScoresCount + 1,
        setId: set,
        isClosing:c
    }

    return score;
};

// Public helper functions

export const addPlayerScore = (playerId: number, score: number | "*1" | "*2" | "*3"): AddGameScore => ({
    type: ActionType.AddPlayerScore,
    payload: { playerId, score }
})

export const setPlayer = (player: IPlayer): SetPlayer => ({
    type: ActionType.SetPlayer,
    payload: player
});

export const setGameSettings = (score: 170|301|501|701|1001, rounds: number, tiebreak: number, tiebreakAllROunds: boolean, roundsType: number, startPlayerId:number): SetGameSettings => ({
    type: ActionType.SetGameSettings,
    payload: { rounds, score, tiebreak, tiebreakAllROunds, roundsType, startPlayerId }
});

export const startGame = (): StartGame => ({
    type: ActionType.StartGame
});

export const newRound = (player:IPlayer) : NewRound => ({
    type:ActionType.NewRound,
    payload:player
});

export const switchPlayers = () : SwitchPlayers => ({
    type:ActionType.SwitchPlayer
});