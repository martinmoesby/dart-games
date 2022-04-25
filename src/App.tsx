import React, { useReducer } from "react";
import { BrowserRouter as Router, Link, Route, Switch } from "react-router-dom";
import { Container } from "react-bootstrap";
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
import { ProtectedRoute } from './Auth0Provider';
import Calendar from "./club/components/Calendar";
import ClubSlideInMenu from "./club/components/ClubSlideInMenu";
import Main from './club/components/Main'
import CreateClub from './club/components/manage/Create';
import { clubmanagerReducer } from "./club/state/reducer";
import { initialCLubManagerState } from "./club/state/state";
import { ClubmanagerContext } from "./club/state/context";

const App: React.FC = () => {

  const [state, dispatch] = useReducer(clubmanagerReducer, initialCLubManagerState);

  const { user, isAuthenticated, getAccessTokenSilently } = useAuth0();

  const [showRight, setShowRight] = React.useState<boolean>(false);
  const [showLeft, setShowLeft] = React.useState<boolean>(false);
  
  if (isAuthenticated) {
    getAccessTokenSilently().then(response => {
      localStorage.setItem("token", response);
    })
  }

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
    <ClubmanagerContext.Provider value={{ state, dispatch }} >
    <Router>
      <NavigationBar setShowLeft={setShowLeft} setShowRight={setShowRight}> 
        {isAuthenticated ? <Link to="/profile" className="text-muted small"><Icons.PersonBoundingBox color="#666" size={18} xlinkTitle={user?.nickname} /></Link> : null }
      </NavigationBar>

      <SlideInPane onHide={()=> handleClose("LEFT")} show={showLeft} position="LEFT" title="Dart Games">
        <NavigationItems linkclass="" />
      </SlideInPane>

      <SlideInPane onHide={()=> handleClose("RIGHT")} show={showRight} position="RIGHT" title="Klub">
        <ClubSlideInMenu />
      </SlideInPane>

      <Container fluid className="text-light">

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

          <ProtectedRoute exact path="/calendar">
            <Calendar />
          </ProtectedRoute>

          <ProtectedRoute exact path="/club">
            <Main />
          </ProtectedRoute>

          <ProtectedRoute exact path="/club/create">
            <CreateClub />
          </ProtectedRoute>

        </Switch>
      </Container>
      <Footer />
    </Router>
    </ClubmanagerContext.Provider>
  );
};

export default App;
