import React, {  useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import useTimer from "./useTimer";

const Game:React.FC = () => {

    const [score, setScore] = useState<number>(0);
    const [timer, startTimer] = useState<boolean>(false);
    const [endTime, setEndtime] = useState<Date>(new Date());

    const Timer:React.FC<{duration:number, OnTimesUp():void }> = (props) => {

        const { duration, OnTimesUp } = props;
        // const [timesUp,setTimesUp] = useState<boolean>(false);
        var endAtTime = endTime.setMinutes(endTime.getMinutes() + duration);

        const { minutes, seconds, timesUp } = useTimer(endAtTime);

        useEffect(() => {
            if (timesUp) {
                return () => OnTimesUp();
            };

        },[timesUp, OnTimesUp])
        
        return (
            <React.Fragment>
                <div className="d-flex flex-row justify-content-between border rounded border-info px-3">
                    <h1 className="text-info">
                        Time left
                    </h1>
                    <h1 className="text-info">
                        {minutes.toString().padStart(2,"0")} : {seconds.toString().padStart(2,"0")}
                    </h1>                        
                </div>
            </React.Fragment>
        )
    }

    const addScore = (value:number) => {
        setScore(score+value);
    }

    const ScoreBoard:React.FC<{enabled:boolean}> = (props) => {

        const {enabled} = props;

        return (
            <React.Fragment>
                <Container>
                    <Row className="d-flex flex-column justify-content-between gap-3">
                        <Col className="d-flex flex-row justify-content-between gap-3">
                            <Button style={{flexGrow:1}} onClick={()=> addScore(7)} variant="success" size={"lg"} disabled={!enabled}>180</Button>
                            <Button style={{flexGrow:1}} onClick={()=> addScore(6)} variant="success" size={"lg"} disabled={!enabled}>160</Button>
                            <Button style={{flexGrow:1}} onClick={()=> addScore(5)} variant="success" size={"lg"} disabled={!enabled}>140</Button>
                        </Col>
                        <Col className="d-flex flex-row justify-content-between gap-3">
                            <Button style={{flexGrow:1}} onClick={()=> addScore(4)} variant="warning" size={"lg"} disabled={!enabled}>120</Button>
                            <Button style={{flexGrow:1}} onClick={()=> addScore(3)} variant="warning" size={"lg"} disabled={!enabled}>100</Button>
                            <Button style={{flexGrow:1}} onClick={()=> addScore(2)} variant="warning" size={"lg"} disabled={!enabled}>80</Button>
                        </Col>
                        <Col className="d-flex flex-row justify-content-between gap-3">
                            <Button style={{flexGrow:1}} onClick={()=> addScore(1)} variant="danger" size={"lg"} disabled={!enabled}>60</Button>
                            <Button style={{flexGrow:1}} onClick={()=> addScore(1)} variant="danger" size={"lg"} disabled={!enabled}>Bull</Button>
                        </Col>
                    </Row>
                </Container>
            </React.Fragment>
        )
    }

    return (
            <Container>
            <h1 className="text-light">30 minutes of Twenties</h1>
            <Row className="d-flex justify-content-between my-5">
                <Col>
                    {timer ? <Timer duration={30} OnTimesUp={() => startTimer(false)} /> : <Button style={{width:"100%"}} onClick={() => { setEndtime(new Date()); startTimer(true)}} ><h1>Start</h1></Button> }
                </Col>
                <Col className="border rounded text-center">
                    <h1 className="text-success">Current score: {score}</h1>
                </Col>
            </Row>
            <Row>
                <Col className="border rounded text-center my-5 p-5">
                    <ScoreBoard enabled={timer}/>
                </Col>
            </Row>
            </Container>

    );
}

export default Game;

