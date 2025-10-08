import styles from './FoodInput.module.css';
const FoodInput=()=>{
  const handleOnChange=()=>{
    console.log(event.target.value)
  }
  return(
    <input
      type="text"
      placeholder="Enter the Item here"
      className={styles.foodInput}
      onChange={handleOnChange}
    />
  )
}

export default FoodInput;