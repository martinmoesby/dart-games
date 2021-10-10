import React from 'react';
import ReactDOM from 'react-dom';
import 'bootstrap/dist/css/bootstrap.css';
import './index.css';
import {Auth0Provider} from '@auth0/auth0-react';
import App from './App';
import history from "./common/history";

const domain = "dart-games.eu.auth0.com"; //process.env.REACT_APP_AUTH0_DOMAIN;
const clientId = "N4HYum920YQJKqrD2D2GaJcWfIYzcAu3"; //process.env.REACT_APP_AUTH0_CLIENT_ID;

const onRedirectCallBack = (appState:any) => {
    history.push(appState?.returnTo || window.location.pathname);
};



ReactDOM.render(
  <React.StrictMode>
    <Auth0Provider
            domain={domain!}
            clientId={clientId!}
            redirectUri={window.location.origin}
            onRedirectCallback={onRedirectCallBack}
    >
      <App />
    </Auth0Provider>
  </React.StrictMode>,
  document.getElementById('root')
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

