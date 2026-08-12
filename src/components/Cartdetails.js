import { useSelector } from "react-redux";
import ItemsCard from "./ItemsCard";
import { useDispatch } from "react-redux";
import { clearcarditems } from "../utils/cartslice";

const Cartdetails = () => {
    const dispatch=useDispatch();

    const readata=useSelector((store)=>store.cart.items)

    const clearcard=()=>{
        dispatch(clearcarditems())
    }
    
  return (
    <div >
      <h1 style={{textAlign:"center",color:"red"}}>Cart Details</h1>
      <button onClick={clearcard}>Clear card</button>
      <div className="carddetails">
      <ItemsCard items={readata}/>
      </div>
    </div>
  );
};

export default Cartdetails;
