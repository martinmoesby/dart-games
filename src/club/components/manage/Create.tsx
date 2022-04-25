import React , { useEffect } from "react";
import { useForm } from 'react-hook-form';
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
//   FormLabel,
  FormControl,
  Button,
} from "react-bootstrap";
import { ApplicationUser, Club } from "../../model/ClubModels";
import { useAuth0 } from "@auth0/auth0-react";
import { ClubDataService } from "../../service/genericService";
import { createNoSubstitutionTemplateLiteral } from "typescript";

interface ICreateClubProps {}

type FormData = {
    name:string,
    streetName:string,
    streetNumber:string,
    zip:string,
    city:string,
}


const CreateClub: React.FC<ICreateClubProps> = (props) => {
  const { user, isAuthenticated } = useAuth0();
  
  const { register, getValues, setValue } = useForm<FormData>();

  useEffect(()=> {
    setValue("name","New club");
    setValue("streetName","Vejnavn");

  },[]);


  const handleCreateClubSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(event);
      var data = getValues();
      console.log(user);
      if (user) {


       var owner:ApplicationUser = {
        userId:user.sub!,
        joinedClub:false,
        name:user.name,
        email:user.email!
      }

      const newClub:Club = {...data, owner, members:[]};

      console.log(newClub);
      ClubDataService.create(newClub).then(data => {
        console.log(data);
      }).catch(error => {
        console.warn("An error occurred trying to reach the API", error);
      });

    }
  }


  return (
    <React.Fragment>
      <Container>
        <h1 className="mb-5">Create club</h1>
        <Form onSubmit={handleCreateClubSubmit}>
          <Row className="mb-2">
            <FormGroup>
              <FormControl name="name" placeholder="Klubbens Navn" ref={register} />
            </FormGroup>
          </Row>
          <Row className="mb-2">
            <Col xs={10}>
              <FormGroup>

                <FormControl name="streetName" placeholder="Vej/gade navn"  ref={register}/>
              </FormGroup>
            </Col>
            <Col xs={2}>
              <FormGroup>

                <FormControl name="streetNo" placeholder="Nr." ref={register} />
              </FormGroup>
            </Col>
          </Row>
          <Row className="mb-2">
            <Col xs={4}>
              <FormGroup>

                <FormControl name="zip"placeholder="Postnr."  ref={register}/>
              </FormGroup>
            </Col>
            <Col xs={8}>
              <FormGroup>
                <FormControl name="city" placeholder="By" ref={register}/>
              </FormGroup>
            </Col>
          </Row>
          <Button type='submit'>Create</Button>
        </Form>
      </Container>
    </React.Fragment>
  );
};

export default CreateClub;
