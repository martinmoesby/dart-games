import React from 'react';
import { Route, RouteProps, useHistory  } from "react-router-dom";
import { Auth0Provider , withAuthenticationRequired } from "@auth0/auth0-react";
import { Spinner } from 'react-bootstrap';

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


export const ProtectedRoute:React.FC<RouteProps> = ({ component, ...args }) => (
  <Route
    component={withAuthenticationRequired(component!, {
      onRedirecting: () => <Spinner variant="primary" size="sm" animation="border" />,
    })}
    {...args}
  />
);