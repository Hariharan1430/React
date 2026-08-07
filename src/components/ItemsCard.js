import styles from "../styles/ItemsCard.module.css";
import { CDN_URL } from "../utils/constants";

const ItemsCard = ({ items }) => {
  return (
    <div className={styles.container}>
      {items.map((item) => {
        const info = item.card.info;
        console.log(info)

        return (
          <div key={info.id} className={styles.card}>
            <div className={styles.details}>
              <h4>{info.name}</h4>

              <p className={styles.price}>
                ₹ {(info.price || info.defaultPrice) / 100}
              </p>

              {info.description && (
                <p className={styles.description}>
                  {info.description}
                </p>
              )}
            </div>

            {info.imageId && (
              <img
  src={CDN_URL + info.imageId}
  alt={info.name}
  className={styles.image}
/>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ItemsCard;