import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App(){
  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved):[];
  });

  useEffect(()=> {
    localStorage.setItem('tasks',JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if(!text.trim()) return;
    const newTask = {
      id: Date.now(),
      text,
      completed:false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask =(id)=>{
    setTasks(tasks.map((task)=> task.id===id? {...task, completed: !task.completed} : task));
  };

  const deleteTask = (id)=>{
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-purple-100 p-6">
      <Header/>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;