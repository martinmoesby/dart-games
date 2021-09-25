import React, { useContext } from 'react';
import { ITarget } from '../model/Target';
import { MickyMouseContext } from '../state/context';
import UserTargets from './UserTargets';
import Curtain from '../../common/Curtain';
import { newGame } from '../state/reducer';
import * as Icons from 'react-bootstrap-icons';

interface ITargetListProps {
    playerid: number,
    active:boolean
}

const TargetList: React.FunctionComponent<ITargetListProps> = (props) => {

    const { state: { player1}, state:{player2}, dispatch } = useContext(MickyMouseContext);

    const { playerid, active } = props;
    
    const player =  playerid === 1 ? player1 : player2;

    const targets = player?.targets;

    return (
        <React.Fragment>
            <div className="pt-3 p-1 position-relative border rounded border-dark bg-light">
            
                <Curtain bg="#000" opacity={0.5} visible={active} />
                
                <div className="row d-flex justify-content-between">
                    <div className="col-auto"><h2 style={active ? {color:"#0D0", fontWeight:'bold'}: {color:"darkred"}}>{player?.name}</h2></div>
                    <div className="col-auto mx-5 border border-success rounded pt-1" title="Nuværende score"><h3 style={active ? {color:"#0D0", fontWeight:'bold'}: {color:"darkred"}}>{player?.wonSets}</h3></div>
                    <div className="col-auto pt-1 cursor" title="Afbryd spil?"><Icons.XSquareFill color="red" size="18" onClick={() => dispatch(newGame())} /></div>
                </div>
                <div className="">
                { targets?.sort((a:ITarget,b:ITarget) => a.id - b.id).map((targetObj:ITarget, index:number) => {
                    return <UserTargets key={index}  playerId = {playerid} target={targetObj} hitsPrTarget={player?.hitRequirement} />
                })}
                </div>
            </div>
        </React.Fragment>
    )
};


export default TargetList;
