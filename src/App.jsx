import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todos from './components/Todos'
import AddTodo from './components/AddTodo'
import { useSelector } from 'react-redux'
import Cart from './components/Cart'

function App() {
  
  const todos=useSelector((state)=>state.todo.todos)
  console.log("todo list:", todos);
  
  return (
    <>
      <h2>Implementing the redux code</h2>
      {todos.length>0 && <Todos/>}
      <AddTodo/>
      <Cart/>
    </>
  )
}

export default App
