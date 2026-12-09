import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [textCase, setTextCase] = useState("");

  const clickHandle = (event) => {
    const inputValue = event.target.value;
    setText(inputValue);
  };

  return (
    <>
      <div className="container">
        <h1>Text Case Converter</h1>
        <input type="text" onChange={clickHandle} />
        <div className="buttonDiv">
          <button onClick={() => setTextCase("uppercase")}>Uppercase</button>
          <button onClick={() => setTextCase("lowercase")}>Lowercase</button>
        </div>
        <h2>Result:</h2>
        <p style = {{ textTransform: textCase}}>{text}</p>
      </div>
    </>
  );
}
export default App;
