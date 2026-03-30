import { useState } from 'react'
import './App.css'
import TaskInput from './components/Taskinput'
import TaskList from './components/Tasklist'

function App() {
  const [tasks, setTasks] = useState([])
  const [inputText, setInputText] = useState('')

  const addTask = () => {
    const trimmedText = inputText.trim()

    if (!trimmedText) {
      return
    }

    const newTask = {
      id: Date.now(),
      text: trimmedText,
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
    setInputText('')
  }

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  const editTask = (id, updatedText) => {
    const trimmedText = updatedText.trim()

    if (!trimmedText) {
      return
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, text: trimmedText } : task,
      ),
    )
  }

  return (
    <main>
      <TaskInput
        inputText={inputText}
        setInputText={setInputText}
        addTask={addTask}
      />
      <TaskList tasks={tasks} deleteTask={deleteTask} editTask={editTask} />
    </main>
  )
}

export default App
