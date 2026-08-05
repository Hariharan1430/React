import React from "react";
import User from "./User";
import UserClass from "./UserClass";


// class About extends React.Component{

//     constructor(){
//         super();
//         console.log("this is parent constructer")
//     }
  

//     componentDidMount(){
//         console.log("this is mounted on parent")
//     }
//     render(){
//         return(
//             <div>
//             <h1>
//                 About the TEAM crew
//             </h1><br></br>
//             {/* <User name="Muthu" course="function JS" /> */}
//             <UserClass name="Arun" course="class JS" />
//            </div>
//         )
//     }
// }
const About=()=>{
    return(
           <div className="about-conatiner">
            <h1>
                About the TEAM crew
            </h1><br></br>
            <User name="Muthu" course="function JS" />
            <UserClass name="Arun" course="class JS" />
           </div>
    )
}

export default About;