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
    let { hitsPrTarget, target, playerId } = props;

    if (!hitsPrTarget)
        hitsPrTarget = 3;

        if (playerId === 1) {
            console.log(target);
        }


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
            <div className="row mt-1">
                <div className="col-2 btn-group py-2 mr-2">
                    <button type="button" className="btn btn-success btn-lg" disabled={isAddHitButtonActive} onClick={() => dispatch(targetHit(hit))}>
                        <Icons.PlusCircle size="24" />
                    </button>
                    <button type="button" className="btn btn-danger btn-lg" disabled={isremoveHitButtonActive} onClick={() => dispatch(removeHit(hit))}>
                        <Icons.DashCircle size="24" />
                    </button>
                </div>
                <div className="col-9 offset-md-1 btn-group py-2">
                    {
                        targetButtons
                    }
                </div>
            </div>
        </React.Fragment>
    )
};

export default UserTargets;
