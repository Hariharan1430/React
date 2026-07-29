import { Header_LOGO } from "../utils/constants";

const Header = () => {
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
          <li>Home</li>
          <li>About</li>
          <li>Offers</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;