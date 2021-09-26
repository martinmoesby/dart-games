import React, { useRef } from 'react';
import { Container, Row, Col, InputGroup, Button, FormControl, ButtonGroup } from 'react-bootstrap';
import { Five0OneContext } from '../state/context';
import { addPlayerScore } from '../state/reducer';
import PlayerStatus from './Five0OnePlayerStatus';


const Five0OneGame = () => {

    const { state, dispatch } = React.useContext(Five0OneContext);
    const {player1, player2, activePlayerId } = state;
    const scoreValue = useRef<HTMLInputElement>(null);
    const handleKeyPress = (event:React.KeyboardEvent) => {
        if (event.key === "Enter")
            dispatch(addPlayerScore(activePlayerId,+scoreValue.current!.value))

    }

    return (
        <React.Fragment><h1>GAME</h1>
            <Container className="">
                <Row className="border rounded h-100">
                    
                    <Col xs={3} className="rounded border border-success bg-success h-100" style={{height:"90%"}}>
                        [SCORES]
                    </Col>
                    <Col xs={9}>
                        <Row>
                            <Col xs={6} >
                                <PlayerStatus player={player1!} activePlayerId={activePlayerId} />
                            </Col>
                            <Col xs={6}>
                                <PlayerStatus player={player2!} activePlayerId={activePlayerId} />
                            </Col>
                        </Row>
                        <Row>
                            <Col xs={12}>
                                
                                <InputGroup>
                                    <FormControl ref={scoreValue} type="number" defaultValue={0} className="form-control text-center" style={{fontSize:"3rem"}} onKeyPress={handleKeyPress} />
                                </InputGroup>

                                <ButtonGroup className="mt-1">
                                    <Button variant="outline-success" onClick={() => dispatch(addPlayerScore(activePlayerId,"+1"))}>Luk på 1</Button>
                                    <Button variant="outline-warning" onClick={() => dispatch(addPlayerScore(activePlayerId,"+2"))}>Luk på 2</Button>
                                    <Button variant="outline-danger" onClick={() => dispatch(addPlayerScore(activePlayerId,"+3"))}>luk på 3</Button>
                                </ButtonGroup>

                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    );
}

export default Five0OneGame;