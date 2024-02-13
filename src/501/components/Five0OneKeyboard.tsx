import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import * as Icons from 'react-bootstrap-icons';

export interface IFive0OneKeyboardProps {
    OnEnter(value: string): void
}

const Five0OneKeyboard = (props: IFive0OneKeyboardProps) => {

    const [numericPadString, enterNumericPadString] = useState<string>('');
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

    // const handleKeyboardEvent = (e:KeyboardEvent)  => {
    //     e.preventDefault();
    //     console.log(e);
    //     switch (e.code)
    //     {
            
    //         case "Numpad1":
    //         case "Numpad2":
    //         case "Numpad3":
    //         case "Numpad4":
    //         case "Numpad5":
    //         case "Numpad6":
    //         case "Numpad7":
    //         case "Numpad8":
    //         case "Numpad9":
    //         case "Numpad0":
    //         case "Digit1":
    //         case "Digit2":
    //         case "Digit3":
    //         case "Digit4":
    //         case "Digit5":
    //         case "Digit6":
    //         case "Digit7":
    //         case "Digit8":
    //         case "Digit9":
    //         case "Digit0":
    //             let newEnteredValue = numericPadString + e.key;
    //             if (Number(newEnteredValue) > 180)
    //                 newEnteredValue = "180";
    //             console.log(newEnteredValue);
    //             enterNumericPadString(newEnteredValue);
    //             break;

    //         case "NumpadEnter":
    //         case "Enter":
    //             OnEnter(numericPadString);
    //             enterNumericPadString('');
    //             break;
    //         case "Backspace":
    //         case "Delete":
    //             enterNumericPadString('');
    //             break;
    //         default:
    //             break;
    //     }

    // }

    // useEffect(() => {
    //     window.addEventListener('keyup', handleKeyboardEvent);
    //     return () => window.removeEventListener('keyup', handleKeyboardEvent)
    // },[]);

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
                            
                                <Icons.Icon1Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("1")} />
                                <Icons.Icon2Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("2")} />
                                <Icons.Icon3Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("3")} />
                            {/* 
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("1")} >1</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("2")} >2</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("3")} >3</Button> 
                            */}
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                                <Icons.Icon4Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("4")} />
                                <Icons.Icon5Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("5")} />
                                <Icons.Icon6Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("6")} />
                            {/* <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("4")} >4</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("5")} >5</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("6")} >6</Button> */}
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                                <Icons.Icon7Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("7")} />
                                <Icons.Icon8Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("8")} />
                                <Icons.Icon9Square color='#fff' size={42} style={{ width: "100%" }} onClick={() => enterNumericPadValue("9")} />
                            {/* <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("7")} >7</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("8")} >8</Button>
                            <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("9")} >9</Button> */}
                        </div>
                        <div className='d-flex flex-row justify-content-around'>
                            
                            <Icons.Icon0Square color='#fff' size={42} style={{flexGrow:1}} onClick={() => enterNumericPadValue("0")} />
                            <Icons.CircleHalf color='Lime' size={42} style={{flexGrow:1}} onClick={passNumericPadValue} />
                            <Icons.SquareHalf color='Yellow' size={42} style={{flexGrow:1}} onClick={passNumericPadValueAsRemaining} />
                            {/* <Button variant='secondary' style={{ width: "100%" }} onClick={() => enterNumericPadValue("0")} >0</Button> 
                                <Button variant='success' onClick={passNumericPadValue} style={{flexGrow:1}} >Scored</Button>
                                <Button variant='warning' onClick={passNumericPadValueAsRemaining} style={{flexGrow:1}}>Left</Button>*/}
                        </div>
                        <div className='d-flex flex-row justify-content-between gap-2'>
                                <h4 className='text-warning text-center mt-1' style={{flexGrow:8}} >&nbsp;{numericPadString}</h4>
                                <Button variant='dark' onClick={clearEnteredValue} style={{flexGrow:0.25}}><Icons.BackspaceFill /></Button>
                        </div>
                    </Col>

                    <Col xs={3} className='d-flex justify-content-between flex-column gap-2'>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(1)} style={{ flexGrow: 1 }}>
                            <Icons.ArrowUpRightCircle size={24} />
                        </Button>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(3)} style={{ flexGrow: 1 }}>                            
                            <Icons.ArrowUpRightCircle size={24} />
                            <Icons.ArrowUpRightCircle size={24} />
                        </Button>
                        <Button variant='info' className='' onClick={() => enterCloseWithDarts(2)} style={{ flexGrow: 1 }}>
                            <Icons.ArrowUpRightCircle size={24}/>                            
                            <Icons.ArrowUpRightCircle size={24} />                            
                            <Icons.ArrowUpRightCircle size={24} />
                        </Button>
                        <Button variant='danger' className='' onClick={backstepScore} style={{ flexGrow: 1 }}>
                            <Icons.ArrowLeftCircle size={27}/>
                        </Button>
                    </Col>

                </Row>
                <Row>

                </Row>
            </Container>
        </React.Fragment>
    )
}

export default Five0OneKeyboard;