
import { useState, useEffect } from "react";

function BakeTimer() {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  // Convert seconds into minutes and seconds
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const time = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

  // Start and stop the timer
  useEffect(() => {
    if (!running) {
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  // Stop timer when countdown reaches zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  function handleReset() {
    setRunning(false);
    setSecondsLeft(10);
  }

  return (
    <div>
      <h2>Oven Timer</h2>

      <h1>{time}</h1>

      {secondsLeft === 0 && (
        <h3>Ding! Your bake is ready.</h3>
      )}

      <button
  onClick={() => setRunning(!running)}
  disabled={secondsLeft === 0}
>
  {running ? "Pause" : "Start"}
</button>

      <button onClick={handleReset}>
        Reset
      </button>

      <button onClick={() => setSecondsLeft((s) => s + 10)}>
        +10 s
      </button>
    </div>
  );
}

export default BakeTimer;
