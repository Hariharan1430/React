import Cart from "./Cart";
import { useEffect, useState } from "react";
import Shimmer from "./shimmer";
import { API_URL } from "../utils/constants";

const MainContainer = () => {
  const [carddata, setcarddata] = useState([]);
  const [allCardData, setAllCardData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(API_URL);
    const json = await data.json();

    const restaurants =
       json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants

    setcarddata(restaurants);
    setAllCardData(restaurants);
  };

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
              restaurant.info.name
                .toLowerCase()
                .includes(search.toLowerCase())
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
              (restaurant) => restaurant.info.avgRating > 4.1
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
      </div>

      <div className="cardContainer">
        {carddata.map((res) => (
          <Cart key={res.info.id} givingdata={res} />
        ))}
      </div>
    </main>
  );
};

export default MainContainer;