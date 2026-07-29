

const Cart = ({ givingdata }) => {
  
  return (
    <div className="card">
      <img
        src={givingdata.image}
        alt={givingdata.hotel}
        className="foodImage"
      />

      <div className="cardContent">
        <h2>{givingdata.hotel}</h2>
        <p>{givingdata.food}</p>
        <h4>⭐ {givingdata.rating}</h4>
      </div>
    </div>
  );
};

// const Cart = ({ givingdata }) => {
//   const { image, hotel, food, rating } = givingdata ?? {};

//   return (
//     <div className="card">
//       <img src={image} alt={hotel} className="foodImage" />
//       <h2>{hotel}</h2>
//       <p>{food}</p>
//       <h4>⭐ {rating}</h4>
//     </div>
//   );
// };

export default Cart;