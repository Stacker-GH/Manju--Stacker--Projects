import React, { useState } from 'react';
import axios from 'axios';

const AssetForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    serial_number: '',
    purchase_date: '',
    status: 'active'
  });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://127.0.0.1:8000/api/assets/${editingId}/`, formData);
        setEditingId(null);
      } else {
        await axios.post('http://127.0.0.1:8000/api/assets/', formData);
      }
      setFormData({ name: '', description: '', serial_number: '', purchase_date: '', status: 'active' });
      window.location.reload();  // Simple refresh; use state management for production
    } catch (error) {
      console.error('Error saving asset:', error);
    }
  };

  const handleEdit = (asset) => {
    setFormData(asset);
    setEditingId(asset.id);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Asset Name" value={formData.name} onChange={handleChange} required />
      <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
      <input type="text" name="serial_number" placeholder="Serial Number" value={formData.serial_number} onChange={handleChange} required />
      <input type="date" name="purchase_date" value={formData.purchase_date} onChange={handleChange} required />
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="active">Active</option>
        <option value="retired">Retired</option>
        <option value="maintenance">In Maintenance</option>
      </select>
      <button type="submit">{editingId ? 'Update' : 'Add'} Asset</button>
      {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', description: '', serial_number: '', purchase_date: '', status: 'active' }); }}>Cancel</button>}
    </form>
  );
};

export default AssetForm;