import React, { useState } from 'react'
import { useTodo } from '../context/TodoContext';

function TodoForm() {

    let root = document.getElementById("root");

    const [todo, setTodo] = useState("");

    const { addTodo } = useTodo();

    const add = (e) => {
        e.preventDefault();

        if (todo === "") {

            alert("Please Enter the Task Before Clicking on Add Todo Button!");

            return;
        }

        addTodo({ todo: todo, completed: false });
        setTodo("");
    }

    return (
        <>
            <form>
                <div className='flex flex-col'>
                    <div>
                        <h1 className='text-white font-bold'>Manage Your Todos</h1>
                    </div>
                    <div className=' flex w-full mb-5 mt-5 gap-5'>
                        <input
                            type="text"
                            className='text-black py-3 px-2 w-full bg-white rounded-lg'
                            value={todo}
                            required
                            onChange={(e) => setTodo(e.target.value)}
                        />
                        <button
                            onClick={add}
                            className='bg-blue-500 w-full text-white rounded-lg gap-2'>
                            Add Todo
                        </button>
                    </div>
                </div>
            </form>
        </>
    )
}

export default TodoForm