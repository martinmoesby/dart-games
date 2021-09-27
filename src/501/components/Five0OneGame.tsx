import React, { useRef } from 'react';
import { Container, Row, Col, Button, FormControl, ButtonGroup, FormLabel } from 'react-bootstrap';
import { Five0OneContext } from '../state/context';
import { addPlayerScore, newRound } from '../state/reducer';
import PlayerStatus from './Five0OnePlayerStatus';


const Five0OneGame = () => {

    const { state, dispatch } = React.useContext(Five0OneContext);
    const { player1, player2, activePlayerId } = state;
    const scoreValue = useRef<HTMLInputElement>(null);
    const handleKeyPress = (event: React.KeyboardEvent) => {

        if (event.key === "Enter") {
            dispatch(addPlayerScore(activePlayerId, +scoreValue.current!.value))
            scoreValue.current!.value = "";
        }

    }

    const handleNewRound = () => {
        const wonByPlayer = player1!.currentScore === 0 ? player1! : player2!;
        dispatch(newRound(wonByPlayer));
    }

    return (
        <React.Fragment>
            <Container fluid={true}>
                <Row>
                    <Col xs={2}>
                        [SCORES]
                    </Col>

                    <Col xs={9}>
                        <Row>
                            <Col xs={6} >
                                <PlayerStatus player={player1!} activePlayerId={activePlayerId} currentSet={state.activeSet} />
                            </Col>
                            <Col xs={6}>
                                <PlayerStatus player={player2!} activePlayerId={activePlayerId} currentSet={state.activeSet} />
                            </Col>
                        </Row>

                        {state.roundOver ?
                            <Row>
                                <Col xs={12} className="text-center">
                                    <Button variant="success" className="h4 p-4" onClick={handleNewRound}>Næste runde </Button>
                                </Col>
                            </Row>
                            :
                            <Row>
                                <Col xs={12} className="pt-3">

                                    <FormControl ref={scoreValue} type="number" className="text-center" style={{ fontSize: "3rem" }} onKeyPress={handleKeyPress} placeholder="Score ?" />

                                    <div className="text-center pb-4">
                                    <ButtonGroup className="mt-2">
                                        <Button variant="success" className="px-4 py-2" onClick={() => dispatch(addPlayerScore(activePlayerId, "+1"))}><h3>Lukket med 1 dart</h3></Button>
                                        <Button variant="warning" className="px-4 py-2" onClick={() => dispatch(addPlayerScore(activePlayerId, "+2"))}><h3>Lukket med 2 darts</h3></Button>
                                        <Button variant="danger" className="px-4 py-2" onClick={() => dispatch(addPlayerScore(activePlayerId, "+3"))}><h3>Lukket med 3 dart</h3></Button>
                                    </ButtonGroup>
                                    </div>

                                </Col>
                            </Row>
                        }
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    );
}

export default Five0OneGame;