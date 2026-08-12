import { useDispatch } from "react-redux";
import styles from "../styles/ItemsCard.module.css";
import { CDN_URL } from "../utils/constants";
import { addcarditems } from "../utils/cartslice";

const ItemsCard = ({ items }) => {
   const dispatch=useDispatch();

   const handleclick = (item) => {
  // console.log("Clicked", item);
  dispatch(addcarditems(item));
};

  return (
    <div className={styles.container}>
      {items.map((item,index) => {
        const info = item.card.info;
        // console.log(info)

        return (
          <div key={index} className={styles.card}>
            <div className={styles.details}>
              <h4>{info.name}</h4>

              <p className={styles.price}>
                ₹ {(info.price || info.defaultPrice) / 100}
              </p>

              {info.description && (
                <p className={styles.description}>{info.description}</p>
              )}
            </div>
            <div className={styles.imageContainer}>
              {info.imageId && (
                <img 
                  src={CDN_URL + info.imageId}
                  alt={info.name}
                  className={styles.image}
                />
              )}

              <button className={styles.addbutton} onClick={()=>handleclick(item)}>Add</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemsCard;
