import React, { useReducer } from 'react'
import * as Boot from 'react-bootstrap';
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
                        {state.status=== Status.InProgress ?
                        <Five0OneGame />
                        :
                        <Five0OneGameSettings />
}
                    </Boot.Col>
                </Boot.Row>

            </Boot.Container>
        </Five0OneContext.Provider>
    );


}


export default Five0One;