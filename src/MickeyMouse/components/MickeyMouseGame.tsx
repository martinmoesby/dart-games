import React from 'react';
import { MickyMouseContext } from '../state/context';
import MickeyMouseLegend from './MickeyMouseLegend';
import UserTargetList from './UserTargetList';

const MickeyMouseGame = () => {

    const { state } =React.useContext(MickyMouseContext)

    return (                    
        <React.Fragment>
            <div className="col text-secondary h2 my-3">Runde: {state.CurrentRound} af {state.TotalRounds} </div>
                                    
            <div className="row justify-content-between">
                <div className="col-5">
                    <UserTargetList playerid={1} active={state.ActivePlayer === 1} />
                </div>
                <MickeyMouseLegend />
                <div className="col-5">
                    <UserTargetList playerid={2} active={state.ActivePlayer === 2} />
                </div>
            </div>
    </React.Fragment>

    );
}

export default MickeyMouseGame;