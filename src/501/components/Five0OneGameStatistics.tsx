import * as React from 'react';
import * as Icons from 'react-bootstrap-icons';

import { GameStats } from '../model/GameStats';
import { IPlayer } from '../model/Player';

interface IFive0OneGameStatsProps {
    player:IPlayer,
    selectedSet:number,
    isWinner:boolean
}



const Five0OneGameStats: React.FunctionComponent<IFive0OneGameStatsProps> = (props) => {

     const { player, selectedSet } = props;
    const {name, wonSets } = player;

 
    const stats = new GameStats(props.player);

    const StatColumn = (props:{label:string, value:string}) => {
        const {label, value}= props;

        return(             
            <div className="col-4">
                <div className="row py-1">
                    <div className="col-6 py-1 text-end">
                        <h5>{label}</h5>
                    </div>
                    <div className="col-4 text-white bg-dark rounded h5 text-center py-1">
                        {value}
                    </div>
                </div>
            </div>);
    }

    const OtherStats = () => {
        return (<React.Fragment>
            <StatColumn label="Gns. score" value={avgScoreprDart.toString()} />
            <StatColumn label="Score" value={setScore.toString()} />
            <StatColumn label="Darts" value={setDarts.toString()} />
        </React.Fragment>);
    }

    const TonPlusTon180s = () => {
        return (<React.Fragment>
            <StatColumn label="Ton" value={stats.getTon(selectedSet).toString()} />
            <StatColumn label="+Ton" value={stats.getPlusTon(selectedSet).toString()} />
            <StatColumn label="180's" value={stats.get180s(selectedSet).toString()} />
        </React.Fragment>
        );
    }

    const setDartBadges = [];
    const setClosingBadges = [];
    const setScoreGroups = [];

    const setScore:number = stats.getScore(selectedSet);
    const setDarts:number = stats.getDarts(selectedSet);
    const avgScoreprDart:string = (setScore / setDarts).toFixed(2);

    for (const iterator of stats.getAllDarts()) {
        setDartBadges.push(<span className="badge bg-success p-3 mx-1" style={{width:60}}>{iterator.darts}</span>)
    }

    for (const iterator of stats.getClosings()) {
        setClosingBadges.push(<span className="badge bg-primary p-3 mx-1" style={{width:60}}>{iterator.value}</span>);
    }

    for(const iterator of stats.getScoreGroups()) {
        setScoreGroups.push(<h5 className="badge bg-warning text-dark px-2 py-3 mx-1" >{iterator.Lable} : {iterator.ScoresCount}</h5>)
    }


    return (
      <React.Fragment>
          <div className="row text-start">

              <div className="col-2 border rounded border-info">
                    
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

                <div className="row text-start pb-3 mb-1 border rounded border-info">
                    <h3>Total</h3>
                    <div className="row mb-2">
                        <div className="col-3 text-start h5">Darts</div>
                        <div className="col-6 text-start">{setDartBadges}</div>
                    </div>
                    <div className="row">
                        <div className="col-3 text-start h5">Lukninger</div>
                        <div className="col-6 text-start">{setClosingBadges}</div>
                    </div>
                </div>

                <div className="row border rounded border-info">
                    <h6>Runde {selectedSet}:</h6>
                    <div className="row">
                        <TonPlusTon180s />
                    </div>

                    <div className="row py-2">
                        <OtherStats />
                    </div>
                </div>

              </div>

          </div>

          <div className="row mt-1 border rounded border-info pt-2">
              <div className="col-2 h6 text-start">Fordelinger</div>
              <div className="col-10 text-start">{setScoreGroups}</div>
          </div>

      </React.Fragment>
  );

};

export default Five0OneGameStats;

