import { useEffect, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'counter_test_value';

function App() {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(count));
  }, [count]);

  function handleAdd() {
    const newValue = count + 1;
    setCount(newValue);
  }

  function handleMinus() {
    const newValue = count - 1;
    setCount(newValue);
  }

  const handleReset = () => {
    setCount(0);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <>
      <div>
        <h1>Counter test</h1>
        <br />
        <button onClick={handleAdd}>Add 1 (+)</button>
        <h3>Current number: {count}</h3>
        <button onClick={handleMinus}>Minus 1 (-)</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  )
}

export default App
