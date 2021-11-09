import React from "react";
import { Col, Container, Row } from "react-bootstrap";

interface IMainProps {

}

const Main:React.FC<IMainProps> = (props) => {

    return(<React.Fragment>
        <h1>CLub Management</h1>
        <Container>
            <Row>
                <Col xs={4}>
                    [Partial Members list here]
                </Col>
                <Col xs={4}>
                    [Partial eventlist here]
                </Col>
                <Col xs={4}>
                    [Partial Members list here]
                </Col>

            </Row>
        </Container>
    </React.Fragment>
    );
}

export default Main;