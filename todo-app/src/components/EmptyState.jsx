import React from 'react';
import '../styles/EmptyState.css';

const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="empty-icon">📝</div>
      <h3>No hay tareas pendientes</h3>
      <p>¡Agrega una nueva tarea para comenzar tu día!</p>
    </div>
  );
};

export default EmptyState;
