import * as React from 'react';
import *  as Icon from 'react-bootstrap-icons';
import { IPlayer } from '../model/Player';
import { MickyMouseContext } from '../state/context';
import { setPlayer1, setPlayer2 } from '../state/reducer';

export interface IUserInputProps {
    playerId: number,
    color: string,
    placeholdertext:string,
    iconSize:number,
}

const UserInput: React.FunctionComponent<IUserInputProps> = (props) => {

    const { dispatch } = React.useContext(MickyMouseContext);
    const pName = React.useRef<HTMLInputElement>(null);

    const handleSubmit = (event:React.FormEvent) => {
        event.preventDefault();

        if (!pName.current?.value)
         return;

        const hitsRequiredEl = document.getElementById("targethits")! as HTMLInputElement;

        const player : IPlayer = {
            id : props.playerId,
            name : pName.current!.value,
            wonSets : 0,
            targets:[],
            hitRequirement:+(hitsRequiredEl.value ? hitsRequiredEl.value : 3)
        }
        
        // Add dispatcher -dispather should also create the targets for this player
        if (props.playerId === 1)
            dispatch(setPlayer1(player));
        else 
            dispatch(setPlayer2(player));
        
        pName.current.value="";
    }



    return (
        <React.Fragment>
            <div className="input-group">
                <div className="input-group-prepend">
                    <span className="input-group-text" id="basic-addon">
                        <Icon.PersonCircle color={props.color} size={props.iconSize} />
                    </span>
                </div>
                <input ref={pName} type="text" id={props.playerId.toString()} className="form-control" placeholder={props.placeholdertext} minLength={1} />
                <div className="input-group-append">
                    <button className="btn btn-secondary" type="button" onClick={handleSubmit} >Gem...</button>
                </div>
            </div>
        </React.Fragment>
    )
};

export default UserInput;
