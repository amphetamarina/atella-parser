import './App.css';
import heroImg from './hero.png';
import parseSequenceIntoSonicPiCode from './parseSequenceIntoSonicPiCode';
import { useState } from 'react';


function App() {
  const [inputSequence, setInputSequence] = useState("");
  const [message, setMessage] = useState("");
  function handleChange(event) {
    setInputSequence(event.target.value);
  }
  function handleButtonClick(inputSequence) {
    parseSequenceIntoSonicPiCode(inputSequence);
    setMessage("Copied to clipboard!");
  }
  return (
    <div className="App">
      <h2>atella parser</h2>
      <img src={heroImg} alt="atella parser" />
      <div><h3>Input Sequence</h3><input type="text" onChange={handleChange} /></div>
      <div><button onClick={() => handleButtonClick(inputSequence)}>Generate Sonic Pi Code</button><p><i>{message}</i></p></div>
    </div>
  );
}

export default App;
