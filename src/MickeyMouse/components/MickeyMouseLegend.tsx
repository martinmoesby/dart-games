import * as React from 'react';
import * as Icons from 'react-bootstrap-icons';

const MickeyMouseLegend: React.FC = () => {

    const middleColum = [];

    for (let index = 0; index < 8; index++) {
        middleColum.push(
            <div key={index} className="row mt-1">
                <div className="col-12 btn-group py-2">
                    <button type="button" className="btn btn-dark btn-lg" disabled>
                        <span className="h5 text-warning">{20 - index}</span>
                    </button>
                </div>
            </div>

        );
    };

    middleColum.push(
        <div  key={8} className="row mt-1">
            <div className="col-12 btn-group py-2">
                <button type="button" className="btn btn-dark btn-lg" disabled>
                    <span className="h5 text-warning">D</span>
                </button>
            </div>
        </div>
    );
    middleColum.push(
        <div  key={9} className="row mt-1">
            <div className="col-12 btn-group py-2">
                <button type="button" className="btn btn-dark btn-lg" disabled>
                    <span className="h5 text-warning">T</span>
                </button>
            </div>
        </div>

    );
    middleColum.push(
        <div  key={10} className="row mt-1">
            <div className="col-12 btn-group py-2">
                <button type="button" className="btn btn-dark btn-lg" disabled>
                    <span className="h5 text-warning">B</span>
                </button>
            </div>
        </div>

    );
    return (
        <React.Fragment>
            <div className="row d-flex justify-content-between">
                <div className="text-center pt-2"><h3><Icons.Bullseye size="22" /></h3></div>
            </div>
            {middleColum}
        </React.Fragment>

    );
};

export default MickeyMouseLegend;
