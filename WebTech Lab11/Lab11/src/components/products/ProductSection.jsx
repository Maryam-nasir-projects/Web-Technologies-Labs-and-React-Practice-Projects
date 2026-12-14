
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

      <p>{products.length} products found</p>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Searching products...</p>}

      {!loading && products.length === 0 && (
        <p>No products match</p>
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
