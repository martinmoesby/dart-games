import React, { useReducer } from 'react';
import UserInput, { IUserInputProps } from './UserInput';
import MickeyMouseGameSettings from './MickeyMouseGameSettings';
import UserTargetList from './UserTargetList';
import MickeyMouseLegend from './MickeyMouseLegend';
import { mickeyMousGameReducer, newGame, switchPlayer } from '../state/reducer';
import { initialMickeyMouseGameState, Status } from '../state/state';
import { MickyMouseContext } from '../state/context';
import * as Icons from 'react-bootstrap-icons';

export interface IMickeyMouseProps {
    noOfhits: number,
    noOfSets: number,
    canStart: boolean,
    currentSet: number,
    targetsPlayer1: { value: string, count: number }[],
    targetsPlayer2: { value: string, count: number }[],
}

const MickeyMouse: React.FC = () => {

    const [state, dispatch] = useReducer(mickeyMousGameReducer, initialMickeyMouseGameState);

    const p1Props: IUserInputProps = {
        color: "green",
        placeholdertext: "Angiv Grøn spiller/hold",
        iconSize: 24,
        playerId: 1,
    }

    const p2Props: IUserInputProps = {
        playerId: 2,
        color: "red",
        placeholdertext: "Angiv Rød spiller/hold",
        iconSize: 24,
    }

    return (
        <MickyMouseContext.Provider value={{ state, dispatch }} >
            <div className="container-fluid">
                {/* <div className="row mt-3 mb-3">
                    <h1 className="text-success text-center">Mickey Mouse Game</h1>
                </div> */}
                {state.GameStatus === Status.NotStarted ? <MickeyMouseGameSettings /> : null}
                {state.GameStatus === Status.FInished ?

                    <React.Fragment>
                        <div className="col-12 text-center h3" >Game won by {state.winner!.name} </div>
                        <div className="text-center">
                            <button onClick={() => dispatch(newGame())} className="btn btn-success btn-lg m-4 p-4">NYT SPIL</button>
                        </div>
                    </React.Fragment>
                    :
                    <React.Fragment>
                        {state.GameStatus === Status.InProgress ?
                            <div className="col text-secondary h2 my-2">Runde: {state.CurrentRound} af {state.TotalRounds} </div>
                            : null}
                        <div className="row justify-content-start">
                            <div className="col-5">
                                {state.player1 ? <UserTargetList playerid={1} active={state.ActivePlayer === 1} /> : <UserInput {...p1Props} />}
                            </div>
                            <div className="col-1 bg-secondary rounded border">
                                <MickeyMouseLegend />
                            </div>
                            <div className="col-5">
                                {state.player2 ? <UserTargetList playerid={2} active={state.ActivePlayer === 2} /> : <UserInput {...p2Props} />}
                            </div>
                        </div>
                        <div className="d-grid col-11 gap-2">
                        <button className="btn btn-success btn-lg" onClick={() => dispatch(switchPlayer(state.ActivePlayer=== 1 ? 2 :1))}>
                            {state.ActivePlayer === 2 ?
                            <Icons.ArrowRight size="48" color="white" /> :
                            <Icons.ArrowLeft size="48" color="white" />
                            }
                        </button>
                        </div>
                    </React.Fragment>
                }
            </div>
        </MickyMouseContext.Provider>
    );
}

export default MickeyMouse;
