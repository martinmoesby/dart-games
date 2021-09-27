import React, { useRef } from 'react';
import { Container, Row, Col, Button, FormControl, Overlay } from 'react-bootstrap';
import { Five0OneContext } from '../state/context';
import { addPlayerScore, newRound } from '../state/reducer';
import PlayerStatus from './Five0OnePlayerStatus';


const Five0OneGame = () => {

    interface IAlert {
        showAlert: boolean,
        message: String
    }

    const [alert, setAlert] = React.useState<IAlert>({ showAlert: false, message: "" });
    const scoreValue = useRef<HTMLInputElement>(null);
    const { state, dispatch } = React.useContext(Five0OneContext);
    const { player1, player2, activePlayerId } = state;
   
    const handleKeyPress = (event: React.KeyboardEvent) => {

        // reset the Alert box
        setAlert({ showAlert: false, message: "" });

        if (event.key === "Enter") {

            if (scoreValue.current) {
                if (Number(scoreValue.current.value) && Number(scoreValue.current.value) > 180) {
                    setAlert({ showAlert: true, message: "Cannot score more than 180!!" })

                } else {

                    const playerScore = activePlayerId === 1 ? player1!.currentScore : player2!.currentScore;

                    let score: number | "*1" | "*2" | "*3" = 0;

                    if (scoreValue.current.value === "*1" || scoreValue.current.value === "*2" || scoreValue.current.value === "*3") {
                        if (playerScore < 171) {
                            score = scoreValue.current.value;
                            dispatch(addPlayerScore(activePlayerId, score));
                        }
                        else {
                            setAlert({ showAlert: true, message: "Cannot close on more than 170!!" })

                        }
                    }
                    else {
                        if (Number(scoreValue.current.value) === 0) {
                            dispatch(addPlayerScore(activePlayerId, 0));

                        } else {
                            if (Number(scoreValue.current.value)) {
                                score = +scoreValue.current.value;
                                dispatch(addPlayerScore(activePlayerId, score))


                            } else {
                                setAlert({ showAlert: true, message: "Please enter a number or *1,*2,*3 for closing in 1,2 or 3 darts" });
                                return;
                            }
                        }
                    }
                }
            }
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
                                    <Button variant="success" className="p-3 mt-3" onClick={handleNewRound} autoFocus><h1>Næste runde</h1></Button>
                                </Col>
                            </Row>
                            :
                            <Row>
                                <Col xs={12} className="pt-3">

                                    <FormControl ref={scoreValue} type="text" className="text-center" style={{ fontSize: "3rem" }} onKeyPress={handleKeyPress} placeholder="Score ?" autoFocus />
                                    <Overlay target={scoreValue.current} show={alert.showAlert} placement="right">
                                        {({ placement, arrowProps, show: _show, popper, ...props }) => (
                                            <div
                                                {...props}
                                                style={{
                                                    backgroundColor: 'rgba(255, 100, 100, 0.85)',
                                                    padding: '20px 40px',
                                                    color: 'white',
                                                    borderRadius: 10,
                                                    ...props.style,
                                                }}
                                            >
                                                {alert.message}
                                            </div>
                                        )}
                                    </Overlay>
                                    {/* <div className="text-center pb-4">
                                    <ButtonGroup className="mt-2">
                                        <Button variant="success" className="px-4 py-2" onClick={() => dispatch(addPlayerScore(activePlayerId, "*1"))}><h3>Lukket med 1 dart</h3></Button>
                                        <Button variant="warning" className="px-4 py-2" onClick={() => dispatch(addPlayerScore(activePlayerId, "*2"))}><h3>Lukket med 2 darts</h3></Button>
                                        <Button variant="danger" className="px-4 py-2" onClick={() => dispatch(addPlayerScore(activePlayerId, "*3"))}><h3>Lukket med 3 dart</h3></Button>
                                    </ButtonGroup>
                                    </div> */}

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