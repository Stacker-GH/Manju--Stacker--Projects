import React, { createContext, useState } from 'react';

export const AssetContext = createContext();

export const AssetProvider = ({ children }) => {
  const [editingAsset, setEditingAsset] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <AssetContext.Provider value={{
      editingAsset, setEditingAsset,
      searchQuery, setSearchQuery,
      statusFilter, setStatusFilter,
      sortBy, setSortBy,
      currentPage, setCurrentPage
    }}>
      {children}
    </AssetContext.Provider>
  );
};