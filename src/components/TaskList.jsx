// TaskList.jsx
import React, { useState } from 'react';
import TaskItem from './TaskItem';
function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task.id}  // 🎯 Key obligatoire !
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
