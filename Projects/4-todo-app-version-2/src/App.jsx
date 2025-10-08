import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import "./App.css";
import TodoItems from "./components/TodoItems";

function App() {
  const todoItems = [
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
  ];

  return (
    <div className="todo-container" style={{ textAlign: "center" }}>
      <AppName />
      <AddToDo />
      <TodoItems todoItems={todoItems} />
    </div>
  );
}

export default App;
