import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { AssetContext } from '../context/AssetContext';

const AssetList = () => {
  const { searchQuery, setSearchQuery, statusFilter, setStatusFilter, sortBy, setSortBy, currentPage, setCurrentPage } = useContext(AssetContext);
  const [assets, setAssets] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchAssets();
  }, [searchQuery, statusFilter, sortBy, currentPage]);

  const fetchAssets = async () => {
    try {
      const params = new URLSearchParams({
        page: currentPage,
        search: searchQuery,
        status: statusFilter,
        ordering: sortBy,
      });
      const response = await axios.get(`http://127.0.0.1:8000/api/assets/?${params.toString()}`);
      setAssets(response.data.results);
      setTotalPages(Math.ceil(response.data.count / 10));  // Assuming page_size=10
    } catch (error) {
      alert('Error fetching assets: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/assets/${id}/`);
        fetchAssets();
      } catch (error) {
        alert('Error deleting asset: ' + error.message);
      }
    }
  };

  const handleEdit = (asset) => {
    setEditingAsset(asset);
  };

  return (
    <>
      <div>
        <input type="text" placeholder="Search by name/serial" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="retired">Retired</option>
          <option value="maintenance">In Maintenance</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="purchase_date">Sort by Purchase Date</option>
          <option value="-name">Sort by Name (Desc)</option>
          <option value="-purchase_date">Sort by Purchase Date (Desc)</option>
        </select>
      </div>
      <ul>
        {assets.map((asset) => (
          <li key={asset.id}>
            <div>
              <strong>{asset.name}</strong> - {asset.serial_number} ({asset.status})
              <p>{asset.description}</p>
              <small>Purchased: {format(new Date(asset.purchase_date), 'PPP')}</small>
            </div>
            <div>
              <button onClick={() => handleEdit(asset)}>Edit</button>
              <button onClick={() => handleDelete(asset.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <div>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
        <span>Page {currentPage} of {totalPages}</span>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
      </div>
    </>
  );
};

export default AssetList;