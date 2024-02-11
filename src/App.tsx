import React from "react";
import { BrowserRouter as Router, Link, Route, Switch } from "react-router-dom";
import "./App.css";
import MickeyMouse from "./MickeyMouse/components/Mickeymouse";
import Five0One from "./501/components/Five0One";
import About from "./About";
import { Container, Nav, Offcanvas } from "react-bootstrap";
import * as Icons from "react-bootstrap-icons";
import DartGames from "./common/DartGames";
import Bermuda from "./bermuda/components/Bermuda";
const App: React.FC = () => {
  const [show, setShow] = React.useState<boolean>(false);

  const handleClose = () => {
    setShow(false);
  };

  return (
    <Router>
      <header>
        <nav className="navbar navbar-dark bg-dark">
          <button
            className="btn btn-default btn-sm"
            onClick={() => setShow(true)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <Link to="/" className="btn btn-default btn-sm">
            <Icons.House size={24} color="#FFF" />{" "}
          </Link>
        </nav>
      </header>
      <Container fluid>
        <Offcanvas
          show={show}
          onHide={handleClose}
          backdropClassName="bg-black"
        >
          {/* <Offcanvas.Header closeButton className="bg-dark text-light" color="#fff" >
            <Offcanvas.Title>
              <h1>Available Games</h1>
            </Offcanvas.Title>
          </Offcanvas.Header> */}
          <Offcanvas.Body className="bg-dark text-light">
            <h2>Available games</h2>
            <Nav defaultActiveKey="/" className="flex-column">
              <Nav.Link href="/mickeymouse" eventKey="link-1">
                <h4 className="text-start p-3 text-secondary">
                  Mickey Mouse
                </h4>
              </Nav.Link>
              <Nav.Link href="/game501" eventKey="link-2">
                <h4 className="text-start p-3 text-secondary">
                  501
                </h4>
              </Nav.Link>
              <Nav.Link href="/bermuda" eventKey="link-2">
                <h4 className="text-start p-3 text-secondary">
                  Skovhugger
                </h4>
              </Nav.Link>
              {/* <Nav.Link eventKey="disabled" disabled>
                Disabled
              </Nav.Link> */}
            </Nav>
          </Offcanvas.Body>
        </Offcanvas>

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

          <Route path="/bermuda">
            <Bermuda />
          </Route>

          <Route path="/about">
            <About />
          </Route>
        </Switch>
      <footer className="fixed-bottom mt-auto py-0 bg-dark text-secondary small">
        <div className="container fluid d-flex justify-content-around w-100">

          <div className="col-6 text-start">©Martin Moesby</div>
          <div className="col-6 text-end">
            <Link to="/" className="btn btn-link btn-sm text-white small">Rules</Link>
            <Link to="/privacy" className="btn btn-link btn-sm text-white small">Privacy</Link>
            <Link to="/contact" className="btn btn-link btn-sm text-white small">Contact</Link>
            <Link to="/about" className="btn btn-link btn-sm text-white small">About</Link>
          </div>
              
        </div>
      </footer>
      </Container>
    </Router>
  );
};

export default App;
