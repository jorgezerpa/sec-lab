/**
 * React Application Entry Point
 * 
 * This file initializes the React application and renders the root App component.
 * React.StrictMode enables additional checks and warnings in development mode.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Get the root DOM element and create a React root
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// Render the App component wrapped in StrictMode
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);