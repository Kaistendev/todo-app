 import TaskItem from "./TaskItem";

 import React from 'react'
 
 const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => {
   return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
   )
 }
 
 export default TaskList