import React, { useReducer, useState } from 'react'
import * as Boot from 'react-bootstrap';

import { Status } from '../../common/Status';
import { Five0OneContext } from '../state/context';
import { five0OneGameReducer } from '../state/reducer';
import { initialFive0OneGameState } from '../state/state';
import Five0OneGame from './Five0OneGame';
import Five0OneGameSettings from './Five0OneGameSettings';
import Five0OneDataservice from '../../services/DataService';
import Five0OneGameStats from './Five0OneGameStatistics';

export interface IFive0OneProps {

}

const Five0One = (_: IFive0OneProps) => {
    
    const [state, dispatch] = useReducer(five0OneGameReducer, initialFive0OneGameState);
    const [gameSaved, setGameSaved] = useState<boolean>(false);
    const [selectedSet, setSelectedSet] = useState<number>(1);

    
    const saveGame = async () => {

        await Five0OneDataservice.create(state)
        .then(() => {
            
            setGameSaved(true);

        }).catch(error => {
            console.error(error);
        });

    }

    const setButtons = [];

    for (let index = 0; index < state.totalSets; index++) {
        setButtons.push(
            <button key={index} className="btn btn-secondary btn px-3" onClick={()=> setSelectedSet(index+1)}>{index +1}</button>
        );
    };

    return (
        <Five0OneContext.Provider value={{ state, dispatch }} >
            <Boot.Container fluid>
                <Boot.Row className="mt-3">
                    <Boot.Col xs={12}>
                        {state.status === Status.InProgress ?
                            <Five0OneGame />
                        :
                        state.status === Status.NotStarted ?
                            <Five0OneGameSettings />
                        :
                        <div className="text-center">
                            <Five0OneGameStats player={state.player1!} selectedSet = {selectedSet} isWinner={state.winner === 1} />
                            <hr />
                            <Five0OneGameStats player={state.player2!} selectedSet= {selectedSet} isWinner={state.winner === 2}/>
                            {/* <div className="row text-start">
                                <div className="col-2 h6 pt-2">Vis runde</div>
                                <div className="col-10 text-start">
                                    <div className="btn-group">                            
                                        {setButtons}
                                    </div>
                                </div>
                            </div> */}
                            {gameSaved ? 
                            null :
                            <Boot.Button onClick={saveGame} >Gem spil i database</Boot.Button>
                            }
                        </div>
                        }
                    </Boot.Col>
                </Boot.Row>

            </Boot.Container>
        </Five0OneContext.Provider>
    );


}


export default Five0One;