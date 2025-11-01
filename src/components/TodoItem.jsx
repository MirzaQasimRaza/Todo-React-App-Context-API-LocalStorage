import React, { useEffect, useState } from 'react'
import { useTodo } from '../context/TodoContext';

function TodoItem({todo}) {

    const [todoMsg,setTodoMsg] = useState(todo.todo);
    const {deleteTodo} = useTodo();

    

    return (
        <>
            <div className='flex flex-col w-full'>
                <div className='flex justify-center items-center mb-2'>
                    <input
                        type="text"
                        value={todoMsg}
                        className='bg-gray-900 text-white w-full py-2 px-5 text-wrap'
                        onChange={(e)=> setTodoMsg(e.target.value)}
                        readOnly
                    />
                    <button
                        className='text-white bg-red-400 font-bold px-5 py-2'
                        onClick={()=> deleteTodo(todo.id)}
                    >
                        X
                    </button>
                </div>
            </div>
        </>
    )
}

export default TodoItem