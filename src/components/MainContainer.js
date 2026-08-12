import Cart from "./Cart";
import { useEffect, useState, useContext } from "react";
import Shimmer from "./shimmer";
import { API_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useStatus from "../utils/useStatus";
import UserContaxt from "../utils/UserContext";
import EnhanceComponent from "./EnhanceComponent";

const MainContainer = () => {
  const [carddata, setcarddata] = useState([]);
  const [allCardData, setAllCardData] = useState([]);
  const [search, setSearch] = useState("");
  const status = useStatus();
  const { initialName, setUsername } = useContext(UserContaxt);

  const VegCart = EnhanceComponent(Cart);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(API_URL);
    const json = await data.json();
    const restaurants =
      json?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    setcarddata(restaurants);
    setAllCardData(restaurants);
  };

  if (status === false) {
    return <h1>Your are offline!! Turn on network</h1>;
  }

  return carddata.length === 0 ? (
    <Shimmer />
  ) : (
    <main className="mainContainer">
      <div className="searchBar">
        <input
          type="text"
          placeholder="Search your favourite restaurant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="filter-btn"
          onClick={() => {
            const filteredRestaurants = allCardData.filter((restaurant) =>
              restaurant.info.name.toLowerCase().includes(search.toLowerCase()),
            );

            setcarddata(filteredRestaurants);
          }}
        >
          Search
        </button>

        <button
          className="filter-btn"
          onClick={() => {
            const filteredRestaurants = allCardData.filter(
              (restaurant) => restaurant.info.avgRating > 4.1,
            );

            setcarddata(filteredRestaurants);
          }}
        >
          Top Rated
        </button>

        <button
          className="filter-btn"
          onClick={() => {
            setcarddata(allCardData);
            setSearch("");
          }}
        >
          Reset
        </button>
        <div>
          <label>Setname</label>
          <input
            type="text"
            placeholder="Enter name"
            value={initialName}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
      </div>
 
      <div className="cardContainer">
        {carddata.map((res) => (
          <Link to={"/resturant/" + res.info.id} key={res.info.id}>
            {res.info.veg ? (
              <VegCart givingdata={res} />
            ) : (
              <Cart givingdata={res} />
            )}
          </Link>
        ))}
      </div>
    </main>
  );
};

export default MainContainer;
