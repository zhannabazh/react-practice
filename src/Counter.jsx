import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  function increaseBy() {
    setCount((prev) => prev + step);
  }

  function decreaseBy() {
    setCount((prev) => prev - step);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div>
      <p>Count: {count}</p>
      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      ></input>
      <button onClick={increaseBy}> + {step}</button>
      <button onClick={decreaseBy}>- {step}</button>
      <button onClick={reset}> reset </button>
    </div>
  );
}

export default Counter;
