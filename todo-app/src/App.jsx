import { TaskProvider } from '../src/context/TaskContext'
import Home from './pages/Home'
import './App.css'

function App() {
  return (
    <TaskProvider>
      <Home />
    </TaskProvider>
  )
}

export default App
