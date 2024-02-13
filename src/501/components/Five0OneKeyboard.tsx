import React, { useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import * as Icons from 'react-bootstrap-icons';

export interface IFive0OneKeyboardProps {
    OnEnter(value: string): void
}

const Five0OneKeyboard = (props: IFive0OneKeyboardProps) => {

    const [numericPadString, enterNumericPadString] = useState<string>(' ');

    const { OnEnter } = props;

    const handleOnEnter = (value: string) => {
        OnEnter(value);
    }

    const enterNumericPadValue = (value: string) => {
        
        let newEnteredValue = numericPadString + value;
        if (Number(newEnteredValue) > 180)
            newEnteredValue = "180";

        enterNumericPadString(newEnteredValue);
    }

    const passNumericPadValue = () => {
        OnEnter(numericPadString);
        enterNumericPadString('');
    }

    const passNumericPadValueAsRemaining = () => {
        OnEnter('/' + numericPadString);
        enterNumericPadString('');
    }

    const enterCloseWithDarts = (value: number) => {
        OnEnter("*" + value);
    }

    const clearEnteredValue = () => {
        enterNumericPadString('');
    }
    
    const backstepScore = () => {
        OnEnter("-");
    }

    return (
        <React.Fragment>
            <Container>
                <Row>

                    <Col xs={3} className='d-flex flex-column justify-content-between gap-1' >
                        <Button variant='success' className='border-light' onClick={() => handleOnEnter("180")} style={{flexGrow:1}}>180</Button>
                        <Button variant='success' className='' onClick={() => handleOnEnter("140")} style={{flexGrow:1}}>140</Button>
                        <Button variant='success' className='' onClick={() => handleOnEnter("100")} style={{flexGrow:1}}>100</Button>
                        <Button variant='success' className='' onClick={() => handleOnEnter("60")} style={{flexGrow:1}}>60</Button>
                    </Col>

                    <Col xs={6} className='d-flex flex-column justify-content-between gap-2'>
                            
                        <div className='d-flex flex-row justify-content-between gap-2'>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("1")} size='lg'>1</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("2")} size='lg'>2</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("3")} size='lg'>3</Button>
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("4")} size='lg'>4</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("5")} size='lg'>5</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("6")} size='lg'>6</Button>
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("7")} size='lg'>7</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("8")} size='lg'>8</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("9")} size='lg'>9</Button>
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("0")} size='lg'>0</Button>
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                                <Button variant='success' onClick={passNumericPadValue} style={{flexGrow:1}} >Scored</Button>
                                <h4 className='text-warning text-center mt-1' style={{flexGrow:8}} >&nbsp;{numericPadString}</h4>
                                <Button variant='dark' onClick={clearEnteredValue} style={{flexGrow:0.25}}><Icons.BackspaceFill size={18} /></Button>
                                <Button variant='warning' onClick={passNumericPadValueAsRemaining} style={{flexGrow:1}}>Left</Button>
                        </div>
                    </Col>

                    <Col xs={3} className='d-flex justify-content-between flex-column gap-2'>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(1)} style={{flexGrow:1}}>*1</Button>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(3)} style={{flexGrow:1}}>*2</Button>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(2)} style={{flexGrow:1}}>*3</Button>
                        <Button variant='danger' className='' onClick={backstepScore} style={{flexGrow:1}}><Icons.Backspace size={24} /></Button>
                    </Col>

                </Row>
                <Row>

                </Row>
            </Container>
        </React.Fragment>
    )
}

export default Five0OneKeyboard;