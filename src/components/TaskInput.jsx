// TaskInput.jsx
import React, { useState } from 'react';

function TaskInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-input-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ex: Coder React dashboard..."
        className="task-input"
        maxLength={100}
      />
      <button type="submit" className="add-btn">
        ➕ Ajouter
      </button>
    </form>
  );
}

export default TaskInput;
