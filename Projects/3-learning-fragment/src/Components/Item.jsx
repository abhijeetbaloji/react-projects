import styles from "./Item.module.css";

const Item = ({ foodItem }) => {
  // const handleBuyBottonClicked=(foodItem)=>{
    const handleBuyBottonClicked=()=>{
    console.log(`${foodItem} being baught`);
  }
  return (
    <li className={`${styles['kg-item']} list-group-item`}>
      <span className={styles["kg-span"]}>
        {foodItem}
      </span>
      <button
        className={`${styles.button} btn btn-info`}
        // onClick={() => handleBuyBottonClicked(foodItem)}
        onClick={handleBuyBottonClicked}
      >
        Buy
      </button>
    </li>
  );
};
export default Item;