import ItemsCard from "./ItemsCard";
import styles from "../styles/ItemsHeader.module.css";

const ItemsHeader = ({
  title,
  items,
  showitems,
  setindexes,
}) => {
  return (
    <div className={styles.accordion}>
      <div
        className={styles.header}
        onClick={setindexes}
      >
        <h3>
          {title} ({items.length})
        </h3>

        <span
          className={`${styles.arrow} ${
            showitems ? styles.rotate : ""
          }`}
        >
          ▼
        </span>
      </div>

      {showitems && <ItemsCard items={items} />}
    </div>
  );
};

export default ItemsHeader;