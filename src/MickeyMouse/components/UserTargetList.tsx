import React, { useContext, useEffect } from 'react';
import { ITarget } from '../model/Target';
import { MickyMouseContext } from '../state/context';
import UserTargets from './UserTargets';

interface ITargetListProps {
    playerid: number
}

const TargetList: React.FunctionComponent<ITargetListProps> = (props) => {

    const { state: { player1}, state:{player2}, state: { CurrentRound} } = useContext(MickyMouseContext);

    useEffect(() => {

    },[player1]);

    const { playerid } = props;
    
    const player =  playerid === 1 ? player1 : player2;

    if (playerid === 1)
        console.log(player);

    const targets = player?.targets;

    return (
        <React.Fragment>
            <div className="row d-flex justify-content-around">
                <div className="col-3 text-center text-secondary">Runde: {CurrentRound}</div>
                <div className="col-5 h3"><h3>{player?.name}</h3></div>
                <div className="col-1 text-center text-secondary pr-2">{player?.wonSets}</div>
            </div>
            { targets?.sort((a:ITarget,b:ITarget) => a.id - b.id).map((targetObj:ITarget, index:number) => {
                return <UserTargets key={index}  playerId = {playerid} target={targetObj} hitsPrTarget={player?.hitRequirement} />
            })}
        </React.Fragment>
    )
};


export default TargetList;
