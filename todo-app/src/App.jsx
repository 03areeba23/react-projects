import { useState } from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App(){
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    if(!text.trim()) return;
    const newTask = {
      id: Date.now(),
      text,
      completed:false,
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-purple-100 p-6">
      <Header/>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;