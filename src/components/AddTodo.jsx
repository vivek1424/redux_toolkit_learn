import { nanoid } from "nanoid"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo } from "../features/todo/todoSlice"

const AddTodo=()=>{
    const [input, setInput]=useState('')
    const dispatch=useDispatch()
    const handleSubmit=(e)=>{
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }

    return( 
        <>
        <form action="" onSubmit={handleSubmit}>
            <input type="text"
            value={input} 
            onChange={(e)=>setInput(e.target.value)}
            />
            <button>Add</button>
        </form>
        </>
    )
}


export default AddTodo
