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

    const { dispatch } = useContext(MickyMouseContext);
    let { hitsPrTarget, target } = props;

    if (!hitsPrTarget)
        hitsPrTarget = 3;

    const targetButtons: any[] = [];
    const isAddHitButtonActive = !(props.target.count > 0);
    const isremoveHitButtonActive = !(props.target.count <= hitsPrTarget );
    const hit:IHit = {
        playerid:props.playerId,
        targetid:props.target.id
    }

    for (let index = hitsPrTarget; index > 0; index--) {
        targetButtons.push(<UserTarget key={index} active={target.count >= index } ></UserTarget>);
    }

    return (
        <React.Fragment>
            <div className="row" style={{marginTop:4}}>
                <div className="col-2 btn-group py-2 mr-1">
                    <button type="button" className="btn btn-success" disabled={isAddHitButtonActive} onClick={() => dispatch(targetHit(hit))}>
                        <Icons.PlusCircle size="22" />
                    </button>
                    <button type="button" className="btn btn-danger" disabled={isremoveHitButtonActive} onClick={() => dispatch(removeHit(hit))}>
                        <Icons.DashCircle size="22" />
                    </button>
                </div>
                <div className="col-8 offset-md-2 btn-group py-2">
                    {
                        targetButtons
                    }
                </div>
            </div>
        </React.Fragment>
    )
};

export default UserTargets;
