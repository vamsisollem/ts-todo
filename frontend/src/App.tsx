import { useState, useEffect} from 'react'
import {Trash2, Check, LogOut} from 'lucide-react'
import Login from './Login'

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('http://localhost:3000/tasks', {
        credentials: 'include'
      });
      if (response.ok) {
        setIsAuthenticated(true);
        fetchTodos();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    }
  };
  const fetchTodos = ()=>{
    fetch('http://localhost:3000/tasks', {
      credentials: 'include'
    })
    .then(res => res.json())
    .then(data => setTodos(data));
  }
  const handlerAdd = async ()=>{
    try {
      const response = await fetch('http://localhost:3000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ text: task }),
      });
      
      if (response.ok) {
        setTask('');
        fetchTodos();
      } else {
        console.error('Failed to add task');
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  }
  const handlerDelete = async (id: string)=>{
    try {
      const response = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });
      if (response.ok) {
        fetchTodos();
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  }
  const handlerComplete = async (id: string)=>{
    try {
      const response = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ completed: !(todos.find((todo: any) => todo._id === id) as any)?.completed }),
      });
      if (response.ok) {
        fetchTodos();
      }
    } catch (error) {
      console.error('Error completing task:', error);
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:3000/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className='flex flex-col items-center mt-10 h-screen'>
      <div className='flex items-center justify-between w-full max-w-2xl mb-6'>
        <h1 className='text-2xl font-bold'>TODO LIST</h1>
        <button
          onClick={handleLogout}
          className='flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors'
        >
          <LogOut className='w-4 h-4' />
          Logout
        </button>
      </div>
      <div className='flex items-center justify-center gap-2'>
          <input type="text" placeholder="Add a new todo" className='border-2 border-gray-300 rounded-md p-2 w-96' value={task} onChange={(e) => setTask(e.target.value)} />
          <button 
            className={`p-2 rounded-md w-24 ${task.trim() ? 'bg-blue-500 text-white hover:bg-blue-600' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
            onClick={handlerAdd}
            disabled={!task.trim()}
          >
            Add
          </button>
      </div>
      <ul>
        {todos.map((todo: any) => (
          <div key={todo._id} className='flex items-center justify-between gap-2 w-96 rounded-md p-2 w-96 mt-2'>
             <div className={`border-2 border-gray-300 rounded-full w-6 h-6 flex items-center justify-center cursor-pointer ${todo.completed ? 'bg-green-500 border-green-500' : 'p-3'}`} onClick={() => handlerComplete(todo._id)}>
               {todo.completed && <Check className="text-white" />}
             </div>
            {todo.completed ? <li className='w-96 line-through'>{todo.text}</li> : <li className='w-96'>{todo.text}</li>}
            <button className='bg-red-500 text-white p-2 rounded-md hover:bg-red-600 cursor-pointer' onClick={() => handlerDelete(todo._id)}><Trash2 /></button>
          </div>
        ))}
      </ul>
    </div>
  )
}

export default App
