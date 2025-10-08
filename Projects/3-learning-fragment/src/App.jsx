import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import Container from "./Components/Container";
import FoodInput from "./Components/FoodInput";

function App() {
  let foodItems = ["daal", "biryani","green veg", "rotiii", "salad"];
  //let foodItems = [];
  

  return (
    <>
    <Container>
      <h1 className="food-heading">Healthy Food</h1>
      <FoodInput></FoodInput>
      <FoodItems items={foodItems} />
      <ErrorMessage items={foodItems}/>
    </Container> 
{/* 
    <Container>
      <>Above is the list of healty food that are good</>
    </Container>  */}
    
    </>
  );
}

export default App;
