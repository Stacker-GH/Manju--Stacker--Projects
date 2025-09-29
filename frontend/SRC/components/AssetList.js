import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AssetList = () => {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/assets/');
      setAssets(response.data);
    } catch (error) {
      console.error('Error fetching assets:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/assets/${id}/`);
        fetchAssets();
      } catch (error) {
        console.error('Error deleting asset:', error);
      }
    }
  };

  const handleEdit = (asset) => {
    // Trigger edit in form; for simplicity, pass to parent or use global state
    window.location.href = '#';  // Scroll to form; enhance with refs in production
  };

  return (
    <ul>
      {assets.map((asset) => (
        <li key={asset.id}>
          <div>
            <strong>{asset.name}</strong> - {asset.serial_number} ({asset.status})
            <p>{asset.description}</p>
            <small>Purchased: {asset.purchase_date}</small>
          </div>
          <div>
            <button onClick={() => handleEdit(asset)}>Edit</button>
            <button onClick={() => handleDelete(asset.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default AssetList;