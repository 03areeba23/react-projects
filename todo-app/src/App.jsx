import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App(){
  return (
    <div className="flex flex-col items-center min-h-screen bg-purple-100 p-6">
      <Header/>
      <TaskInput/>
      <TaskList/>
    </div>
  );
}

export default App;