import { useSelector } from "react-redux"

const Cart=()=>{
    const cart=useSelector((state)=>state.cart.cartItems)
    return(
        
        <>
        <h2>Cart Items</h2>
        { 
            cart.map((item)=>{
                return <li key={item.id}>{item.productName}</li>
            })
        }
        </>
    )
}

export default Cart

    
