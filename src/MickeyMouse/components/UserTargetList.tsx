import React, { useContext } from 'react';
import { ITarget } from '../model/Target';
import { MickyMouseContext } from '../state/context';
import UserTargets from './UserTargets';

interface ITargetListProps {
    playerid: number,
    active:boolean
}

const TargetList: React.FunctionComponent<ITargetListProps> = (props) => {

    const { state: { player1}, state:{player2} } = useContext(MickyMouseContext);

    const { playerid, active } = props;
    
    const player =  playerid === 1 ? player1 : player2;

    const targets = player?.targets;

    const classes = `p-3 ${active ? "bg-light border border-success rounded" : " border border-danger rounded bg-secondary"}`;

    return (
        <React.Fragment>
            <div className={classes}>
                <div className="row d-flex justify-content-between">
                    <div className="col-auto"><h3>{player?.name}</h3></div>
                    <div className="col-auto"><h3>{player?.wonSets}</h3></div>
                </div>
                { targets?.sort((a:ITarget,b:ITarget) => a.id - b.id).map((targetObj:ITarget, index:number) => {
                    return <UserTargets key={index}  playerId = {playerid} target={targetObj} hitsPrTarget={player?.hitRequirement} />
                })}
            </div>
        </React.Fragment>
    )
};


export default TargetList;
