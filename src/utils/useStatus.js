import { useEffect, useState } from "react";

const useStatus=()=>{
    const[value,setvalue]=useState(true)

    useEffect(()=>{
      window.addEventListener("offline",()=>{
        setvalue(false)
      })
      window.addEventListener("online",()=>{
        setvalue (true)
      })
    },[])
    
    return value;
}

export default useStatus;