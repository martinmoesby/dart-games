import React, { useReducer } from 'react';
import UserInput, { IUserInputProps } from './UserInput';
import MickeyMouseGameSettings from './MickeyMouseGameSettings';
import UserTargetList from './UserTargetList';
import MickeyMouseLegend from './MickeyMouseLegend';
import { mickeyMousGameReducer } from '../state/reducer';
import { initialMickeyMouseGameState } from '../state/state';
import { MickyMouseContext } from '../state/context';

export interface IMickeyMouseProps {
    noOfhits: number,
    noOfSets: number,
    canStart: boolean,
    currentSet: number,
    targetsPlayer1: { value: string, count: number }[],
    targetsPlayer2: { value: string, count: number }[],
}

const MickeyMouse: React.FC = () => {

    const [state, dispatch] = useReducer(mickeyMousGameReducer, initialMickeyMouseGameState);
    // const [rounds, setRounds] = useState(1);
    // const [hits, setHits] = useState(3);

    const p1Props: IUserInputProps = {
        color: "green",
        placeholdertext: "Angiv Grøn spiller/hold",
        iconSize: 24,
        playerId: 1,
    }

    const p2Props: IUserInputProps = {
        playerId: 2,
        color: "red",
        placeholdertext: "Angiv Rød spiller/hold",
        iconSize: 24,
    }

    // const onSetsChangedHandler = (value: string) => {
    //     setHits(+value)
    // }
    //  onSetsChange={onSetsChangedHandler} onTargetsChange={onTargetChangedHandler}
    // const onTargetChangedHandler = (value: string) => {
    //     setRounds(+value);
    // }

    return (
        <MickyMouseContext.Provider value={{ state, dispatch }} >


            <div className="row mt-3 mb-5">
                <h1 className="text-success text-center">Mickey Mouse Game</h1>
            </div>

            <MickeyMouseGameSettings />

            <div className="row justify-content-start">
                <div className="col-5">
                    {state.player1 ?<UserTargetList playerid={1} /> : <UserInput {...p1Props} /> }
                </div>
                <div className="col-1 bg-dark text-warning rounded border border-warning">
                    <MickeyMouseLegend />
                </div>
                <div className="col-5">
                    {state.player2 ? <UserTargetList playerid={2} /> : <UserInput {...p2Props} /> }
                </div>
            </div>

        </MickyMouseContext.Provider>
    );
}

export default MickeyMouse;
