import * as React from 'react';

export interface IMickeyMouseGameSettingsProps {
    // onSetsChange: (value: string) => void,
    // onTargetsChange: (valule: string) => void
}

const MickeyMouseGameSettings: React.FunctionComponent<IMickeyMouseGameSettingsProps> = (props) => {

    // const setsInputRef = React.useRef<HTMLInputElement>(null);
    // const hitsInputRef = React.useRef<HTMLInputElement>(null);

    // const setChangedHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    //     // const value = event.target.value;
    //     props.onSetsChange(setsInputRef.current!.value);
    // }

    // const hitChangedHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    //     props.onTargetsChange(hitsInputRef.current!.value);
    // }
    
    // ref={setsInputRef} onChange={setChangedHandler}
    // ref={hitsInputRef} onChange={hitChangedHandler}

    return (
        <React.Fragment>
            <div className="row mb-3 p-3">
                <div className="col-4">
                    <div className="input-group">
                        <div className="input-group-prepend">
                            <span className="input-group-text" id="basic-addon">
                                Antal Set (max 11)?
                            </span>
                        </div>
                        <input min="1"  max="11" type="number" className="form-control" id="gamesets" placeholder="Bedst ud af ?"></input>
                    </div>
                </div>
                <div className="col-4 offset-md-2">
                    <div className="input-group">
                        <div className="input-group-prepend">
                            <span className="input-group-text" id="basic-addon">
                                3-7 pr felt
                            </span>
                        </div>
                        <input min="3" max="7" type="number" className="form-control" id="targethits" placeholder="Antal hits pr felt?"></input>
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export default MickeyMouseGameSettings;
