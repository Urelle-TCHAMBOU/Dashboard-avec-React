// TaskDashboard.jsx - État central + tous les concepts
import React, { useState, useEffect } from 'react';
import TaskStats from './TaskStats';
import TaskInput from './TaskInput';
import TaskList from './TaskList';

function TaskDashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  // useEffect : Persistance localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Actions (Props drilling)
  const addTask = (text) => {
    setTasks([...tasks, {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Filtrage (Conditional rendering)
  const filteredTasks = tasks
    .filter(task => {
      if (filter === 'completed') return task.completed;
      if (filter === 'pending') return !task.completed;
      return true;
    })
    .filter(task => 
      task.text.toLowerCase().includes(search.toLowerCase())
    );

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  return (
    <div className="dashboard">
      <h1>🚀 Mini Dashboard Tâches</h1>
      
      {/* Composant réutilisable Stats */}
      <TaskStats stats={stats} filter={filter} onFilterChange={setFilter} />
      
      {/* Composant réutilisable Input */}
      <TaskInput onAdd={addTask} />
      
      {/* Composant réutilisable Liste + Search */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>
      
      {/* Conditional rendering + Lists + Keys */}
      {filteredTasks.length === 0 ? (
        <p className="empty-state">
          {search ? 'Aucune tâche trouvée' : 'Aucune tâche. Ajoutez-en une !'}
        </p>
      ) : (
        <TaskList 
          tasks={filteredTasks} 
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      )}
    </div>
  );
}

export default TaskDashboard;
