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
            <div className="pt-3 px-2 pb-2 position-relative border rounded border-success bg-white">
            
                <Curtain bg="#000" opacity={0.7} visible={active} />
                
                <div className="row d-flex justify-content-between">
                    <div className="col-6"><h2 className="text-black">{player?.name}</h2></div>
                    <div className="col-2 mx-5 rounded bg-black text-white text-center pt-1" title="Nuværende score"><h2>{player?.wonSets}</h2></div>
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
