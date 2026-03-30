import React, { useState } from 'react';
import Taskinput from './components/Taskinput';
import Taskitem from './components/Taskitems';
import Tasklist from './components/Tasklist';


function App() {
 const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState("");

  const addTask = () => {
    if (inputText.trim() !== "") {
      const newTask = { id: Date.now(), text: inputText, completed: false };
      setTasks([...tasks, newTask]);
      setInputText(""); 
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div>
      <TaskInput 
        inputText={inputText} 
        setInputText={setInputText} 
        addTask={addTask} 
      />      
      <TaskList 
        tasks={tasks} 
        deleteTask={deleteTask} 
        toggleComplete={toggleComplete} 
      />
    </div>
  );
}

export default App;