import React, { useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import * as Icons from 'react-bootstrap-icons';

export interface IFive0OneKeyboardProps {
    OnEnter(value: string | number): void
}

const Five0OneKeyboard = (props: IFive0OneKeyboardProps) => {

    const [numericPadString, enterNumericPadString] = useState<string>(' ');

    const { OnEnter } = props;

    const handleOnEnter = (value: number) => {
        OnEnter(value);
    }

    const enterNumericPadValue = (value: string) => {
        console.log(value);
        enterNumericPadString(numericPadString + value);
        console.log(numericPadString);
    }

    const passNumericPadValue = () => {
        OnEnter(numericPadString);
        enterNumericPadString(' ');
    }

    const passNumericPadValueAsRemaining = () => {
        OnEnter('/' + numericPadString);
        enterNumericPadString(' ');
    }

    const enterCloseWithDarts = (value: number) => {
        OnEnter("*" + value);
    }

    const clearEnteredValue = () => {
        enterNumericPadString(' ');
    }
    const backstepScore = () => {
        OnEnter("-");
    }

    return (
        <React.Fragment>
            <Container>
                <Row>

                    <Col xs={2} className='d-flex flex-column gap-1' >
                        <Button variant='success' className='' onClick={() => handleOnEnter(180)}>180</Button>
                        <Button variant='success' className='' onClick={() => handleOnEnter(140)}>140</Button>
                        <Button variant='success' className='' onClick={() => handleOnEnter(100)}>100</Button>
                        <Button variant='success' className='' onClick={() => handleOnEnter(60)}>60</Button>
                        {/* <Button variant='success' className='' onClick={() => handleOnEnter(26)}>26</Button> */}
                    </Col>

                    <Col xs={6}>

                            <Row className='d-flex flex-row'>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("1")} size='lg'>1</Button>
                                </Col>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("2")} size='lg'>2</Button>
                                </Col>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("3")} size='lg'>3</Button>
                                </Col>
                            </Row>
                            <Row className='d-flex flex-row mt-1'>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("4")}>4</Button>
                                </Col>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("5")}>5</Button>
                                </Col>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("6")}>6</Button>
                                </Col>
                            </Row>
                            <Row className='d-flex flex-row mt-1'>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("7")}>7</Button>
                                </Col>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("8")}>8</Button>
                                </Col>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("9")}>9</Button>
                                </Col>
                            </Row>
                            <Row className='d-flex flex-row mt-1'>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='secondary' onClick={() => enterNumericPadValue("0")}>0</Button>
                                </Col>
                            </Row>
                            <Row className='mt-1'>
                                <Col xs={8}>
                                    <h2 className='text-warning border rounded bg-dark text-center'>&nbsp;{numericPadString}</h2>
                                </Col>
                                <Col xs={4}>
                                    <Button variant='dark' onClick={clearEnteredValue}><Icons.Trash size={24} /></Button>
                                </Col>
                            </Row>
                    </Col>
                    <Col xs={2} >
                            <Row>
                                <Col className='d-flex flex-column gap-1'>
                                    <Button variant='success' onClick={passNumericPadValue}>Scored</Button>
                                </Col>
                            </Row>
                            <Row className='mt-1'>
                                <Col className='d-flex flex-column gap-1'>

                                    <Button variant='warning' onClick={passNumericPadValueAsRemaining}>Left</Button>
                                </Col>
                            </Row>
                    </Col>

                    <Col xs={2} className='d-flex justify-content-start flex-column gap-3'>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(1)}>*1</Button>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(3)}>*2</Button>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(2)}>*3</Button>
                        <Button variant='danger' className='' onClick={backstepScore}><Icons.Backspace size={24} /></Button>
                    </Col>

                </Row>
                <Row>

                </Row>
            </Container>
        </React.Fragment>
    )
}

export default Five0OneKeyboard;