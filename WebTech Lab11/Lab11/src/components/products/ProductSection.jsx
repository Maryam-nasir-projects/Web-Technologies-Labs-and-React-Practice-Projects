
import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";

function ProductSection({ cartIds, toggleCart, search, setSearch }) {

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="products-section">
      <h2>Fresh from the oven</h2>
      <p>
  {filteredProducts.length} of {products.length} products
</p>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products">
        {filteredProducts.length === 0 ? (
          <p>No products match</p>
        ) : (
          filteredProducts.map((product) => (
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
          ))
        )}
      </div>
    </section>
  );
}

export default ProductSection;
