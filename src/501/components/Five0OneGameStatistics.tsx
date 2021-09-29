import * as React from 'react';
import * as Icons from 'react-bootstrap-icons';

import { GameStats } from '../model/GameStats';
import { IPlayer } from '../model/Player';

interface IFive0OneGameStatsProps {
    player: IPlayer,
    selectedSet: number,
    isWinner: boolean
}



const Five0OneGameStats: React.FunctionComponent<IFive0OneGameStatsProps> = (props) => {

    const { player } = props;
    const { name, wonSets } = player;


    const stats = new GameStats(props.player);

    const StatColumn = (props: { label: string, value: string, enhance?: boolean | null }) => {


        const { label, value, enhance } = props;
        return (
            <div className="col-4">
                <div className="row py-1">
                    <div className="col-6 py-1 text-end">
                        <h5>{label}</h5>
                    </div>
                    <div className="col-4 text-white bg-dark rounded h5 text-center py-1">
                        {enhance ?
                            <span className="text-warning">{value}</span>
                            :
                            <span>{value}</span>
                        }
                    </div>
                </div>
            </div>);
    }

    const OtherStats = () => {
        return (<React.Fragment>
            <StatColumn label="Avg pr Dart" value={avgScoreprDart.toString()} />
            <StatColumn label="Avg" value={(+avgScoreprDart * 3).toFixed(2)} />
            <StatColumn label="Darts" value={setDarts.toString()} />
        </React.Fragment>);
    }

    const TonPlusTon180s = () => {
        return (<React.Fragment>
            <StatColumn label="Ton" value={stats.getTon().toString()} />
            <StatColumn label="+Ton" value={stats.getPlusTon().toString()} />
            <StatColumn label="180's" value={stats.get180s().toString()} enhance />
        </React.Fragment>
        );
    }

    const setDartBadges = [];
    const setClosingBadges = [];
    const setScoreGroups = [];

    const setScore: number = stats.getScore();
    const setDarts: number = stats.getDarts();
    const avgScoreprDart: string = (setScore / setDarts).toFixed(2);

    for (const iterator of stats.getCheckoutDarts()) {
        setDartBadges.push(<span className="badge pill text-center bg-dark text-white py-2 mx-1" style={{ width: 65 }}>{iterator}</span>)
    }

    for (const iterator of stats.getClosings()) {
        setClosingBadges.push(<span className="badge pill text-center bg-dark text-white py-2 mx-1" style={{ width: 65 }}>{iterator.value}</span>);
    }

    for (const iterator of stats.getScoreGroups()) {
        setScoreGroups.push(<h5 className="badge bg-warning text-dark px-2 py-3 mx-1" >{iterator.Lable} : {iterator.ScoresCount}</h5>)
    }


    return (
        <React.Fragment>
            <div className="p-2 border rounded border-danger mb-3">
                <div className="row text-start">

                    <div className="col-2">

                        <div className="row justify-content-between my-4">
                            <div className="col-auto h2">{name}</div>
                            <div className="col-auto h2">{wonSets}</div>
                        </div>

                        <div className="row">
                            {props.isWinner ?
                                <Icons.TrophyFill size={128} color="gold" />
                                : <Icons.TrophyFill size={128} color="silver" />
                            }
                        </div>
                    </div>

                    <div className="col-10">

                        <div className="row text-start pb-3 mb-1 pt-2">
                            <div className="row mb-2">
                                <div className="col-2 text-end h4">Darts</div>
                                <div className="col-10 text-start h4">{setDartBadges}</div>
                            </div>
                            <div className="row">
                                <div className="col-2 text-end h4">Check Out</div>
                                <div className="col-10 text-start h4">{setClosingBadges}</div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="row">
                                <TonPlusTon180s />
                            </div>

                            <div className="row py-2">
                                <OtherStats />
                            </div>
                        </div>

                    </div>

                </div>

                <div className="row mt-1 pt-2">
                    <div className="col-2 h6 text-start">Scoring groups</div>
                    <div className="col-10 text-start">{setScoreGroups}</div>
                </div>
            </div>
        </React.Fragment>
    );

};

export default Five0OneGameStats;

