import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.css';
import './index.css';
import App from './App';
// import { MsalProvider } from '@azure/msal-react';
// import { PublicClientApplication } from '@azure/msal-browser';
// import { msalConfig } from './auth/config';

// const msalInstance = new PublicClientApplication(msalConfig);

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  // <MsalProvider instance={msalInstance}>
  // </MsalProvider>
    <React.StrictMode>
      <App />
    </React.StrictMode>
);

