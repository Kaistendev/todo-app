import { useState } from "react";
import "../styles/TaskItem.css";

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.text);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editValue.trim() === "") return;
    onEdit(task.id, editValue.trim());
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleEditSubmit(e);
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setEditValue(task.text); // restaurar texto original
    }
  };

  return (
    <li className="task-item">
      {isEditing ? (
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button type="submit">✔️</button>
          <button type="button" onClick={() => setIsEditing(false)}>❌</button>
        </form>
      ) : (
        <>
          <span
            className={task.completed ? "completed" : ""}
            onClick={() => onToggle(task.id)}
          >
            {task.text}
          </span>
          <div className="actions">
            <button onClick={() => setIsEditing(true)}>✏️</button>
            <button onClick={() => onDelete(task.id)}>🗑️</button>
          </div>
        </>
      )}
    </li>
  );
};

export default TaskItem;
