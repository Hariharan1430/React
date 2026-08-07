import { Link } from "react-router-dom";
import { Header_LOGO } from "../utils/constants";
import useStatus from "../utils/useStatus";
import UserContaxt from "../utils/UserContext";
import { useContext } from "react";

const Header = () => {
  const {initialName}=useContext(UserContaxt)
  const status=useStatus();
  return (
    <header className="header">
      <div className="logoDiv">
        <img
          className="image"
          src={Header_LOGO}
          alt="Logo"
        />
        <h2>FoodExpress</h2>
      </div>

      <nav>
        <ul className="navMenu">
          <li>status:{status?"online":"offline"}</li>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/grocery">Grocery</Link></li>
          <li>{initialName}</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;