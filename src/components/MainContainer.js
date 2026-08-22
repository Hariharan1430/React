import Cart from "./Cart";
import { useEffect, useState, useContext } from "react";
import Shimmer from "./shimmer";
import { API_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useStatus from "../utils/useStatus";
import UserContaxt from "../utils/UserContext";
import EnhanceComponent from "./EnhanceComponent";
import styles from "../styles/MainContainer.module.css";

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
    console.log(json)

    const restaurants =
      json?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;

    setcarddata(restaurants);
    setAllCardData(restaurants);
  };

  if (status === false) {
    return <h1>You are offline!! Turn on network</h1>;
  }

  return carddata.length === 0 ? (
    <Shimmer />
  ) : (
    <main className={styles.mainContainer}>
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search your favourite restaurant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className={styles.filterBtn}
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
          className={styles.filterBtn}
          onClick={() => {
            const filteredRestaurants = allCardData.filter(
              (restaurant) => restaurant.info.avgRating > 4.5
            );

            setcarddata(filteredRestaurants);
          }}
        >
          Top Rated
        </button>

        <button
          className={styles.filterBtn}
          onClick={() => {
            setcarddata(allCardData);
            setSearch("");
          }}
        >
          Reset
        </button>

        <div className={styles.userSection}>
          <label>Set Name</label>
          <input
            type="text"
            placeholder="Enter name"
            value={initialName}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.cardContainer}>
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