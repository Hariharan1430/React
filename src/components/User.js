import { useState } from "react";

const User = (ppt) => {

  const [count,setcount]=useState(0);
  return (
    <div className="user-card">
      <h1>value:{count}</h1>
      <button onClick={()=>setcount(count+1)}>Increase</button>

      <h2>{ppt.name}</h2><br></br>
      <h2>{ppt.course}</h2>

     
    </div>
  );
};

export default User;
