
import ProductCard from "./ProductCard";

function ProductSection({
  products,
  cartIds,
  toggleCart,
  search,
  setSearch,
  loading
}) {
  return (
    <section className="products-section">
      <h2>Fresh from the oven</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && (
        <p>
          {search.trim() ? "Searching products..." : "Loading products..."}
        </p>
      )}

      {!loading && (
        <p>{products.length} products found</p>
      )}

      {!loading && products.length === 0 && (
        <p>No products match "{search}"</p>
      )}

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
            description={product.description}
            cartIds={cartIds}
            toggleCart={toggleCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
