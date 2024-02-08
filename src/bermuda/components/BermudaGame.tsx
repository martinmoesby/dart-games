import React from "react";
import { BermudaCOntext } from "../state/context";
import PlayerScores from "./PlayerScores";


const BermudaGame = () => {
    const { state } = React.useContext(BermudaCOntext);
  
    return (
      <React.Fragment>
        <div className="row justify-content-center">
          <div className="col-5 offset-md-1">
            <PlayerScores playerid={1} active={true} />
            {/* <UserTargetList playerid={1} active={state.ActivePlayer === 1} /> */}
          </div>
          <div className="col-1">
          {/* <MickeyMouseLegend /> */}
          </div>
          <div className="col-5">
            {/* <UserTargetList playerid={2} active={state.ActivePlayer === 2} /> */}
          </div>
  
        </div>
      </React.Fragment>
    );
  };
  
  export default BermudaGame;