import React from "react";
import { BrowserRouter as Router,Link,Route, Switch } from "react-router-dom";
import { Container, Nav } from "react-bootstrap";
import * as Icons from 'react-bootstrap-icons';

import About from "./common/About";
import DartGames from "./common/DartGames";
import SlideInPane from "./common/SlideInPane";
import NavigationBar from "./common/NavigationBar";
import NavigationItems from "./common/NavigationItems";
import Footer from "./common/Footer";

import MickeyMouse from "./MickeyMouse/components/Mickeymouse";
import Five0One from "./501/components/Five0One";

import "./App.css";
import { useAuth0 } from "@auth0/auth0-react";
import Calendar from "./club/components/Calendar";

const App: React.FC = () => {

  const { user, isAuthenticated } = useAuth0();

  const [showRight, setShowRight] = React.useState<boolean>(false);
  const [showLeft, setShowLeft] = React.useState<boolean>(false);
  
  const handleClose = (side:"LEFT"|"RIGHT"):void => {
    switch  (side) {
      case "LEFT":
        setShowLeft(false);
        break;
      case "RIGHT":
        setShowRight(false);
    }
  };

  return (
    <Router>
      <NavigationBar setShowLeft={setShowLeft} setShowRight={setShowRight}> 
        {isAuthenticated ? <Link to="/profile" className="text-muted small"><Icons.PersonBoundingBox color="#666" size={18} xlinkTitle={user?.nickname} /></Link> : null }
      </NavigationBar>

      <SlideInPane onHide={()=> handleClose("LEFT")} show={showLeft} position="LEFT" title="Dart Games">
        <NavigationItems linkclass="" />
      </SlideInPane>

      <SlideInPane onHide={()=> handleClose("RIGHT")} show={showRight} position="RIGHT" title="Klub">
        <Nav defaultActiveKey="/" className="d-flex">
            <Nav.Link href="/" eventKey="tur-01" className="text-muted">
              <Icons.Building size={64} color="#99F" />
              <br/><span className="small text-white">Klub</span>
            </Nav.Link>
          <Nav.Link href="/calendar" eventKey="cal-01" className="text-muted">
              <Icons.Calendar2Date size={64} color="#9F9" />
              <br/><span className="small text-white" >Kalender</span>
            </Nav.Link>

            <Nav.Link href="/club" eventKey="club-01" className="text-muted">
              <Icons.People size={64} color="#F99"/>
              <br/><span className="small text-white" >Medlemmer</span>
            </Nav.Link>

            <Nav.Link href="/events" eventKey="tur-01" className="text-muted">
              <Icons.Bullseye size={64} color="lime" />
              <br/><span className="small text-white" >Turneringer</span>
            </Nav.Link>
      </Nav>
      </SlideInPane>

      <Container fluid>

        <Switch>
          <Route exact path="/">
            <DartGames />
          </Route>

          <Route path="/mickeymouse">
            <MickeyMouse />
          </Route>

          <Route path="/game501">
            <Five0One />
          </Route>

          <Route path="/about">
            <About />
          </Route>
          <Route path="/calendar">
            <Calendar />
          </Route>
        </Switch>
      </Container>
      <Footer />
    </Router>
  );
};

export default App;
