import * as React from 'react';
import { MickyMouseContext } from '../state/context';
import { setRounds } from '../state/reducer';

export interface IMickeyMouseGameSettingsProps {
    // onSetsChange: (value: string) => void,
    // onTargetsChange: (valule: string) => void
}

const MickeyMouseGameSettings: React.FunctionComponent<IMickeyMouseGameSettingsProps> = (props) => {


    const { dispatch } = React.useContext(MickyMouseContext);

    const setsInputRef = React.useRef<HTMLInputElement>(null);
    const hitsInputRef = React.useRef<HTMLInputElement>(null);

    const setChangedHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
        // const value = event.target.value;
        event.preventDefault();
        dispatch(setRounds(+setsInputRef.current!.value));
    }

    const hitChangedHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault()
    }
    
    
    

    return (
        <React.Fragment>
            <div className="row mb-3 p-3">
                <div className="col-4">
                    <div className="input-group">
                        <div className="input-group-prepend">
                            <span className="input-group-text" id="basic-addon">
                                Runder (1-11)?
                            </span>
                        </div>
                        <input min="1" ref={setsInputRef} onChange={setChangedHandler}  max="11" type="number" className="form-control" id="gamesets" placeholder="Bedst ud af ? default er 1" ></input>
                    </div>
                </div>
                <div className="col-4 offset-md-2">
                    <div className="input-group">
                        <div className="input-group-prepend">
                            <span className="input-group-text" id="basic-addon">
                                Darts krævet (3-7):
                            </span>
                        </div>
                        <input ref={hitsInputRef} onChange={hitChangedHandler} min="3" max="7" type="number" className="form-control" id="targethits" placeholder="Antal hits pr felt? default er 3"></input>
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export default MickeyMouseGameSettings;
