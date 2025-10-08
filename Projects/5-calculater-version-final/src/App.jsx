
import { useState } from 'react'
import styles from './App.module.css'
import ButtonContainer from './components/ButtonsContainer'
import Display from './components/Display'

function App() {
  let [calVal,setCalVal]=useState("");
  const handleButtonClick=(buttonName)=>{
    if(buttonName==='c'){
      setCalVal("");
    }else if(buttonName==='='){
      const result=eval(calVal);
      setCalVal(result);
    }else{
      const newDisplayValue=calVal+buttonName;
      setCalVal(newDisplayValue);
    }
    //console.log( buttonName);
  }
  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal}></Display>
      <ButtonContainer onButtonClick={handleButtonClick}></ButtonContainer>

    </div>
  )
  }

export default App
