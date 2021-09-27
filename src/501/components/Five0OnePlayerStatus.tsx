import React from 'react';
import * as Icons from 'react-bootstrap-icons';
import { IPlayer } from '../model/Player';
import ScoreListItem from './ScoreListItem';

interface IPlayerStatusProps {
    player: IPlayer,
    activePlayerId: number,
    currentSet: number
}

const PlayerStatus = (props: IPlayerStatusProps) => {


    const { player, currentSet, activePlayerId } = props;

    let lastScore: number = 0;
    let totalDarts: number = 0;

    const currentSetScores = player.scores.filter(flt => { return flt.setId === currentSet })

    if (currentSetScores.length > 0) {
        lastScore = currentSetScores[currentSetScores.length - 1].value
        totalDarts = currentSetScores.reduce((sum, current) => sum + current.darts, 0);
    }

    return (
        <React.Fragment>
            <div className={activePlayerId === player.id ? "position-relative border rounded bg-white border-success" : "position-relative border rounded border-danger bg-dark"}>

                {/* <Curtain bg="#f00" opacity={0.1} visible={activePlayerId === player.id} /> */}

                <div className="row d-flex justify-items-between p-3">

                    <div className="col-2">
                        {player.id === props.activePlayerId ? <Icons.PersonPlusFill size={32} color="lime" /> : <Icons.PersonDashFill size={32} color="darkgreen" />}
                    </div>
                    <div className={activePlayerId === player.id ? "col text-success" : "col h2 text-muted"}><h1>{player.name}</h1></div>
                    <div className="col-2 text-right text-info h5">({player.handicap})</div>
                </div>

                <div className="row mt-1 p-4" style={{ height: "160px" }}>
                    <div className="col-12 d-flex justify-content-between ">

                        <div className="col-6">
                            <span className="text-success" style={{ fontSize: "4rem" }}>
                                {player.wonSets}
                            </span>
                        </div>

                        <div className="col-1 pt-4"><Icons.PersonLinesFill size="24" color="green" /></div>
                        <div className="col-5">
                            {player.scores.filter(flt => {
                                return flt.setId === currentSet
                            }
                            ).slice(-3)
                                .map((sc, index) => {
                                    return <ScoreListItem key={index} totalScore={sc.newTotalScore} currentScore={sc.value} />
                                })}
                        </div>
                    </div>
                </div>

                <div className="row mt-1 justify-content-between px-4" style={{marginRight:"3px"}}>
                        <div className="col-4 text-start text-info" style={{ fontSize: "5rem" }}>{totalDarts}</div>
                        <div className="col-4 offset-md-2 text-end text-secondary" style={{ fontSize: "5rem" }}>{lastScore}</div>
                </div>

                <div className="row my-1">
                    <div className="text-center text-success" style={{ fontSize: "12rem" }}>{player.currentScore}</div>
                </div>
            </div>
        </React.Fragment>
    );

}

export default PlayerStatus;