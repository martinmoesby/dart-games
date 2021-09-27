import React, { useReducer } from 'react';
import * as Icons from 'react-bootstrap-icons';

import UserInput, { IUserInputProps } from './UserInput';
import MickeyMouseGameSettings from './MickeyMouseGameSettings';
import UserTargetList from './UserTargetList';
import MickeyMouseLegend from './MickeyMouseLegend';
import { mickeyMousGameReducer, newGame } from '../state/reducer';
import { initialMickeyMouseGameState } from '../state/state';
import { Status } from '../../common/Status';
import { MickyMouseContext } from '../state/context';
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
                {/* <div className="row mt-3 mb-3">
                    <h1 className="text-success text-center">Mickey Mouse Game</h1>
                </div> */}
                {state.GameStatus === Status.NotStarted ? <MickeyMouseGameSettings /> : null}
                {state.GameStatus === Status.FInished ?

                    <React.Fragment>
                        <div className="col-12 text-center my-5 py-5"> 
                            <Icons.TrophyFill size="128" color="Gold" />
                            <h1 className="mt-4">Vinder: {state.winner!.name}</h1>
                            {/* <h2 className="mt-4">med {state.winner!.wonSets} runder ud af {state.TotalRounds} runder</h2> */}
                        </div>
                        <div className="text-center">
                            <button onClick={() => dispatch(newGame())} className="btn btn-success btn-lg m-4 p-4">NYT SPIL</button>
                        </div>
                    </React.Fragment>
                    :
                    <React.Fragment>
                        {state.GameStatus === Status.InProgress ?
                            <div className="col text-secondary h2 my-3">Runde: {state.CurrentRound} af {state.TotalRounds} </div>
                            : null}
                        <div className="row justify-content-between">
                            <div className="col-5">
                                {state.player1 ? <UserTargetList playerid={1} active={state.ActivePlayer === 1} /> : <UserInput {...p1Props} />}
                            </div>
                            <MickeyMouseLegend />
                            <div className="col-5">
                                {state.player2 ? <UserTargetList playerid={2} active={state.ActivePlayer === 2} /> : <UserInput {...p2Props} />}
                            </div>
                        </div>
                    </React.Fragment>
                }
        </MickyMouseContext.Provider>
    );
}

export default MickeyMouse;
