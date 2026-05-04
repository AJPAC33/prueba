import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    if (count >= 20) return;
    setCount(count + 1);
  }

  function decrement() {
    if (count <= 0) return;
    setCount(count - 1);
  }

  return (
    <>
      <h1>Contador:</h1>
      <button onClick={() => increment()}>Incrementar</button>
      <button onClick={() => decrement()}>Decrementar</button>
      <button onClick={() => setCount(0)}>Reiniciar</button>
      <p>{count}</p>
    </>
  );
}

export default App;
