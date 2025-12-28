import { useDispatch, useSelector } from "react-redux"
import { removeTodo, updateTodo } from "../features/todo/todoSlice"
import { useState } from "react"


const Todos = () => {
    const [editingId, setEditingId]=useState(null)
    const [input, setInput]=useState('')
    const todos = useSelector((state) => state.todo.todos)
    const dispatch = useDispatch()

    const handleUpdate=(e, id)=>{
        e.preventDefault()
        dispatch(updateTodo({
            id: id, 
            content: input
        }))
        setEditingId(null)
    }
    return (
        <>
            <h2>Todo List</h2>
            <div>
                {
                    todos.map((todo) => {
                        return <li key={todo.id}>{todo.content}

                            {
                                editingId===todo.id?
                                ( <form  onSubmit={(e)=>handleUpdate(e,todo.id)}>
                                    <input type="text" 
                                    value={input}
                                    onChange={(e)=>setInput(e.target.value)}
                                    />
                                    <button>Save</button>
                                </form> )
                                
                                :
                                    (<span>
                                        <button
                                            onClick={() => dispatch(removeTodo(todo.id))}
                                        >Delete</button>
                                        <button
                                        onClick={()=>{setEditingId(todo.id) , setInput(todo.content)}}
                                        >Update</button>
                                    </span>)
                            }
                        </li>
                    })
                }
            </div>
        </>
    )
}


export default Todos