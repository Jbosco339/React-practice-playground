import { useState } from "react";
import "./App.css";
import Practice from "./component/Practice";
import PracticeTwo from "./component/PracticeTwo";

function App() {
  // the function below is written to be called for the onClick event
  function clickExercise() {
    console.log("Todo Added");
  }
  return (
    <> 
      <PracticeTwo />
      {/* onChange events in react which occurs when a change occurs */}
      <div>
        <input
          type="text"
          onChange={(event) => {    //event is React keyword used to output current state of event
            console.log(event.target.value); //this outputs the current state of event being carried out
          }}
        />
        <br />
        <button onClick={clickExercise}>Add to do</button>
      </div>
      <Practice days="Monday" activity="Buy food" time="Noon" />
      <Practice days="Wednesday" activity="Go for workout" time="Morning" />
      <Practice days="Friday" activity="Apply for jobs" time="Night" />
    </>
  );
}

export default App;
