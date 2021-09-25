import React from 'react';
import { BrowserRouter as Router, Link, Route, Switch } from 'react-router-dom';
import * as Icons from 'react-bootstrap-icons';
import './App.css';
import MickeyMouse from './MickeyMouse/components/Mickeymouse';
import About from './About';

const App: React.FC = () => {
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
      </header>
     */}
      <div className="container">

        <Switch>
          
          <Route exact path="/">
            <h1 className="h1">Vælg spil</h1>
            <p>
              <Link to="/mickeymouse" className="btn btn-success btn-lg m-4 p-4">MICKYMOUSE</Link>
              <Link to="/game501" className="btn btn-success btn-lg m-4 p-4">501 SPIL</Link>
            </p>
          </Route>
          
          <Route path="/mickeymouse">
            <MickeyMouse />
          </Route>
          
          <Route path="/game501">
            <div>
              <h1>This is the 501 game</h1>
            </div>
          </Route>

          <Route path="/about">
            <About />
          </Route>
        </Switch>

      </div>
      
    </Router>
  );
}

export default App;
