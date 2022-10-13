import './App.css';
import parseSequenceIntoSonicPiCode from './parseSequenceIntoSonicPiCode';
import { useState } from 'react';


function App() {
  const [output, setOutput] = useState("");
  const [inputSequence, setInputSequence] = useState("");
  function handleChange(event) {
    setInputSequence(event.target.value);
  }
  return (
    <div className="App">
      <div><h3>Input Sequence</h3><input type="text" onChange={handleChange} /></div>
      <div><button onClick={() => setOutput(parseSequenceIntoSonicPiCode(inputSequence))}>Generate Sonic Pi Code</button></div>
    </div>
  );
}

export default App;
