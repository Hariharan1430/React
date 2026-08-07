import React from "react";
import Cart from "./Cart";

const EnhanceComponent = (Cart) => {
  return (props) => {
    return (
      <div>
        <label
          style={{
            background: "green",
            color: "white",
            padding: "4px 8px",
            borderRadius: "5px",
            position:"absolute",
          }}
        >
          Veg
        </label>

        <Cart {...props} />
      </div>
    );
  };
};

export default EnhanceComponent;