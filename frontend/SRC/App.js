import React from 'react';
import AssetList from './components/AssetList';
import AssetForm from './components/AssetForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Asset Management App</h1>
      <AssetForm />
      <AssetList />
    </div>
  );
}

export default App;