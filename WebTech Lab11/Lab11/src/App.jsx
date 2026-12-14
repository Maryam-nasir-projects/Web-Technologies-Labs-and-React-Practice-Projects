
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

  const [cartIds, setCartIds] = useState(() => {
    const saved = localStorage.getItem("cartIds");
    return saved ? JSON.parse(saved) : [];
  });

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
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, tries]);

  useEffect(() => {
    document.title =
      cartIds.length > 0
        ? `Bake Box (${cartIds.length})`
        : "Bake Box";
  }, [cartIds]);

  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  function toggleCart(productName) {
    setCartIds((currentIds) =>
      currentIds.includes(productName)
        ? currentIds.filter((id) => id !== productName)
        : [...currentIds, productName]
    );
  }

  function clearCart() {
    setCartIds([]);
  }

  if (loading && !hasLoaded) {
    return (
      <main className="app">
        <ShopHeader />
        <h2>Loading the menu...</h2>
      </main>
    );
  }

  if (error && products.length === 0) {
    return (
      <div className="app">
        <ShopHeader />
        <main>
          <h1>Bake Box</h1>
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
      <ShopHeader />

      <main>
        <h1>Bake Box</h1>
        <p>Freshly baked treats, made with love.</p>

        {error && (
          <section>
            <p>Sorry: {error}</p>
            <button onClick={() => setTries((t) => t + 1)}>
              Try again
            </button>
          </section>
        )}

        <ProductSection
          products={products}
          cartIds={cartIds}
          toggleCart={toggleCart}
          search={search}
          setSearch={setSearch}
          loading={loading}
        />

        <CartSummary
          products={allProducts}
          cartIds={cartIds}
          toggleCart={toggleCart}
          clearCart={clearCart}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
