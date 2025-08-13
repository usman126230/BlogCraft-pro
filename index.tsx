import * as React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import * as ReactRouterDOM from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PostProvider } from './context/PostContext';
import { SettingsProvider } from './context/SettingsContext';
import { startMockServer } from './mockServer';

// Start the mock server to intercept API calls
startMockServer();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ReactRouterDOM.HashRouter>
      <AuthProvider>
        <SettingsProvider>
          <PostProvider>
            <App />
          </PostProvider>
        </SettingsProvider>
      </AuthProvider>
    </ReactRouterDOM.HashRouter>
  </React.StrictMode>
);