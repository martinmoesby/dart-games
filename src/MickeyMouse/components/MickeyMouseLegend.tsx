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
        <div className="row" style={{ marginTop: 11 }}>
            <div className="py-2">
                <h3 className="text-center">{text}</h3>
            </div>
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

    const switchButtonVIsibleClasses = `btn btn-success mt-1" ${state.GameStatus === Status.InProgress ? "visible" : "invisible" }`;

    return (
        <React.Fragment>
            <div className="col-auto bg-black rounded pb-2">
                <div className="row mb-3">
                    <div className="text-center pt-2"><h3><Icons.Bullseye size="36" color="lime" /></h3></div>
                </div>
                <div className="text-white">
                {middleColum}
                <LegendItem text="D" />
                <LegendItem text="T" />
                <LegendItem text="B" />
                </div>
                
                <button className={switchButtonVIsibleClasses} onClick={() => dispatch(switchPlayer(state.ActivePlayer=== 1 ? 2 :1))}>
                    {state.ActivePlayer === 1 ?
                    <Icons.ArrowRight size="48" color="white" /> :
                    <Icons.ArrowLeft size="48" color="white" />
                    }
                </button>
            </div>
        </React.Fragment>

    );
};

export default MickeyMouseLegend;
