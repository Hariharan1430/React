import { useState } from "react";

const User = ({name,course}) => {

  const [count,setcount]=useState(0);
  return (
    <div className="user-card">
      <h1>value:{count}</h1>
      <button onClick={()=>setcount(count+1)}>Increase</button>

      <h2>{name}</h2><br></br>
      <h2>{course}</h2>

     
    </div>
  );
};

export default User;
