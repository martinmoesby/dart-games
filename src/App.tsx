import React from "react";
import { BrowserRouter as Router, Link, Route, Switch } from "react-router-dom";
import "./App.css";
import MickeyMouse from "./MickeyMouse/components/Mickeymouse";
import Five0One from "./501/components/Five0One";
import About from "./About";
import { Container, Nav, Offcanvas } from "react-bootstrap";
import * as Icons from 'react-bootstrap-icons';
import DartGames from "./common/DartGames";
const App: React.FC = () => {
  const [show, setShow] = React.useState<boolean>(false);

  const handleClose = () => {
    setShow(false);
  };

  return (
    <Router>
      {/* <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <h1><Link to="/" className="navbar-brand px-3"><Icons.Bullseye size="24" color="yellow" className="m-3"/>Dart games</Link></h1>

          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mr-auto">
              <li className="nav-item active">
                <Link className="nav-link" to="/">Spil</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">Om...</Link>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                  Dropdown
                </a>
                <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <a className="dropdown-item" href="#">Action</a>
                  <a className="dropdown-item" href="#">Another action</a>
                  <div className="dropdown-divider"></div>
                  <a className="dropdown-item" href="#">Something else here</a>
                </div>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" href="#">Disabled</a>
              </li>  
            </ul>
          </div>
        </nav>
      </header> */}
      <header>
        <nav className="navbar navbar-dark bg-dark">
            <button className="btn btn-default btn-sm" onClick={() => setShow(true)}><span className="navbar-toggler-icon"></span></button>
            <Link to="/" className="btn btn-default btn-sm"><Icons.House size={24} color="#FFF" /> </Link>            
          {/* 
          <Icons.Layers size={16} color="yellow"  /> */}
        </nav>
      </header>
        <Container fluid>
        <Offcanvas show={show} onHide={handleClose} backdropClassName="bg-black">
          {/* <Offcanvas.Header closeButton className="bg-dark text-light" color="#fff" >
            <Offcanvas.Title>
              <h1>Available Games</h1>
            </Offcanvas.Title>
          </Offcanvas.Header> */}
          <Offcanvas.Body className="bg-dark text-light">
            <Nav defaultActiveKey="/" className="flex-column">
              <Nav.Link href="/mickeymouse" eventKey="link-1">
                <h3 className="border rounded  text-center p-3 text-success">Mickey Mouse</h3>
              </Nav.Link>
              <Nav.Link href="/game501" eventKey="link-2">
                <h3 className="border rounded  text-center p-3 text-success">501</h3>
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

          <Route path="/about">
            <About />
          </Route>
        </Switch>
        </Container>
    </Router>
  );
};

export default App;
