import React  from "react";
import { Col, Container, Row } from "react-bootstrap";
import Profile from './Profile';

interface IMainProps {

}

const Main:React.FC<IMainProps> = (props) => {
    
    return(<React.Fragment>
        <Container>
            <h1>CLub Management</h1>
            <Row>
                <Col xs={4}>
                    [Partial Members list here]
                </Col>
                <Col xs={4}>
                    [Partial eventlist here]
                </Col>
                <Col xs={4}>
                    <Profile />
                </Col>
            </Row>
        </Container>
    </React.Fragment>
    );
}

export default Main;