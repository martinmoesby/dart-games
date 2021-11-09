import React from "react";
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
//   FormLabel,
  FormControl,
} from "react-bootstrap";

interface ICreateClubProps {}

const CreateClub: React.FC<ICreateClubProps> = (props) => {
  return (
    <React.Fragment>
      <Container>
        <h1 className="mb-5">Create club</h1>
        <Form>
          <Row className="mb-2">
            <FormGroup>
              <FormControl id="clubName" placeholder="Klubbens Navn" />
            </FormGroup>
          </Row>
          <Row className="mb-2">
            <Col xs={10}>
              <FormGroup>

                <FormControl id="streetName" placeholder="Vej/gade navn" />
              </FormGroup>
            </Col>
            <Col xs={2}>
              <FormGroup>

                <FormControl id="streetNo" placeholder="Nr." />
              </FormGroup>
            </Col>
          </Row>
          <Row className="mb-2">
            <Col xs={4}>
              <FormGroup>

                <FormControl id="zipcode"placeholder="Postnr." />
              </FormGroup>
            </Col>
            <Col xs={8}>
              <FormGroup>
                <FormControl id="city" placeholder="By"/>
              </FormGroup>
            </Col>
          </Row>
        </Form>
      </Container>
    </React.Fragment>
  );
};

export default CreateClub;
