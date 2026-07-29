import Cart from "./Cart";
import { hotels } from "../utils/demodata";

 export const MainContainer = () => {
  return (
    <main className="mainContainer">
      <div className="searchBar">
        <input type="text" placeholder="Search your favourite restaurant..." />
      </div>

      <div className="cardContainer">
         {/* {hotels.map((item) => (
        <Cart key={item.id} givingdata={item} />
      ))} */}

      {hotels.map((res)=>{
        return(
          <Cart key={res.id} givingdata={res} />
        )
      })}

      </div>
    </main>
  );
};



export default MainContainer;