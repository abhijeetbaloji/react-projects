import { Button } from "bootstrap";
import styles from './ButtonsContainer.module.css'

const ButtonContainer=({onButtonClick})=>{
  const buttonNames = [
    'c', '=', '%',
    '7', '8', '9',
    '4', '5', '6',
    '1', '2', '3',
    '0', '.', '/',
    '+', '-'
  ];
   
  
  return(
    <div className={styles.buttonContainer}>
      {buttonNames.map((buttonName)=>(
      <button className={styles.button} 
      onClick={() => onButtonClick(buttonName)}
        >
          {buttonName}
        </button>
      ))}
    </div>
  )
};

export default ButtonContainer;