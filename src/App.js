import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState([]);

  const printNumbers = () => {
    const n = parseInt(number);

    if (isNaN(n) || n <= 0) {
      setResult(["Please enter a positive integer"]);
      return;
    }

    const arr = [];
    for (let i = 1; i <= n; i++) {
      arr.push(i);
    }

    setResult(arr);
  };

  return (
    <div className="container">
      <h1>First N Natural Numbers</h1>

      <input
        type="number"
        placeholder="Enter N"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <button onClick={printNumbers}>
        Print Numbers
      </button>

      <div className="output">
        {result.map((num, index) => (
          <span key={index}>{num} </span>
        ))}
      </div>
    </div>
  );
}

export default App;
