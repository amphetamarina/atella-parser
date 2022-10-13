import logo from './logo.svg';
import './App.css';
import parseSequenceIntoSonicPiCode from './parseSequenceIntoSonicPiCode';
import { useState } from 'react';


function App() {
  const [output, setOutput] = useState("");
  function handleChange(event) {
    setOutput(parseSequenceIntoSonicPiCode(event.target.value));
  }
  return (
    <div className="App">
      <textarea onChange={handleChange}></textarea>
      <code>{output}</code>
    </div>
  );
}

export default App;
