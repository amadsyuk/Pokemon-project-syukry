import { useState } from "react";

export default function PracticeCounter() {
  const [count, setCount] = useState(0);


  function addOne() {
    setCount(previousCount => previousCount + 1);
  }

  function minusOne() {
    setCount(previousCount => previousCount - 1);
  }

  function resetBtn() {
    setCount(previousCount => 0);
  }
  return (
    <div>
      <p>Practice count: {count}</p>
      <button type="button" className="py-1 px-2 rounded-sm border"onClick={addOne}>+1</button>
      <button type="button" className="py-1 px-2 rounded-sm border"onClick={minusOne}>-1</button>
      <button type="button" className="py-1 px-2 rounded-sm border"onClick={resetBtn}>Reset</button>
    </div>
  );
}
