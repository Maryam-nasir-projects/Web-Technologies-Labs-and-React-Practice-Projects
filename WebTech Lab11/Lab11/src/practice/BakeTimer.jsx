
import { useState, useEffect } from "react";

function BakeTimer() {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  // Effect 1: Timer interval
  useEffect(() => {
    if (!running) {
      return;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    // Cleanup
    return () => {
      clearInterval(intervalId);
    };
  }, [running]);

  // Effect 2: Stop timer at zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  // Calculate minutes and seconds
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const timeText = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

  function handleReset() {
    setRunning(false);
    setSecondsLeft(10);
  }

  return (
    <div>
      <h2>Oven Timer</h2>

      <h1>{timeText}</h1>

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
