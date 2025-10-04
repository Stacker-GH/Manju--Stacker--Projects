import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AssetProvider } from './context/AssetContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AssetProvider>
      <App />
    </AssetProvider>
  </React.StrictMode>
);