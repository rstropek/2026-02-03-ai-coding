import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const handleAdd = () => {
    const sum = parseFloat(num1) + parseFloat(num2) + parseFloat(num3);
    setResult(sum);
  };

  return (
    <div>
      <h1>Calculator</h1>
      <p>Enter three numbers and click Add to see the result.</p>
      
      <div className="calculator-form">
        <div className="input-group">
          <label htmlFor="num1">Number 1:</label>
          <input
            id="num1"
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Enter first number"
          />
        </div>

        <div className="input-group">
          <label htmlFor="num2">Number 2:</label>
          <input
            id="num2"
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Enter second number"
          />
        </div>

        <div className="input-group">
          <label htmlFor="num3">Number 3:</label>
          <input
            id="num3"
            type="number"
            value={num3}
            onChange={(e) => setNum3(e.target.value)}
            placeholder="Enter third number"
          />
        </div>

        <button onClick={handleAdd} className="add-button">
          Add
        </button>

        {result !== null && (
          <div className="result">
            <strong>Result:</strong> {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;
