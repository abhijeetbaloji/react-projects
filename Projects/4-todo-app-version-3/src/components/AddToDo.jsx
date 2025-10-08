import { useState } from "react";

function AddToDo({onAddTodo}){

  const [name,setName]=useState("");
  const [date,setDate]=useState("");

  const handleAddClick=()=>{
    onAddTodo(name,date);
    setName("");
    setDate("");
  }


  return(
    <div className="container text-center">
      <div className="row kg-row">
        <div className="col-6">
          <input type="text" 
            placeholder="Enter TODO here"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />
        </div>
        <div className="col-4">
          <input type="date" 
            placeholder="enter date"
            value={date}
            onChange={(e)=>setDate(e.target.value)}
          />
        </div>
        <div className="col-2">
          <button 
            type="button" 
            className="btn btn-success kg-button"
            onClick={handleAddClick}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddToDo;