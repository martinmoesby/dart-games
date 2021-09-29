import React, { useContext } from 'react';
import { IHit, ITarget } from '../model/Target';
import * as Icons from 'react-bootstrap-icons';
import UserTarget from './UserTarget';
import { targetHit, removeHit } from '../state/reducer';
import { MickyMouseContext } from '../state/context';
interface IUserTargetsProps {
    target: ITarget,
    hitsPrTarget?: number,
    playerId:number
}

const UserTargets: React.FC<IUserTargetsProps> = (props) => {

    const { dispatch, state } = useContext(MickyMouseContext);
    let { hitsPrTarget, target, playerId } = props;

    if (!hitsPrTarget)
        hitsPrTarget = 3;

    const targetButtons: any[] = [];
    const isAddHitButtonActive = !(target.count > 0) && state.ActivePlayer === playerId;

    const isremoveHitButtonActive = !(target.count < hitsPrTarget ) && state.ActivePlayer === playerId;
    const hit:IHit = {
        playerid:playerId,
        targetid:target.id
    }

    for (let index = hitsPrTarget; index > 0; index--) {
        targetButtons.push(<UserTarget key={index} active={target.count >= index } ></UserTarget>);
    }

    return (
        <React.Fragment>
            <div className="row d-flex justify-content-start" style={{marginTop:8}}>
                <div className="col-auto btn-group py-2 mr-1">
                    <button type="button" className="btn btn-success" disabled={isAddHitButtonActive} onClick={() => dispatch(targetHit(hit))}>
                        <Icons.PlusCircle size="26" /> 
                    </button>
                    <button type="button" className="btn btn-danger" disabled={isremoveHitButtonActive} onClick={() => dispatch(removeHit(hit))}>
                        <Icons.DashCircle size="26" />
                    </button>
                </div>

                <div className="col-8 py-2 my-2 inline block">
                    {
                        targetButtons
                    }
                </div>
            </div>
        </React.Fragment>
    )
};

export default UserTargets;
