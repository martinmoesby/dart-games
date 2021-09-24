import React from 'react';
import * as Icons from 'react-bootstrap-icons';

interface IUserTargetProps {
    // targetid: number,
    // playerId:number,
    active:boolean
}

const UserTarget: React.FunctionComponent<IUserTargetProps> = (props) => {

    // const { state } = useContext(MickyMouseContext);
    // const { targetid, playerId } = props;
    // const player = playerId === 1 ? state.player1 : state.player2;
    // const target = player!.targets.find(tg=> {
    //     return tg.id === targetid
    // });

    const icon = props.active ?
        <Icons.Bullseye /> :
        <Icons.XCircleFill />

    return (<React.Fragment>
        <span className="btn btn-light btn-lg">
            {icon}
        </span>
    </React.Fragment>)
};

export default UserTarget;