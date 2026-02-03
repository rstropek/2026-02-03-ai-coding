import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [currentNumber, setCurrentNumber] = useState("");
  const [numbers, setNumbers] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    sum: number;
    discount: number;
    total: number;
  } | null>(null);

  const handlePush = () => {
    setError(null);

    if (currentNumber.trim().length === 0) {
      setError("Please enter a number to push.");
      return;
    }

    const value = Number(currentNumber);
    if (!Number.isFinite(value)) {
      setError("That doesn't look like a valid number.");
      return;
    }

    setNumbers((prev) => [...prev, value]);
    setCurrentNumber("");
  };

  const handleRemove = (index: number) => {
    setNumbers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClear = () => {
    setCurrentNumber("");
    setNumbers([]);
    setError(null);
    setResult(null);
  };

  const handleAdd = () => {
    setError(null);

    if (numbers.length === 0) {
      setError("Push at least one number first.");
      return;
    }

    const sum = numbers.reduce((acc, n) => acc + n, 0);
    const discount = sum > 100 ? sum * 0.05 : 0;
    const total = sum - discount;
    setResult({ sum, discount, total });
  };

  return (
    <div>
      <h1>Calculator</h1>
      <p>Push as many numbers as you like. Click Add to sum them all.</p>

      <div className="calculator-form">
        <div className="input-group">
          <label htmlFor="num">Number:</label>
          <input
            id="num"
            type="number"
            value={currentNumber}
            onChange={(e) => setCurrentNumber(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handlePush();
              }
            }}
            placeholder="Type a number and press Enter"
          />
        </div>

        <div className="push-row">
          <button onClick={handlePush} className="push-button" type="button">
            Push
          </button>
          <button onClick={handleClear} className="clear-button" type="button">
            Clear
          </button>
        </div>

        {numbers.length > 0 && (
          <ol className="numbers-list" aria-label="Pushed numbers">
            {numbers.map((n, i) => (
              <li key={`${n}-${i}`} className="numbers-list-item">
                <span className="numbers-list-value">{n}</span>
                <button
                  className="remove-button"
                  type="button"
                  onClick={() => handleRemove(i)}
                  aria-label={`Remove ${n}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ol>
        )}

        <button onClick={handleAdd} className="add-button">
          Add
        </button>

        {error && <div className="error">{error}</div>}

        {result !== null && (
          <div className="result">
            <div>
              <strong>Sum:</strong> {result.sum}
            </div>
            {result.discount > 0 && (
              <div>
                <strong>Discount (5%):</strong> -{result.discount}
              </div>
            )}
            <div>
              <strong>Total:</strong> {result.total}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;
