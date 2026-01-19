import React, { useState } from "react";

function CounterFunction() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h3>Functional Counter</h3>
      <p>EXPERIENCE: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </>
  );
}

export default CounterFunction;