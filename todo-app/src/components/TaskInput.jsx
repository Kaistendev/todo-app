import React, { useState } from 'react'
import '../styles/TaskInput.css'

const TaskInput = ({ onAddTask }) => {
  const [value, setValue] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim() === "") return

    onAddTask(value.trim())
    setValue("")
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  )
}

export default TaskInput
