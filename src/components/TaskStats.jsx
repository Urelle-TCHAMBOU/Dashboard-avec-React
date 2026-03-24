// TaskStats.jsx
import React, { useState } from 'react';
function TaskStats({ stats, filter, onFilterChange }) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-number">{stats.total}</span>
        <span>Total</span>
      </div>
      <div className="stat-card">
        <span className="stat-number pending">{stats.pending}</span>
        <span>À faire</span>
      </div>
      <div className="stat-card">
        <span className="stat-number completed">{stats.completed}</span>
        <span>Terminées</span>
      </div>
      
      {/* Filtrage */}
      <select 
        value={filter} 
        onChange={(e) => onFilterChange(e.target.value)}
        className="filter-select"
      >
        <option value="all">Toutes</option>
        <option value="pending">À faire</option>
        <option value="completed">Terminées</option>
      </select>
    </div>
  );
}

export default TaskStats;
