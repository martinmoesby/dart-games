import React from 'react';
import { IScore } from '../model/Score';
import { Five0OneContext } from '../state/context';



export interface IScoreListProps {
    playerId:number,
    setId:number
}

const ScoreItem = (score:IScore) => {

    return (
        <div className="row justify-content-between mx-2">
            {/* <div className="col-3 text-start">{score.setId}</div> */}
            <div className="col-3 text-center"><h5 className="text-info">{score.turnNumber}</h5></div>
            {/* <div className="col-3 text-center">{score.darts}</div> */}
            <div className="col-3 text-end text-success text-muted h5">{score.value}</div>
        </div>

    );

}

const ScoreList:React.FC<IScoreListProps> = (props:IScoreListProps) => {

    const { state } = React.useContext(Five0OneContext);

    const scores = props.playerId === 1 ? state.player1!.scores : state.player2!.scores;

    return (
        <React.Fragment>
            <h5>Runde {state.activeSet}</h5>
            {
                scores.filter(fltr => {
                    return fltr.setId === props.setId
                }).map((sc, index) => {
                    return <ScoreItem key={index} {...sc} />
                })
            }
        </React.Fragment>

    )

}

export default ScoreList;