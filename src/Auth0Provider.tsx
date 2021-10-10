import React from 'react';
import { useHistory } from 'react-router-dom';
import { Auth0Provider } from '@auth0/auth0-react';


const AuthProvider:React.FC = ({children}) => {

    const history = useHistory();
    const domain = "dart-games.eu.auth0.com"; //process.env.REACT_APP_AUTH0_DOMAIN;
    const clientId = "N4HYum920YQJKqrD2D2GaJcWfIYzcAu3"; //process.env.REACT_APP_AUTH0_CLIENT_ID;

    const onRedirectCallBack = (appState:any) => {
        history.push(appState?.returnTo || window.location.pathname);
    };

    return (
      <Auth0Provider
        domain={domain!}
        clientId={clientId!}
        redirectUri={window.location.origin}
        onRedirectCallback={onRedirectCallBack}
      >
        {children}
      </Auth0Provider>
    );
}

export default AuthProvider;