// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Create root and render the App component inside the HTML element with id 'root'
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
