
import { useEffect, useState } from "react";
import ShopHeader from "./components/layout/ShopHeader";
import Footer from "./components/layout/Footer";
import ProductSection from "./components/products/ProductSection";
import CartSummary from "./components/order/CartSummary";

function App() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const [search, setSearch] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load saved cart from localStorage
  const [cartIds, setCartIds] = useState(() => {
    const saved = localStorage.getItem("cartIds");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch products from API
  useEffect(() => {
    setLoading(true);
    setError("");

    const url = search.trim()
      ? `/products?search=${encodeURIComponent(search)}`
      : "/products";

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Server said " + res.status);
        }

        return res.json();
      })
      .then((data) => {
        setProducts(data);

        if (!search.trim()) {
          setAllProducts(data);
        }

        setHasLoaded(true);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [search, tries]);

  // Update browser tab title
  useEffect(() => {
    document.title =
      cartIds.length > 0
        ? `Bake Box (${cartIds.length})`
        : "Bake Box";
  }, [cartIds]);

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  // Add or remove products from cart
  function toggleCart(productName) {
    setCartIds((currentIds) =>
      currentIds.includes(productName)
        ? currentIds.filter((id) => id !== productName)
        : [...currentIds, productName]
    );
  }

  // Clear cart
  function clearCart() {
    setCartIds([]);
  }

  // Initial loading screen
  if (loading && !hasLoaded) {
    return (
      <div className="app">
        <ShopHeader cartCount={cartIds.length} />

        <main>
          <h2>Loading the menu...</h2>
          <p>Please wait while we load our fresh treats.</p>
        </main>

        <Footer />
      </div>
    );
  }

  // Initial error screen
  if (error && !hasLoaded) {
    return (
      <div className="app">
        <ShopHeader cartCount={cartIds.length} />

        <main>
          <h1>Noor's Bake Box</h1>
          <p>Sorry: {error}</p>

          <button onClick={() => setTries((t) => t + 1)}>
            Try again
          </button>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <ShopHeader cartCount={cartIds.length} />

      <main>
        {/* Hero Section */}
        <section className="hero">
          <p className="hero-label">
            BAKED FRESH, SERVED WITH LOVE
          </p>

          <h1>Noor's Bake Box</h1>

          <p className="hero-description">
            A little sweetness makes every moment special.
            Discover our freshly baked treats, made with love.
          </p>

          <a href="#products" className="hero-btn">
            Explore Our Treats
          </a>
        </section>

        {/* API Error */}
        {error && (
          <section>
            <p>Sorry: {error}</p>

            <button onClick={() => setTries((t) => t + 1)}>
              Try again
            </button>
          </section>
        )}

        {/* Products */}
        <div id="products">
          <ProductSection
            products={products}
            cartIds={cartIds}
            toggleCart={toggleCart}
            search={search}
            setSearch={setSearch}
            loading={loading}
          />
        </div>

        {/* Shopping Cart */}
        <div id="order">
          <CartSummary
            products={allProducts}
            cartIds={cartIds}
            toggleCart={toggleCart}
            clearCart={clearCart}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
