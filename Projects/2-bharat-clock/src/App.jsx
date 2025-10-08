import "./App.css";
function App(){
  let time=new Date();
  return(
    <center>
      <h1 className="heading">Bharat Clock</h1>
      <p>This is the clock that shows the time in Bharat at all times</p>
      <p>This is current time:{time.toLocaleDateString()} - {time.toLocaleTimeString()}</p>
    </center>
  );
}

export default App;