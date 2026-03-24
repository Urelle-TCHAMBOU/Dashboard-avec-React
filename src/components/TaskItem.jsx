// TaskItem.jsx
import React, { useState } from 'react';
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <span className="task-text">{task.text}</span>
        <small className="task-date">
          {new Date(task.createdAt).toLocaleDateString('fr-FR')}
        </small>
      </div>
      <button 
        onClick={() => onDelete(task.id)}
        className="delete-btn"
        title="Supprimer"
      >
        🗑️
      </button>
    </li>
  );
}

export default TaskItem;
