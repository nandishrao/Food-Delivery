import { useEffect,useState } from "react"
import {  MENU_API } from "./constants";

const useRestuarantMenu = (resid)=>{
    const [restinfo, setrestinfo  ]=useState(null) 
    useEffect(()=>{
        fetchdata();
    },[])

    const fetchdata = async()=>{
        const data = await fetch(MENU_API + resid ) 
        const json= await data.json()
        console.log(json.data)
        setrestinfo(json.data)
    }

    return restinfo;
}
export default useRestuarantMenu;