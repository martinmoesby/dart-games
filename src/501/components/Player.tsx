import React, { useRef } from "react";
import { InputGroup, FormControl, Button } from "react-bootstrap";
import * as Icons from 'react-bootstrap-icons';
import { IPlayer } from "../model/Player";
import { Five0OneContext } from "../state/context";
import { setPlayer } from "../state/reducer";

export interface IPlayerProps {
    placeHolder: string,
    playerId: number,
    disabled: boolean,
    iconColor: string
}

const Player = (props: IPlayerProps) => {
    const { placeHolder, disabled , iconColor, playerId } = props;

    const { dispatch } = React.useContext(Five0OneContext);
    const refValueName = useRef<HTMLInputElement>(null)
    const refValueHandicap = useRef<HTMLInputElement>(null);


    const onSavePlayersHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        
        if (!refValueName.current?.value)
            return;

        if (refValueName.current)
        {    
            console.log(playerId, refValueName.current.value)
            const p:IPlayer = {
                name: refValueName.current.value,
                handicap: refValueHandicap.current ? +refValueHandicap.current.value : 0,
                id : playerId,
                scores:[],
                wonSets : 0,
                currentScore : 0
            }
            console.log("Setting player", p);
            dispatch(setPlayer(p));
        }
    }

    return (
        <React.Fragment>
            <InputGroup>
            <InputGroup.Text 
                style={{width:"15%"}}
                id="playerName">
                <Icons.PersonCircle color={iconColor} />
            </InputGroup.Text>
            <FormControl
                style={{width:"50%"}}
                ref={refValueName}
                placeholder={placeHolder}
                disabled={disabled}
                aria-label="Navn"
                aria-describedby="playername" />
            <FormControl
                style={{width:"25%"}}
                ref={refValueHandicap}
                placeholder="Handicap"
                disabled={disabled}
                aria-label="Handicap"
                aria-describedby="playername" />
            <Button variant="info" 
                style={{width:"10%"}}
                onClick={onSavePlayersHandler}>
                <Icons.HandThumbsUp className="text-success" />

            </Button>
            </InputGroup>
        </React.Fragment>
    )
}

export default Player;