import React, { useState } from "react";
import { BermudaCOntext } from "../state/context";
import PlayerScores from "./PlayerScores";
import { Button, Col, Row } from "react-bootstrap";
import { startNextRound, resetGame, startNewGame  } from "../state/reducer";
import { Status } from "../../common/Status";
import RoundStatus from "./RoundStatus";


const BermudaGame = () => {

    const { state, dispatch } = React.useContext(BermudaCOntext);

    const [showLastRound, setShowLastRound] = useState<boolean>(false);

    const handleNextRoundClick = () => {
      dispatch(startNextRound());
    };

    const handleNewGame = () => {
      dispatch(startNewGame());
    }

    const handleResetGame = () => {
      dispatch(resetGame());
    }

    const handleshowHideLastRound = () => {
      setShowLastRound(!showLastRound);
    }
    const NextRound = () => {
    return (
      <Row>
      <Col xs={12} className="text-center">
        <Button
          variant="success"
          className="p-3 mt-5"
          onClick={handleNextRoundClick}
          autoFocus
        >
          <h1>Start next round</h1>
        </Button>
      </Col>
    </Row>
    )
  }

  const NewGame = () => {

    return (
      <Row>
      <Col xs={6} className="text-end">
        <Button variant="danger" className="p-3 mt-5" onClick={handleNewGame}>
          <h1>Start new game</h1>
          <p>With new contestants</p>
        </Button>
      </Col>
      <Col xs={6} className="text-start">
        <Button variant="success" className="p-3 mt-5" onClick={handleResetGame}>
          <h1>Start new game</h1>
          <p>With same contestants</p>
        </Button>
      </Col>
    </Row>
    )
  }

  const ActiveGame = () => {
    type FieldTexts = {id:number,text:string};

    const fieldTexts:FieldTexts[] = 
    [ 
      {id:1, text :"Enter number of hits"},
      {id:2, text:"Enter number of hits"},
      {id:3, text:"Enter the actual score"},
      {id:4, text:"Enter number of hits"},
      {id:5, text:"Enter the actual score"},
      {id:6, text:"Enter number of hits"},
      {id:7, text:"Enter number of hits"},
      {id:8, text:"Any value other than 0 will give score"},
      {id:9, text:"Enter number of hits"},
      {id:10, text:"Enter number of hits"},
    ]

    const fieldText = fieldTexts.find(i=>i.id === state.activeField);
    console.log(fieldText);

    return (
      <React.Fragment>
        <Row>
          <h3 className="text-info text-center">
            Leg {state.activeRound} of {state.rounds} legs
          </h3>
        </Row>
        <Row>
          <Col>
            <PlayerScores playerid={1} active={state.activePlayerId === 1} />
          </Col>
          <Col>
            <PlayerScores playerid={2} active={state.activePlayerId === 2} />
          </Col>
        </Row>
        <Row className="text-success text-center">
          <h1>
              {fieldText?.text}
          </h1>
          </Row>

      </React.Fragment>
    );
  }

    return (
      <React.Fragment>
        { state.GameStatus === Status.FInished ?<Row className="text-center"> <Button variant="success" className="" onClick={handleshowHideLastRound} >{showLastRound ? "Show Round result " : "Show Round details"}</Button> </Row>: null}
        { state.GameStatus === Status.FInished ? 
           state.activeRound < state.rounds ? 
            <React.Fragment>
              {showLastRound ? <ActiveGame /> : <RoundStatus currentRound={state.activeRound} />}
              <NextRound />
            </React.Fragment>
             : 
          <React.Fragment>
             {showLastRound ? <ActiveGame /> : <RoundStatus currentRound={state.activeRound} />}
            <NewGame /> 
          </React.Fragment>             
          :
        <ActiveGame /> 
        }
      </React.Fragment>
    );
  };
  
  export default BermudaGame;