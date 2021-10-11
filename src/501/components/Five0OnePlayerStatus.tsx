import React from 'react';
import { Checkout } from '../model/Checkouts';
import { IPlayer } from '../model/Player';
import ScoreListItem from './ScoreListItem';

interface IPlayerStatusProps {
    player: IPlayer,
    activePlayerId: number,
    currentSet: number,
    setOver:boolean,
    showSuggestions:boolean
}

const PlayerStatus = (props: IPlayerStatusProps) => {


    const { player, currentSet, activePlayerId, setOver } = props;

    const checkOutClass = new Checkout();
    
    const checkoutText = checkOutClass.getCheckOut(player.currentScore);

    let lastScore: number = 0;
    let totalDarts: number = 0;

    const currentSetScores = player.scores.filter(flt => { return flt.setId === currentSet })

    if (currentSetScores.length > 0) {
        lastScore = currentSetScores[currentSetScores.length - 1].value
        totalDarts = currentSetScores.reduce((sum, current) => sum + current.darts, 0);
    }

    console.log(props.showSuggestions, player.currentScore>41);

    return (
        <React.Fragment>
            <div className={activePlayerId !== player.id || setOver ? "position-relative" : "position-relative border rounded border-warning bg-black"}>

                {/* <Curtain bg="#f00" opacity={0.1} visible={activePlayerId === player.id} /> */}

                <div className="row d-flex justify-items-between p-3">

                    {/* <div className="col-2">
                        {player.id === props.activePlayerId ? <Icons.StarFill size={48} color="lime" /> : null }
                    </div> */}
                    <div className={activePlayerId === player.id && !setOver ? "col text-success" : "col text-muted"}><h1 style={activePlayerId === player.id && !setOver ? {color:"lime", fontSize:"4.5rem"} : {fontSize:"4.5rem"}}>{player.name}</h1></div>
                    <div className="col-2 text-right text-info h5">({player.handicap})</div>
                </div>

                <div className="row mt-1 px-4">
                    <div className="col-12 d-flex justify-content-between">

                        <div className="col-6">
                            <span className="text-success" style={{ fontSize: "5rem" }}>
                                {player.wonSets}
                            </span>
                        </div>
                        
                        <div className="col-6 text-end" style={{height:160}}>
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

                <div className="row mt-1 px-4">
                    <div className="col-12 d-flex justify-content-between">
                        <div className="col-6 text-start text-danger" style={{ fontSize: "5rem" }}>{totalDarts}</div>
                        <div className="col-6 text-end text-secondary" style={{ fontSize: "5rem" }}>{lastScore}</div>
                    </div>
                </div>

                <div className="row my-1">
                    <div className="text-center text-warning" style={{ fontSize: "14rem" }}>{player.currentScore}</div>
                </div>
                {props.showSuggestions && player.currentScore>41 ? <div className="row my-1">
                    <div className="text-center text-info h1">{checkoutText ? `Suggestion - ${checkoutText}`: null}</div>
                </div> : null}
            </div>
        </React.Fragment>
    );

}

export default PlayerStatus;