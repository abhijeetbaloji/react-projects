import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import "./App.css";
import TodoItems from "./components/TodoItems";
import { useState } from "react";

function App() {
  const [todoItems,setTodoItems] = useState([
    {
      name: "Buy Milk",
      dueDate: "04/10/2021",
    },
    {
      name: "Go to Gym",
      dueDate: "04/10/2022",
    },
    {
      name: "Learn React",
      dueDate: "04/11/2022",
    },
  ]);

  const addTodo=(name,dueDate)=>{
    if(!name.trim() || !dueDate) return;
    setTodoItems((prevTodos)=>[...prevTodos,{name,dueDate}]);
  };

  const deleteTodo=(index)=>{
    setTodoItems((prevTodos)=>prevTodos.filter((_,i)=>i!==index));
  };


  return (
    <div className="todo-container" style={{ textAlign: "center" }}>
      <AppName />
      <AddToDo onAddTodo={addTodo}/>
      <TodoItems todoItems={todoItems} onDelete={deleteTodo} />
    </div>
  );
}

export default App;




