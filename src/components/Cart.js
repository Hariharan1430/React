import { CDN_URL } from "../utils/constants";

const Cart = ({ givingdata }) => {
  const { name, cuisines, avgRating, cloudinaryImageId } =
    givingdata?.info;

  return (
    <div className="card">
      <img
        src={CDN_URL + cloudinaryImageId}
        alt={name}
        className="foodImage"
      />

      <div className="cardContent">
        <h2>{name}</h2>
        <p>{cuisines.join(", ")}</p>
        <h4>⭐ {avgRating}</h4>
      </div>
    </div>
  );
};

export default Cart;