import { Link } from "react-router-dom";
import { Header_LOGO } from "../utils/constants";
import useStatus from "../utils/useStatus";
import UserContaxt from "../utils/UserContext";
import { useContext, useState } from "react";
import { useSelector } from "react-redux";

const Header = () => {
  const {initialName}=useContext(UserContaxt)
  //subscribing to the store using selector
  const cartvalue=useSelector((select)=>select.cart.items)
  // console.log(cartvalue)

  const[log,setlog]=useState("Login")


  const logoff = () => {
  setlog((prev) => (prev === "Login" ? "Logout" : "Login"));
};

  const status=useStatus();
  return (
    <header className="header">
      <div className="logoDiv">
        <Link to="/">
        <img
          className="image"
          src={Header_LOGO}
          alt="Logo"
        />
        </Link>
        <h2>FoodExpress</h2>
      </div>

      <nav>
        <ul className="navMenu">
          <li>status:{status?"✅️":"❌"}</li>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/grocery">Grocery</Link></li>
             <li><Link to="/cartdetails">Cart ({(cartvalue.length===0?"🛒":cartvalue.length)})</Link></li>
          {/* <li>{initialName}</li> */}
          <li><button onClick={logoff}>{log}</button></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;