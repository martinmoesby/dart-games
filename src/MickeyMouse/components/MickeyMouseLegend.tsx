import * as React from 'react';
import * as Icons from 'react-bootstrap-icons';
import { MickyMouseContext } from '../state/context';
import { switchPlayer } from '../state/reducer';
import { Status } from '../../common/Status';

interface ILegendProps {
    text: string | number
}

const LegendItem = (props: ILegendProps) => {

    const { text } = props;

    return (
        <div style={{ marginTop: 0, marginBottom:28 }}>
            <h1 className="text-center">{text}</h1>
        </div>
    );

}

const MickeyMouseLegend: React.FC = () => {

    const {state, dispatch} = React.useContext(MickyMouseContext)
    
    const middleColum = [];

    for (let index = 0; index < 8; index++) {
        middleColum.push(
            <LegendItem key={index} text={20 - index}/>
        );
    };

    const switchButtonVIsibleClasses = `btn mt-5" ${state.GameStatus === Status.InProgress ? "visible" : "invisible" }`;

    return (
        <React.Fragment>
            <div className="col-auto bg-black rounded pb-2 text-center">
                <div className="h5 text-warning pt-2 mb-5">{state.CurrentRound} of {state.TotalRounds}</div>
                <div className="text-white" >
                {middleColum}
                <LegendItem text="D" />
                <LegendItem text="T" />
                <LegendItem text="B" />
                </div>
                
                <button className={switchButtonVIsibleClasses} style={{marginTop:12}} onClick={() => dispatch(switchPlayer(state.ActivePlayer=== 1 ? 2 :1))}>
                    {state.ActivePlayer === 2 ?
                    <Icons.ArrowRightCircle size="48" color="lime" /> :
                    <Icons.ArrowLeftCircle size="48" color="lime" />
                    }
                    
                </button>
            </div>
        </React.Fragment>

    );
};

export default MickeyMouseLegend;
