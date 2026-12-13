
import { useState, useEffect } from "react";

function NoteBox() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  const characterCount = text.length;

  useEffect(() => {
    if (text === "") {
      setStatus("");
      return;
    }

    setStatus("Typing...");

    const timer = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div>
      <h2>Auto-save Note</h2>

      <textarea
        id="note"
        name="note"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note here..."
        rows="6"
        cols="40"
      />

      <p>{characterCount} characters</p>
      <p>{status}</p>
    </div>
  );
}

export default NoteBox;