import { useState } from 'react';

function App() {

// let counter = 0
let [counter, setCounter] = useState(0);
const addValue = () => {
  setCounter(counter + 1);
  console.log("Clicked addValue", counter);
}

const removeValue = () => {
  // counter = counter - 1
  setCounter(counter - 1);
  console.log("Clicked removeValue", counter);
}



  return (
    <>
    <br></br>
    <h1>React hooks!!</h1>
    <button onClick={addValue}>Add Value</button>
    <br></br>
    <h2>Counter: {counter}</h2>
    <button onClick={removeValue}>Remove Value</button>
    </>
    )
  }

export default App;
