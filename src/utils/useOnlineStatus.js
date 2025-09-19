import { useEffect, useState} from "react"

const useonlineStatus = () =>{
    const [onlineStatus , setonlineStatus]=useState(true)
    useEffect(()=>{
// addEventListener version
window.addEventListener("online", () => {
  setonlineStatus(true)
});

// ononline version
window.addEventListener("offline", () => {
  setonlineStatus(false)
});

    },[])

    return onlineStatus
}

export default useonlineStatus