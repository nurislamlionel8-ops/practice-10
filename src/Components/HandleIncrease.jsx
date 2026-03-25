import React, { useState } from "react";

function Counter() {
  
  const [count, setCount] = useState(0);

  
  const handleIncrease = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Счётчик: {count}</h2>
      <button onClick={handleIncrease}>Увеличить</button>
    </div>
  );
}

export default Counter;
