import * as React from 'react';
import { Alert, Button, Col, Row } from 'react-bootstrap';
import t20 from '../../images/AdobeStock_74500319.jpeg';
import { BermudaCOntext } from '../state/context';
import UserInput, { IUserInputProps } from './UserInput';
import { startGame } from '../state/reducer';

export interface IBermudaGameSettingsProps {
    // onSetsChange: (value: string) => void,
    // onTargetsChange: (valule: string) => void
}

const GameSettings: React.FunctionComponent<IBermudaGameSettingsProps> = (props) => {


    const { dispatch, state } = React.useContext(BermudaCOntext);


    const handleStartGameClick = (event:React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        dispatch(startGame());

    }
    
    const p1Props: IUserInputProps = {
        color: "green",
        placeholdertext: "Angiv Grøn spiller/hold",
        iconSize: 24,
        playerId: 1,
    }

    const p2Props: IUserInputProps = {
        playerId: 2,
        color: "red",
        placeholdertext: "Angiv Rød spiller/hold",
        iconSize: 24,
    }

    

    return (
        <React.Fragment>
            <Row className="mb-2">
                <Col xs={6} >
                    <UserInput {...p1Props} />
                </Col>
                <Col xs={6}>
                    <UserInput {...p2Props} />
                </Col>
            </Row>

            <Row className="mt-4">
                <Col xs={6} className="px-4">
                    <Alert variant="success" className={state.player1 ? "visible" : "invisible"}>
                        <Alert.Heading>Player 1</Alert.Heading>
                        <h1>
                            {state.player1?.name}
                        </h1>
                    </Alert>
                </Col>

                <Col xs={6}>
                    <Alert variant="danger" className={state.player2 ? "visible" : "invisible"}>
                        <Alert.Heading>Player 2</Alert.Heading>
                        <h1>
                            {state.player2?.name}
                        </h1>
                    </Alert>

                </Col>
            </Row>

            {state.player1 && state.player2 ?
                <Row className="mt-3 d-flex justify-content-between">
                    <Col xs={12} className="text-center">
                        <Button onClick={handleStartGameClick} className="px-5 py-4" variant="success"><h1>Start Game</h1></Button>
                    </Col>
                </Row> 
            :
            null}
        <Row>
            <Col className="text-center mt-5">
                <img src={t20} alt="Tripple 20" className="rounded rounded-circle"/>
            </Col>
        </Row>
        </React.Fragment>
    );
};

export default GameSettings;
