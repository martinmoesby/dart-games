import React, { useReducer } from 'react'
import * as Boot from 'react-bootstrap';
import * as Icons from 'react-bootstrap-icons';
import { Status } from '../../common/Status';
import { Five0OneContext } from '../state/context';
import { five0OneGameReducer } from '../state/reducer';
import { initialFive0OneGameState } from '../state/state';
import Five0OneGame from './Five0OneGame';
import Five0OneGameSettings from './Five0OneGameSettings';

export interface IFive0OneProps {

}

const Five0One = (_: IFive0OneProps) => {
    
    const [state, dispatch] = useReducer(five0OneGameReducer, initialFive0OneGameState);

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
                            <Icons.TrophyFill size={128} color="gold" />
                            <hr />
                            <h1>Game over</h1>
                            <h2>Spil vundet af {state.winner === 1 ? state.player1!.name : state.player2!.name}</h2>
                            <h3>med {state.winner === 1 ? state.player1!.wonSets :  state.player2!.wonSets} mod {state.winner === 1 ? state.player2!.wonSets :  state.player1!.wonSets}</h3>
                            <hr />
                            <Boot.Button >Se statistik</Boot.Button>
                        </div>
}
                    </Boot.Col>
                </Boot.Row>

            </Boot.Container>
        </Five0OneContext.Provider>
    );


}


export default Five0One;