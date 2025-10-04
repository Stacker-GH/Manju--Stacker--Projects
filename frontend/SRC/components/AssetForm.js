import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AssetContext } from '../context/AssetContext';

const AssetForm = () => {
  const { editingAsset, setEditingAsset } = useContext(AssetContext);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    serial_number: '',
    purchase_date: '',
    status: 'active'
  });

  useEffect(() => {
    if (editingAsset) {
      setFormData(editingAsset);
    }
  }, [editingAsset]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAsset) {
        await axios.put(`http://127.0.0.1:8000/api/assets/${editingAsset.id}/`, formData);
        setEditingAsset(null);
      } else {
        await axios.post('http://127.0.0.1:8000/api/assets/', formData);
      }
      setFormData({ name: '', description: '', serial_number: '', purchase_date: '', status: 'active' });
      // No reload; AssetList will refetch via prop or context
    } catch (error) {
      alert('Error saving asset: ' + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* ... (same inputs as before) */}
      <button type="submit">{editingAsset ? 'Update' : 'Add'} Asset</button>
      {editingAsset && <button type="button" onClick={() => setEditingAsset(null)}>Cancel</button>}
    </form>
  );
};

export default AssetForm;