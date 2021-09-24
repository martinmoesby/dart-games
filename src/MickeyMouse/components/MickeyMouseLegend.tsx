import * as React from 'react';
import * as Icons from 'react-bootstrap-icons';

interface ILegendProps {
    text: string | number
}

const LegendItem = (props: ILegendProps) => {

    const { text } = props;

    return (
        <div className="row" style={{ marginTop: 11 }}>
            <div className="py-2 text-center">
                <h3 className="text-light text-center">{text}</h3>
            </div>
        </div>
    );

}

const MickeyMouseLegend: React.FC = () => {

    const middleColum = [];

    for (let index = 0; index < 8; index++) {
        middleColum.push(
            <LegendItem key={index} text={20 - index}/>
        );
    };

    return (
        <React.Fragment>
            <div className="row mb-3">
                <div className="text-center pt-2"><h3><Icons.Bullseye size="36" color="lime" /></h3></div>
            </div>
            {middleColum}
            <LegendItem text="D" />
            <LegendItem text="T" />
            <LegendItem text="B" />
        </React.Fragment>

    );
};

export default MickeyMouseLegend;
