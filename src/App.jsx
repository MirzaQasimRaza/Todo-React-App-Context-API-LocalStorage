import { useEffect, useState } from 'react'
import { TodoContextProvider } from './context/TodoContext'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import './App.css'

function App() {
  
  const [todos,setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev)=> [{id: Date.now(), ...todo}, ...prev]);
  }

  const deleteTodo = (id) => {
    setTodos((prev)=> prev.filter((prevTodo)=> prevTodo.id !== id));
  }

  useEffect(()=>{
    const todo = JSON.parse(localStorage.getItem("todo"));
    
    if(todo && todo.length > 0){
      setTodos(todo);
    }

  },[])

  useEffect(()=>{
    localStorage.setItem("todo",JSON.stringify(todos));

  },[todos])

  return (
    <>
      <TodoContextProvider value={{addTodo,deleteTodo}}>
        <div className='flex flex-col justify-center items-center border-4 border-white rounded-lg p-4 shadow-lg shadow-white-500/50'>
          <TodoForm/>
          {todos.map((todo)=>(
            <div key={todo.id} className='w-full'>
              <TodoItem todo={todo}/>
            </div>
          ))}
        </div>
      </TodoContextProvider>
    </>
  )
}

export default App
