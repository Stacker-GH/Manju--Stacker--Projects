import React, { useState, useEffect } from 'react';
import AssetList from './components/AssetList';
import AssetForm from './components/AssetForm';
import AuthForm from './components/AuthForm';
import './App.css';
import axios from 'axios';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setIsAuthenticated(false);
  };

  return (
    <div className="App">
      <h1>Asset Management App</h1>
      {isAuthenticated ? (
        <>
          <button onClick={handleLogout}>Logout</button>
          <AssetForm />
          <AssetList />
        </>
      ) : (
        <AuthForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;