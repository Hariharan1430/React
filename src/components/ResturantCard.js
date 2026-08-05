import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { RES_API } from "../utils/constants";
import useFetchResCard from "../utils/useFetchResCard";

const RestaurantCard = () => {
  const {resid}  = useParams();
  const resInfo=useFetchResCard(resid);



  if (resInfo === null) return <Shimmer />;

  const {name,locality,avgRating,costForTwo,areaName} = resInfo?.cards[2]?.card?.card?.info;

  const menu = resInfo.cards[4].groupedCard.cardGroupMap.REGULAR.cards
    .filter(
      (item) =>
        item.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    )
    .flatMap((item) => item.card.card.itemCards);

  return (
    <div className="menu">
      <h1>{name}</h1>

      <p>
        {locality}, {areaName}
      </p>

      <p>
        ⭐ {avgRating} • {costForTwo}
      </p>

      <h2>Menu</h2>

      <ul>
        {menu.map((items) => (
          <li key={items.card.info.id}>
            {items.card.info.name}-@RS:
            {(items.card.info.price || items.card.info.defaultPrice) / 100}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantCard;
