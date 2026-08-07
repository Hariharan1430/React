import { useState } from "react";
import { useParams } from "react-router-dom";
import useFetchResCard from "../utils/useFetchResCard";
import ItemsHeader from "./ItemsHeader";
import styles from "../styles/RestaurantCard.module.css";

const RestaurantCard = () => {
  const { resid } = useParams();
  const resInfo = useFetchResCard(resid);

  // Stores which accordion is currently open
  const [showIndex, setShowIndex] = useState(null);

  if (resInfo === null) return null;

  const { name, locality, avgRating, costForTwo, areaName } =
    resInfo?.cards[2]?.card?.card?.info;

  const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (item) =>
        item.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );

  return (
    <div className={styles.container}>
      <div className={styles.restaurantInfo}>
        <h1>{name}</h1>

        <p>
          {locality}, {areaName}
        </p>

        <p>
          ⭐ {avgRating} • {costForTwo}
        </p>
      </div>

      <div className={styles.menuContainer}>
        {categories.map((category, index) => (
          <ItemsHeader
            key={category.card.card.title}
            title={category.card.card.title}
            items={category.card.card.itemCards}
            showitems={showIndex === index}
            setindexes={() =>
              setShowIndex(showIndex === index ? null : index)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default RestaurantCard;