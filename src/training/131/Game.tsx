import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Checkout } from "../../501/model/Checkouts";

interface IOneThreeOneRound {
    target:number;
    round:number;
    scores:IOneThreeOneRoundScore[];
}

interface IOneThreeOneRoundScore {
    score:number|null;
    darts:number|null;
}

interface IActiveRoundProps {
    Target:number;
    SubmitRound(roundResult:IOneThreeOneRound):void;
}

interface IActiveRoundInputProps {
    InputScoreId:number;
    IsDisabled:boolean;
    InputRoundScore:IOneThreeOneRoundScore;
    Target:number|null;
    SubmitScore(ScoreId:number, Score:number, darts:number|null):void;
    RollbackScore(ScoreId:number):void;
}


const RoundScore:React.FC<{round:IOneThreeOneRound}> = (props) => {

    const { round } = props;

    let isClosed:boolean = false;

    const scores = round.scores.map((element,index) => {

      let classNames = "h4 text-center";
      let displayText = element.score?.toString();

      if (element.score === 0) {
        displayText = `Closed in ${element.darts}`;
        classNames = `${classNames} text-success`
        isClosed=true;
      } else {
        classNames = `${classNames} text-warning`
      }

        return (
        <Col sm={2} key={index} className={classNames}>
          {displayText}
        </Col>
        );
        
    });

    let classes = "text-center h4";
    if (isClosed) {
      classes = `${classes} text-success`
    } else {
      classes = `${classes} text-danger`
    }

    return (
        <Row>
            <Col sm={2} className={classes}>
                {round.target }
            </Col>
            {scores}
        </Row>
    );

}

const ActiveRoundInput:React.FC<IActiveRoundInputProps> = props => {

    const {InputScoreId, SubmitScore, IsDisabled, InputRoundScore, RollbackScore, Target } = props;

    const inputRef = useRef<HTMLInputElement>(null);

    const [currentValue, setCurrentValue] = useState<string>('');
    // const [currentScore, setCurrentScore] = useState<number|null>(InputRoundScore.score);

    const handleInputChange =(event:ChangeEvent<HTMLInputElement>) => {
        
      event.preventDefault();
      if (event.currentTarget.value === "/") {
        RollbackScore(InputScoreId);
        return;
      }
      setCurrentValue(event.currentTarget.value);
      // if (event.currentTarget.value !== '*' && event.currentTarget.value !== '*1' && event.currentTarget.value !== '*2' && event.currentTarget.value !== '*3')
      // {
      //     setCurrentScore(Number(event.currentTarget.value));
      // } 
    }

    const onKeyboardUp:React.KeyboardEventHandler = (event:React.KeyboardEvent) => {
        event.preventDefault();
        

        if (event.key === "Enter") {

            if (currentValue === '*1') {
                // setCurrentScore(Target)
                SubmitScore(InputScoreId,0, 1);
                return;
            } 
            if (currentValue === '*2') {
                // setCurrentScore(Target)
                SubmitScore(InputScoreId,0, 2);
                return;
            }
            if (currentValue === '*3') {
                // setCurrentScore(Target)
                SubmitScore(InputScoreId,0, 3);
                return;
            }
            if (Number(currentValue) < 0) {
              var newScore = Target! + Number(currentValue)
              setCurrentValue(newScore.toString());
              SubmitScore(InputScoreId,newScore,newScore===0 ? 3 : null);
              return;
            }

            // setCurrentScore(Number(currentValue));
            SubmitScore(InputScoreId,Number(currentValue),Number(currentValue) === 0 ? 3 : null);
        }
    }

    useEffect(()=> {
        if (!IsDisabled) {
            inputRef.current?.focus();
        } 
    },[IsDisabled]);

    useEffect(()=> {
        // setCurrentScore(0);
        setCurrentValue('');
    },[InputRoundScore]);

    return (
      <React.Fragment>
        <Row>
          <input
            ref={inputRef}
            className="rounded text-center h1 p-3 text-warning"
            type="text"
            onChange={handleInputChange}
            onKeyUp={onKeyboardUp}
            disabled={IsDisabled}
            value={currentValue}
          />
        </Row>
      </React.Fragment>
    );

}

const checkoutClass = new Checkout();

const getCheckoutText = (value:number):string => {
    const checkOutText = checkoutClass.getCheckOut(value);
    if (checkOutText)
        return checkOutText;
    return "No Checkout";
}

const ActiveRound:React.FC<IActiveRoundProps> = (props) => {
    
    const { Target, SubmitRound } = props;
    const initialCoutText = getCheckoutText(Target);
    const [currentTurn, setCurrentTurn] = useState<number>(1);
    const [checkoutText, setCheckputText] = useState<string>(initialCoutText);

    const intialScores = {
        target:Target,
        round:1,
        scores: [
            {score:null, darts:null},
            {score:null, darts:null},
            {score:null, darts:null},
            {score:null, darts:null}
        ]
    }

    const [roundScores, setRoundScores] = useState<IOneThreeOneRound>(intialScores);

    const handleSubmitScore = (scoreId:number, score:number, darts:number ):void => {

        const newScores:IOneThreeOneRound = { target:Target, round:scoreId, scores:[...roundScores.scores] }
        newScores.scores[scoreId-1].score = score;
        newScores.scores[scoreId-1]!.darts = darts;

        setRoundScores(newScores);

        setCheckputText(getCheckoutText(score));

        if (scoreId === 4 || score === 0) {
            SubmitRound(roundScores);
            setCurrentTurn(1);
            setRoundScores(intialScores);
        } else {
            setCurrentTurn(currentTurn+1);
        }
    }

    const handleRollbackScore = (scoreId:number) => {
      if (scoreId === 1)
        return;
      const newScores:IOneThreeOneRound = { target:Target, round:scoreId, scores:[...roundScores.scores] }
      newScores.scores[scoreId-1].score = null;
      newScores.scores[scoreId-1]!.darts = null;
      setCurrentTurn(currentTurn-1);

    }

    useEffect(()=> {
        setCheckputText(getCheckoutText(Target));
    },[Target]);

    return (
      <React.Fragment>
        <Row>
          <Col sm={2} className="p-2 text-center display-4">{Target}</Col>
          <Col sm={2}>
            <ActiveRoundInput
              InputScoreId={1}
              IsDisabled={currentTurn !== 1}
              SubmitScore={handleSubmitScore}
              InputRoundScore={roundScores.scores[0]}
              RollbackScore={handleRollbackScore}
              Target={Target}
            />
          </Col>
          <Col sm={2}>
            <ActiveRoundInput
              InputScoreId={2}
              IsDisabled={currentTurn !== 2}
              SubmitScore={handleSubmitScore}
              InputRoundScore={roundScores.scores[1]}
              RollbackScore={handleRollbackScore}
              Target={roundScores.scores[0].score}
            />
          </Col>
          <Col sm={2}>
            <ActiveRoundInput
              InputScoreId={3}
              IsDisabled={currentTurn !== 3}
              SubmitScore={handleSubmitScore}
              InputRoundScore={roundScores.scores[2]}
              RollbackScore={handleRollbackScore}
              Target={roundScores.scores[1].score}
            />
          </Col>
          <Col sm={2}>
            <ActiveRoundInput
              InputScoreId={4}
              IsDisabled={currentTurn !== 4}
              SubmitScore={handleSubmitScore}
              InputRoundScore={roundScores.scores[3]}
              RollbackScore={handleRollbackScore}
              Target={roundScores.scores[2].score}
            />
          </Col>
        </Row>
        <Row className="h5 pt-2 text-secondary">
          <Col sm={2} className="text-end" >
            Scored
          </Col>
          <Col sm={2} className="text-center">
            {roundScores.scores[0].score ? Target - roundScores.scores[0].score : null}          
          </Col>
          <Col sm={2} className="text-center ">
            {roundScores.scores[1].score ? roundScores.scores[0].score! - roundScores.scores[1].score : null}
          </Col>
          <Col sm={2} className="text-center ">
            {roundScores.scores[2].score ? roundScores.scores[1].score! - roundScores.scores[2].score : null}
          </Col>
          <Col sm={2} className="text-center ">
            {roundScores.scores[3].score ? roundScores.scores[2].score! - roundScores.scores[3].score : null}
          </Col>
        </Row>
        <Row>
        <h5 className="text-muted text-center my-4">Enter the remaining score or the scored value as as negative value 
        <br/>Enter *1, *2 or *3 to close in 1, 2 or 3 darts
        <br/>To undo the last entered score, press '/'
        </h5>

        </Row>
        <Row className="mb-4">
            <Col sm={2}></Col>
            <Col sm={8} className="text-info border border-info rounded p-3 text-center display-3">
                {checkoutText}
            </Col>
        </Row>
      </React.Fragment>
    );
}

const OneThreeOneGame:React.FC = () => {

    // const [currentTarget, setCurrentTarget] = useState<number>(131);
    const [startTarget, setStarttarget] = useState<number>(131);
    const [rounds, setRounds] = useState<IOneThreeOneRound[]>([]);

    const calculateNextTarget = (): void => {
        let darts:number=12;
        let hasClosed:boolean = false;
        const lastRound = rounds[0];
        
        for (let item of lastRound.scores) {
            if (item.score !== 0) {
                darts = darts-3;
            } else {
                
                hasClosed = true;
                if (item.darts) {
                    darts = darts - item.darts;
                } else {
                    darts = darts - 3;
                }
                break;
            }
        }

        if (hasClosed) {
            setStarttarget(startTarget + 8 + darts);
        } else {
            setStarttarget(startTarget - 8);
        }
    }

    const getRoundOutputs = () => {
        // const reversedRounds = rounds.reverse();
        // console.log(rounds, reversedRounds);
        // console.log(reversedRounds[rounds.length-1]);
        // console.log(rounds[rounds.length-1]);

        return (
            rounds.map((item, index) => {
                return <RoundScore key={index} round={item} />
              })
        );
    }

    const handleOnChangeScore = (roundResult:IOneThreeOneRound) =>  {

        const currentRounds = rounds;
        roundResult.target = startTarget;
        currentRounds.unshift(roundResult);
        setRounds(currentRounds);

        calculateNextTarget();
    }

    return (
      <React.Fragment>
        <Container className="text-light">
          <Row className="border border-0 border-bottom border-info text-info my-3">
            <div className="d-flex  flex-row justify-content-between mb-3">
                <p className="display-5">Training game 131</p>
                <a href="/" className="btn btn-secondary small btn-small pt-3">Exit training</a>
            </div>
          </Row>
          <ActiveRound Target={startTarget} SubmitRound={handleOnChangeScore} />
          <Row className="text-success border-0 border-top pt-4">
            {getRoundOutputs()}
          </Row>
        </Container>
      </React.Fragment>
    );
}

export default OneThreeOneGame;