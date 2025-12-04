import React from 'react';
import '../styles/TaskFilters.css';

const TaskFilters = ({ filter, setFilter, clearCompleted, tasksCount }) => {
  return (
    <div className="task-filters">
      <span className="items-left">{tasksCount} items left</span>
      <div className="filters-group">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Todos
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Activos
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completados
        </button>
      </div>
      
      <button className="clear-btn" onClick={clearCompleted}>
        Limpiar completados
      </button>
    </div>
  );
};

export default TaskFilters;
