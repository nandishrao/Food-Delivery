import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import {Header} from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact"
import Error from "./components/Error"
import RestaurantMenu from "./components/RestaurantMenu";
import UserContext from "./utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from  "./components/Cart"



const Applayout=()=>{

    const [userName , setuserName ]=useState()

    useEffect(()=>{
        // make an API call 
        const data ={
            name : "Nandish Rao"
        }
        setuserName (data.name)
    }, [])

   return(
    
    <Provider store={appStore}>
  <UserContext.Provider value={{loggedInUser : userName ,setuserName }}>
     <div className="App">
        <Header/>
        <Outlet/>
    </div>
   </UserContext.Provider>
    </Provider>
 
    
    
   ) 
}
const appRouter= createBrowserRouter([
    {
        path:"/",
        element: <Applayout/>,
        children:[
            {
                path :"/",
                element : <Body/>
            },
             {
        path : "/about",
        element: <About/>,
                },
    {
        path: "/contact",
        element:<Contact/>
    },
    {
        path: "/cart",
        element:<Cart/>
    },
    {
        path:"/restaurants/:resid",
        element:<RestaurantMenu />
    }
        ],
        errorElement:<Error/>
    },
   
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter}/>)
//Namaste REACT🚀




/// hello i am nandish


///after auth of git