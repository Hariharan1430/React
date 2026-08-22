import { useEffect, useState } from "react";
import { RES_API } from "./constants";

const useFetchResCard=(resid)=>{
  const[rescard,setrescard]=useState(null)

   useEffect(()=>{
      fetchData() 
   },[])

   const fetchData=async ()=>{
    const data=await fetch(RES_API+resid);
    const json=await data.json()
    setrescard(json.data)



   }

    return rescard;

}

export default useFetchResCard;