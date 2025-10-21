import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="container">
      <h1 className="heading">Date Counter</h1>
      <Step step={step} setStep={setStep} />
      <Count count={count} setCount={setCount} step={step} setStep={setStep} />
      <Dated count={count} />
    </div>
  );
}

function Step({ step, setStep }) {
  function change(e) {
    setStep(Number(e.target.value));
  }

  return (
    <div className="flex">
      <input
        type="range"
        min="0"
        max="10"
        value={step}
        onChange={change}
        className="range-input"
      />
      <p>Step: {step}</p>
    </div>
  );
}

function Count({ count, setCount, step, setStep }) {
  function handleCount(e) {
    setCount("")
    setCount(Number(e.target.value));
  }

  function handleReset() {
    setCount(0);
    setStep(1);
  }

  return (
    <>
      <div className="flex">
        <button className="button" onClick={() => setCount((s) => s - step)}>
          -
        </button>
        <input
          type="number"
          value={count}
          onChange={handleCount}
          className="count-input"
        />
        <button className="button" onClick={() => setCount((s) => s + step)}>
          +
        </button>
      </div>

    {count !== 0 || step > 1 ? (
        <button onClick={handleReset} className="reset-btn">
          Reset
        </button>
      ) : null}
    </>
  );
}

function Dated({ count }) {
  const date = new Date();
  date.setDate(date.getDate() + count);

  return (
    <p className="date-text" key={count}>
      <span>
        {count === 0
          ? "Today is"
          : count > 0
            ? `${count} days from today is`
            : `${Math.abs(count)} days ago was`}
      </span>{" "}
      <span className="highlight"> {date.toDateString()}</span>
    </p>
  );
}

export default App;