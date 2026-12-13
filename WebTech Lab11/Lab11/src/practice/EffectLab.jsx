import { useState, useEffect } from "react";

function EffectLab() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // Effect A: Runs after every render
  useEffect(() => {
    console.log("A: After every render");
  });

  // Effect B: Runs only once
  useEffect(() => {
    console.log("B: Runs once");
  }, []);

  // Effect C: Runs when count changes
  useEffect(() => {
    console.log("C: Count is", count);
  }, [count]);

  return (
    <div>
      <h2>Effect Warm-up</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>+1</button>

      <br />
      <br />

      <input
        id="name"
        name="name"
        type="text"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <p>Name: {name}</p>
    </div>
  );
}

export default EffectLab;
