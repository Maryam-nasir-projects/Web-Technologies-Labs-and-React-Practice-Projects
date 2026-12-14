
import { useState, useEffect } from "react";

function NoteBox() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  // Effect: Auto-save after typing stops
  useEffect(() => {
    if (text === "") {
      setStatus("");
      return;
    }

    setStatus("Typing...");

    const timeoutId = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    // Cleanup: Cancel previous timeout
    return () => {
      clearTimeout(timeoutId);
    };
  }, [text]);

  // Calculate characters
  const characterCount = text.length;

  return (
    <div>
      <h2>Auto-Save Note</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note here..."
        rows="6"
      />

      <p>{characterCount} characters</p>

      <p>{status}</p>
    </div>
  );
}

export default NoteBox;