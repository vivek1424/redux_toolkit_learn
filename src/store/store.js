import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todo/todoSlice";
import cartReducer  from "../features/cart/cartSlice"

const initialState={ 
    todos: [],
    cartItems:[]
}
const store=configureStore({
    reducer: {
        todo: todoReducer, 
        cart: cartReducer
    }
})

export default store

