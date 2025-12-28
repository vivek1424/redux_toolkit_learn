import { createSlice } from "@reduxjs/toolkit"
import { nanoid } from "nanoid"

const initialState={ 
    todos : [{ id: 1, content: "Make list"}]
}

export const todoSlice =createSlice({ 
    name: "todo",
    initialState,
    reducers: { 
        addTodo: (state,action)=>{
            const newTodo={ 
                id: nanoid(),
                content: action.payload
            }
            state.todos.push(newTodo)
        },
        removeTodo: (state, action)=>{
            const idToRemove=action.payload
            const updatedTodo=state.todos.filter((todo)=> todo.id!==idToRemove)
            state.todos=updatedTodo
        },
        updateTodo: (state,action)=>{
            const {id, content}=action.payload
            const todo=state.todos.find(todo=> todo.id===id)
            if(todo){
                todo.content=content
            }
        }
    }
})

export const {addTodo, removeTodo, updateTodo}=todoSlice.actions 

export default todoSlice.reducer