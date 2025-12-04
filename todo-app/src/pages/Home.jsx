import React, { useState } from 'react';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import TaskFilters from '../components/TaskFilters';
import EmptyState from '../components/EmptyState';
import { useTasks } from '../hooks/useTasks';

const Home = () => {
  const { tasks, addTask, deleteTask, editTask, toggleTask, clearCompleted } = useTasks();
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>To-Do App</h1>
      <TaskInput onAddTask={addTask} />
      
      {tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />

          <TaskFilters
            filter={filter}
            setFilter={setFilter}
            clearCompleted={clearCompleted}
            tasksCount={tasks.filter(t => !t.completed).length}
          />
        </>
      )}
    </div>
  );
};

export default Home;
