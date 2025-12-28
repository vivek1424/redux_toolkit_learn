import { createSlice } from "@reduxjs/toolkit"
import { nanoid } from "nanoid"


const initialState={
    cartItems: [{id:1, productName:"Pampers", price:250, quantity:1} ]
}

const cartSlice=createSlice({
    name:"cartHandling",
    initialState, 
    reducers: { 
        addItem: (state,action)=>{
            const item={ 
                id: nanoid(),
                productName: action.payload.productName,
                price: action.payload.price , 
                quantity: action.payload.quantity
            }
            state.cartItems.push(item)
        },

        deleteItem:( state, action)=>{
            const id=action.payload.id 
            const updatedCart=state.cartItems.filter((item)=> item.id!==id)
            state.cartItems=updatedCart
        }

    }
})


export const {addItem, deleteItem}=cartSlice.actions

export default cartSlice.reducer 