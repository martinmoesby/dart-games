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
        <Icons.Circle color="#060" size="26" /> :
        <Icons.CircleFill color="#060" size="26" />

    return (<React.Fragment>
        <span className="my-2 mx-1 px-2">
            {icon}
        </span>
    </React.Fragment>)
};

export default UserTarget;