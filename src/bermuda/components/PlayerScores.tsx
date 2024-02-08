import React, { useContext } from 'react';
import Curtain from '../../common/Curtain';
import { BermudaCOntext } from '../state/context';
import { IScore, Score } from '../model/Score';
import { Col, FormControl, Row } from 'react-bootstrap';
import { addScore } from '../state/reducer';

export interface IPlayerScoresProps {
    playerid:number,
    active:boolean,
   
}

const PlayerScores: React.FC<IPlayerScoresProps> = (props) => {

    const {
      state: { player1 },
      state: { player2 },
      dispatch
    } = useContext(BermudaCOntext);

    const { playerid, active } = props;

    const player = playerid === 1 ? player1 : player2;
    const pScore = React.useRef<HTMLInputElement>(null);

    const createScore = ( fieldNumber: 15|16|"D"|17|"T"|18|19|41|20|"B", enteredValue:number ) => {
  
        let hits = 0;
        let value = 0;
        if (fieldNumber === ("D"||"T"||"D"||41)) {
            hits=1;
            value = enteredValue;
            return new Score(fieldNumber, value, hits);
        } else {
            //if (fieldNumber === (15||16||17||18||19||20)) {
                hits=enteredValue;
                value = parseInt(fieldNumber.toString());
                return new Score(fieldNumber, value, hits);
            //}
            

        }

    }


    const onKeyPressHandler = (event:React.KeyboardEvent,  fieldNumber: 15|16|"D"|17|"T"|18|19|41|20|"B"|null, fieldOrder:number) => {

        
        if (event.key === "Enter" && fieldNumber !== null) {

            let numberBox = (document.getElementById(fieldOrder.toString()) as HTMLInputElement);
            console.warn(fieldNumber, numberBox!.value);

            const score:IScore = createScore(fieldNumber,parseInt(numberBox!.value));
            console.log(score, score.getScoreValue());
            dispatch(addScore(score));
        }
    }

    return (

        <React.Fragment>
                        <div className="position-relative bg-black rounded px-1 h1">
            
            <Curtain bg="#FFF" opacity={0.135} visible={active} />
            
            <div className="row justify-content-between" style={{margin:0, padding:0}}>
                <div className="col-8 col-sm-6"><h1 style={ active ? {color:"lime"} :{color:"#CCC"} }>{player?.name}</h1></div>
                <div className="col-2 col-sm-3 text-start" title="Nuværende score"><h1 style={ active ? {color:"lime"} :{color:"#CCC"}}>{player?.wonSets}</h1></div>
            </div>
            <div >
                {
                    player?.scores.sort((a:IScore, b:IScore) => a.fieldOrder - b.fieldOrder).map((targetObj:IScore, index:number) => {
                        return (
                            <Row key={index}>
                                <Col>{targetObj.field}</Col>
                                <Col>
                                    <FormControl className="form-control" style={{}} type='number' id={targetObj.fieldOrder.toString()} onKeyPress={(e) => onKeyPressHandler(e,targetObj.field, targetObj.fieldOrder)} ref={pScore} />
                                </Col>
                                <Col>
                                    {targetObj.getScoreValue()}
                                </Col>
                            </Row>

                        )
                    })
                }
            </div>
        </div>
        </React.Fragment>
    );
}
export default PlayerScores;