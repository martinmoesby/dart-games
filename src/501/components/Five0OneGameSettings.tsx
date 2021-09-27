import * as React from 'react';
import { Alert, Button, Col, Form, FormControl, InputGroup, Row } from 'react-bootstrap';
import { Five0OneContext } from '../state/context';
import { setGameSettings } from '../state/reducer';
import Player, { IPlayerProps } from './Player';
// import { Five0OneContext } from '../state/context';

interface IFive0OneGameSettingsProps {
}

const Five0OneGameSettings: React.FunctionComponent<IFive0OneGameSettingsProps> = (props) => {

    const { state, dispatch } = React.useContext(Five0OneContext)
    const [score, setScore] = React.useState<301 | 501 | 701| 1001>(501);
    const [roundType, setRoundType] = React.useState<number>(0);
    // const [tbAllRounds, setTBAllRounds] = React.useState<boolean>(false);
    const p1Props: IPlayerProps = {
        iconColor: "red",
        placeHolder: "Navn",
        playerId: 1,
        disabled: false
    }

    const p2Props: IPlayerProps = {
        ...p1Props,
        iconColor: "green",
        playerId: 2,
    }

    const refRounds = React.useRef<HTMLInputElement>(null);
    const refTiebreak = React.useRef<HTMLInputElement>(null);


    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const rounds = refRounds.current ? +refRounds.current.value : state.totalSets;
        const tbValue = refTiebreak.current ? +refTiebreak.current.value : state.tiebrakValue;
        dispatch(setGameSettings(score, rounds, tbValue, false, roundType));

    }
    const handleRoundType = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setRoundType(+event.currentTarget.value);

    }
    // const handleTiebreakAllRoundsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    //     setTBAllRounds(event.currentTarget.checked);
    // }

    const handleScoreOnchange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        event.preventDefault();
        const value = +event.target.value as 301 | 501 | 701 | 1001;
        setScore(value);
    }


    return (
        <React.Fragment>
            <Row className="mb-2">
                <Col xs={6} >
                    <Player {...p1Props} />
                </Col>
                <Col xs={6}>
                    <Player {...p2Props} />
                </Col>
            </Row>
            <Form onSubmit={handleSubmit}>
                <Row className="mb-2">
                    <Col xs={6}>

                        <InputGroup>
                            <InputGroup.Text >Runder&nbsp;</InputGroup.Text>
                            <Form.Select defaultValue={state.roundsTypeBestOf} onChange={handleRoundType}>
                                <option value={0}>Bedst af</option>
                                <option value={1}>Alle</option>
                            </Form.Select>
                            <FormControl type="number" ref={refRounds} defaultValue={state.totalSets} placeholder="5-17" ></FormControl>
                        </InputGroup>
                    </Col>


                    <Col xs={6}>
                        <InputGroup>
                            <InputGroup.Text>Start score</InputGroup.Text>
                            <Form.Select defaultValue={state.gameScore} onChange={handleScoreOnchange}>
                                <option value={301}>301</option>
                                <option value={501}>501</option>
                                <option value={701}>701</option>
                                <option value={1001}>1001</option>
                            </Form.Select>
                        </InputGroup>
                    </Col>
                </Row>

                {/* <Row>
                    <Col xs={6}>
                        <InputGroup>
                            <InputGroup.Text>Tiebreak</InputGroup.Text>
                            <FormControl type="number" ref={refTiebreak} defaultValue={state.tiebrakValue} ></FormControl>
                            <InputGroup.Checkbox onChange={handleTiebreakAllRoundsChange} />
                            <InputGroup.Text>I alle runder</InputGroup.Text>
                        </InputGroup>
                    </Col>
                </Row> */}

                <Row className="mt-4">
                    <Col className="px-4">
                        <Alert variant="success" className={state.player1 ? "visible" : "invisible"}>
                            <Alert.Heading>Spiller 1</Alert.Heading>
                            <h1>
                                {state.player1?.name}
                            </h1>
                            <hr />
                            <p className="mb-0">
                                handicap: {state.player1?.handicap}
                            </p>
                        </Alert>
                    </Col>

                    <Col>
                        <Alert variant="danger" className={state.player2 ? "visible" : "invisible"}>
                            <Alert.Heading>Spiller 2</Alert.Heading>
                            <h1>
                                {state.player2?.name}
                            </h1>
                            <hr />
                            <p className="mb-0">
                                handicap: {state.player2?.handicap}
                            </p>
                        </Alert>

                    </Col>

                </Row>

                {state.player1 && state.player2 ?

                    <Row className="text-center mt-3">
                        <Col>
                            <Button onClick={handleSubmit} className="p-5" variant="success"><h1>START SPIL</h1></Button>
                        </Col>
                    </Row> :
                    null}
            </Form>
        </React.Fragment>
    )
};

export default Five0OneGameSettings;
