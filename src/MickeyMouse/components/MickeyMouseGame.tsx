import React from "react";
import { MickyMouseContext } from "../state/context";
import MickeyMouseLegend from "./MickeyMouseLegend";
import UserTargetList from "./UserTargetList";

const MickeyMouseGame = () => {
  const { state } = React.useContext(MickyMouseContext);

  return (
    <React.Fragment>
      <div className="row justify-content-between">
        <div className="col-5 offset-md-1">
          <UserTargetList playerid={1} active={state.ActivePlayer === 1} />
        </div>
        <div className="col-1">
        <MickeyMouseLegend />
        </div>
        <div className="col-5">
          <UserTargetList playerid={2} active={state.ActivePlayer === 2} />
        </div>

      </div>
    </React.Fragment>
  );
};

export default MickeyMouseGame;
