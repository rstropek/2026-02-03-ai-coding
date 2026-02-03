import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const handleAdd = () => {
    const sum = parseFloat(num1) + parseFloat(num2);
    setResult(sum);
  };

  return (
    <div>
      <h1>Calculator</h1>
      <p>Enter two numbers and click Add to see the result.</p>
      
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
