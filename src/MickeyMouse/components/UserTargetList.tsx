import React, { useContext } from 'react';
import { ITarget } from '../model/Target';
import { MickyMouseContext } from '../state/context';
import UserTargets from './UserTargets';
import Curtain from '../../common/Curtain';

interface ITargetListProps {
    playerid: number,
    active:boolean
}

const TargetList: React.FunctionComponent<ITargetListProps> = (props) => {

    const { state: { player1}, state:{player2} } = useContext(MickyMouseContext);

    const { playerid, active } = props;
    
    const player =  playerid === 1 ? player1 : player2;

    const targets = player?.targets;

    return (
        <React.Fragment>
            <div className="p-3 position-relative">
            
                <Curtain bg="#fee" opacity={0.8} visible={active} />
                
                <div className="row d-flex justify-content-between">
                    <div className="col-auto"><h2 style={active ? {color:"lime", fontWeight:'bold'}: {color:"darkred"}}>{player?.name}</h2></div>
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
