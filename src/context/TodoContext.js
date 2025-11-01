import React, { createContext, useContext } from "react";

export const TodoContext = createContext({
    todo: [
        {
            id: 1,
            todo: "Todo Message",
            completed: false,
        }
    ],
    addTodo: (todo)=>{},
    deleteTodo: (id)=>{},
})

export const TodoContextProvider = TodoContext.Provider;

// Custom Hook

export const useTodo = () =>{
    return useContext(TodoContext);
}