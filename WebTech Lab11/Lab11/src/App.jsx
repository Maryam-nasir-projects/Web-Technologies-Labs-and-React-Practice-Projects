
import { useState, useEffect } from "react";

function App() {
  // Products from server
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  // Search
  const [search, setSearch] = useState("");

  // Cart saved in localStorage
  const [cartIds, setCartIds] = useState(() => {
    return JSON.parse(localStorage.getItem("cartIds") || "[]");
  });

  // Fetch products from server
  useEffect(() => {
    setLoading(true);
    setError("");

    const url = search
      ? `https://api.gutech.example/products?search=${encodeURIComponent(search)}`
      : "https://api.gutech.example/products";

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load products. Please try again.");
        }
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

  }, [tries, search]);

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  // Update browser tab title
  useEffect(() => {
    document.title =
      cartIds.length === 0
        ? "Bake Box"
        : `Bake Box (${cartIds.length})`;
  }, [cartIds]);

  // Add product to cart
  function addToCart(id) {
    setCartIds((current) => {
      if (current.includes(id)) {
        return current;
      }

      return [...current, id];
    });
  }

  // Initial loading page
  if (loading && products.length === 0 && search === "") {
    return <h2>Loading the menu...</h2>;
  }

  return (
    <div>
      <header>
        <h1>Bake Box</h1>
        <p>Cart ({cartIds.length})</p>
      </header>

      {/* Search box */}
      <input
        type="search"
        id="product-search"
        name="search"
        autoComplete="off"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Searching message */}
      {loading && <p>Searching...</p>}

      {/* Error message */}
      {error && (
        <div>
          <p>{error}</p>
          <button onClick={() => setTries((t) => t + 1)}>
            Try again
          </button>
        </div>
      )}

      {/* Products */}
      {!error && !loading && products.length === 0 && (
        <p>No products match "{search}"</p>
      )}

      {!error && (
        <section>
          {products.map((product) => (
            <div className="card" key={product.id}>
              <h3>{product.name}</h3>

              <p>Rs. {product.price}</p>

              {!product.inStock && <p>Sold out</p>}

              {product.inStock && product.left < 5 && (
                <p>Only {product.left} left!</p>
              )}

              {product.inStock && (
                <button onClick={() => addToCart(product.id)}>
                  {cartIds.includes(product.id)
                    ? "Added to box"
                    : "Add to box"}
                </button>
              )}

              {!product.inStock && (
                <button disabled>Unavailable</button>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default App;