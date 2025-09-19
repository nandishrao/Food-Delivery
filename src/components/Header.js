import { useState , useContext, use } from "react";
import { LOGO_URL } from "../utils/constants"; 
import { Link } from "react-router-dom";
import useonlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";


export const Header=()=>{  
  const[btnName, SetBtnName]=useState("login")
  const onlineStatus = useonlineStatus()
  const { setuserInfo, loggedInUser} =useContext(UserContext);
  const cartItems = useSelector((store)=>store.cart.items)
  console.log(cartItems)
  

  return(
    <div className="flex justify-between bg-green-100 shadow-lg sm:bg-green-200">
    <div className="w-30">
        <img className=" rounded-2xl"src={LOGO_URL}/>
    </div>
    <div className=" flex items-center">
        <ul className="flex p-4 m-4" >
          <li className="px-4 text-xl font-bold">
            online status : {onlineStatus ? "🟢" : "🔴" }
          </li>
          <li className="px-4 text-xl font-bold">
         <Link to="/">Home</Link>
          </li>
         <li className="text-xl font-bold px-4">
         <Link to="/contact">Contact us</Link>
          </li>
          <li className="px-4 text-xl font-bold">
            <Link to="/about">About us</Link>
          </li>
          <li className="px-4 text-xl font-bold">
            <Link to="/cart">cart {cartItems.length}</Link>
          </li>
          <li className="px-4 text-xl font-bold">Sign In</li>
          <button className="bg-black text-white px-4 py-2 text-2l font-bold rounded-lg" onClick={()=>
            {
              btnName==="login" ? SetBtnName("logout") : SetBtnName("login")
            }}>{btnName}</button>
            <li className="font-bold ml-5 text-xl">{loggedInUser}</li>
        </ul>
    </div>
  </div>
  ) 
}

export default Header;