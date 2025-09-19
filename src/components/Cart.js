import { useDispatch, useSelector } from "react-redux"
import FoodList from "./FoodList"
import { clearCart } from "../utils/cartSlice"
import { Link } from "react-router-dom" 

const Cart = () =>{
    const cartItems = useSelector((store)=> store.cart.items)
    const dispatch = useDispatch()
    const handleClearcart = ()=>{
        dispatch(clearCart());
    } 

    return (
       <div className="text-center m-4 p-4 ">
        <h1 className="font-bold text-2xl">
            Cart
        </h1>
       <div className="w-6/12 m-auto ">
         <FoodList items={cartItems}/>
         {cartItems.length === 0 && <h1 className="text-2xl font-bold ">please add something dawg</h1>}
         <p className="font-bold text-xl">
             <Link to="/">Add items</Link>
         </p>
        <button 
        className="bg-black text-white font-semibold py-2 px-4 border border-gray-400 rounded shadow"
        onClick={handleClearcart}
        >
  Clear Cart
</button>
       </div>
       </div>
    )
}
export default Cart