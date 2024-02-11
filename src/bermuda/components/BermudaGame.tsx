import React from "react";
import { BermudaCOntext } from "../state/context";
import PlayerScores from "./PlayerScores";
import { Button, Col, Row } from "react-bootstrap";
import { startNextRound, resetGame, startNewGame  } from "../state/reducer";
import { Status } from "../../common/Status";
import RoundStatus from "./RoundStatus";


const BermudaGame = () => {

    const { state, dispatch } = React.useContext(BermudaCOntext);

    const handleNextRoundClick = () => {
      dispatch(startNextRound());
    };

    const handleNewGame = () => {
      dispatch(startNewGame());
    }

    const handleResetGame = () => {
      dispatch(resetGame());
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
  return (
    <React.Fragment>
      <Row>
        <Col>
          <PlayerScores playerid={1} active={state.activePlayerId === 1} />
        </Col>
        <Col>
          <PlayerScores playerid={2} active={state.activePlayerId === 2} />
        </Col>
      </Row>
    </React.Fragment>
  )
}

    return (
      <React.Fragment>
        { state.GameStatus === Status.FInished ? 
          state.activeRound < state.rounds ? 
            <React.Fragment>
              <RoundStatus currentRound={state.activeRound} />
              <NextRound />
            </React.Fragment>
             : 
          <React.Fragment>
            <RoundStatus currentRound={state.activeRound} />
            <NewGame /> 
          </React.Fragment>             
          :
        <ActiveGame /> 
        }
      </React.Fragment>
    );
  };
  
  export default BermudaGame;