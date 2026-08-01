import { useRouteError } from "react-router-dom"

const Error=()=>{

    const err=useRouteError();
    console.log(err)
    return(
        <div>
            <h2>OOps sorry...</h2><br></br>
            <h3>{err.status}</h3>

        </div>
    )
}

export default Error;