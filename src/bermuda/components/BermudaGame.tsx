import React, { useState } from "react";
import { BermudaCOntext } from "../state/context";
import PlayerScores from "./PlayerScores";
import { Button, Col, Row } from "react-bootstrap";
import * as Icons from "react-bootstrap-icons";
import { startNextRound, resetGame, startNewGame } from "../state/reducer";
import { Status } from "../../common/Status";
import RoundStatus from "./RoundStatus";
import { BermudaService } from "../../services/BermudaService";
import { DataStoreService } from "../../services/DataStoreService";

const BermudaGame = () => {
  const { state, dispatch } = React.useContext(BermudaCOntext);
  const [showLastRound, setShowLastRound] = useState<boolean>(true);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [joinCode, setJoinCode] = useState<string>("");
  const [gameSaved, setGameSaved] = useState<boolean>(false);

  const handleNextRoundClick = () => {
    dispatch(startNextRound());
  };

  const handleNewGame = () => {
    dispatch(startNewGame());
  };

  const handleResetGame = () => {
    dispatch(resetGame());
  };

  const handleshowHideLastRound = () => {
    setShowLastRound(!showLastRound);
  };

  const handleOnJoincodeChanged: React.ChangeEventHandler<HTMLInputElement> = (
    ev
  ) => {
    ev.preventDefault();
    const joinCode = ev.currentTarget.value;
    setAlertMessage(null);
    setJoinCode(joinCode);
  };

  const saveGame = ():void=> {
    if (joinCode === "") {
      setAlertMessage("Please enter your Clubs joincode to save data");
      return;
    }


    console.log("Trying to save Bermuda game:",state);

    const dataService = new BermudaService(joinCode);
    dataService.create(state).then(() => {
      setAlertMessage(null);
      setGameSaved(true);
    });

    const storeService = new DataStoreService(joinCode, "BermudaGames");
    storeService.add(state).then(() => {
      setAlertMessage(null);
      setGameSaved(true);
    });;

    // .then(() => {
    //   console.log("Game saved...");
    // })
    // .catch((error) => {
    //   console.error(error);
    // });
  };

  const getFieldText = (fieldId: number):string => {
    const playerScores =
      state.activePlayerId === 1
        ? { ...state.player1!.scores }
        : { ...state.player2!.scores };
    return playerScores[fieldId - 1].fieldHint;
  };

  const NextRound = ():JSX.Element => {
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
    );
  };

  const NewGame = ():JSX.Element => {
    return (
      <Row>
        <Col xs={6} className="text-end">
          <Button variant="danger" className="p-3 mt-5" onClick={handleNewGame}>
            <h1>Start new game</h1>
            <p>With new contestants</p>
          </Button>
        </Col>
        <Col xs={6} className="text-start">
          <Button
            variant="success"
            className="p-3 mt-5"
            onClick={handleResetGame}
          >
            <h1>Start new game</h1>
            <p>With same contestants</p>
          </Button>
        </Col>
      </Row>
    );
  };

  const ActiveGame = ():JSX.Element => {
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
          {state.GameStatus === Status.InProgress ? (
            <h1>{getFieldText(state.activeField)} </h1>
          ) : null}
          {state.GameStatus === Status.InProgress &&
          (state.activeField > 1 ||
            (state.activeField === 1 && state.activePlayerId === 2)) ? (
            <span className="text-muted h5">Press '/' to undo last score</span>
          ) : null}
        </Row>
      </React.Fragment>
    );
  };

  return (
    <React.Fragment>
      {state.GameStatus === Status.FInished ? (
        <Row className="text-center">
          {" "}
          <Button
            variant="success"
            className=""
            onClick={handleshowHideLastRound}
          >
            {showLastRound ? "Show Round result " : "Show Round details"}
          </Button>{" "}
        </Row>
      ) : null}
      {state.GameStatus === Status.FInished ? (
        state.activeRound < state.rounds ? (
          <React.Fragment>
            {showLastRound ? (
              <ActiveGame />
            ) : (
              <RoundStatus currentRound={state.activeRound} />
            )}
            <NextRound />
          </React.Fragment>
        ) : (
          <React.Fragment>
            {showLastRound ? (
              <ActiveGame />
            ) : (
              <RoundStatus currentRound={state.activeRound} />
            )}
            <NewGame />
            {!gameSaved ? (
              <div className="col">
                <p className="text-muted small">
                  The Joincode from your club at www.mindartklub.dk
                  <input
                    type="text"
                    onChange={handleOnJoincodeChanged}
                    placeholder="Enter your clubs joinCode"
                    value={joinCode}
                    className="rounded p-1"
                  />
                </p>
                <button
                  className="btn btn-primary text-light"
                  onClick={saveGame}
                >
                  <div className="row">
                    <div className="col-4 text-start">
                      <Icons.Save size={48} />
                    </div>
                    <div className="col-8 wrap">
                      <h1>Save</h1>
                      <p className="small muted">
                        no personal information is stored
                      </p>
                    </div>
                    {alertMessage ? <div>{alertMessage}</div> : null}
                  </div>
                </button>
              </div>
            ) : null}
          </React.Fragment>
        )
      ) : (
        <ActiveGame />
      )}
    </React.Fragment>
  );
};

export default BermudaGame;
