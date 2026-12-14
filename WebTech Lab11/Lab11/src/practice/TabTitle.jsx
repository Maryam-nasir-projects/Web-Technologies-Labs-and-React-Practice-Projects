
import { useState, useEffect } from "react";

function TabTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === 0) {
      document.title = "Bake Box";
    } else {
      document.title = `Bake Box (${count})`;
    }

    console.log("title updated");
  }, [count]);

  return (
    <div>
      <h2>Tab Title Counter</h2>

      <h3>In your cart: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Add to cart
      </button>

      <button onClick={() => setCount(0)}>
        Clear
      </button>
    </div>
  );
}

export default TabTitle;