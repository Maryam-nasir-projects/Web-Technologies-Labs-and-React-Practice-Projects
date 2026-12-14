
export default function CartSummary({
  products,
  cartIds,
  toggleCart,
  clearCart
}) {
  const cartItems = products.filter((product) =>
    cartIds.includes(product.name)
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const delivery =
    subtotal >= 3000 ? 0 : cartItems.length === 0 ? 0 : 100;

  const total = subtotal + delivery;

  return (
    <section className="cart-summary">
      <h2>Your box</h2>

      {cartItems.length === 0 ? (
        <p>Your box is empty. Add something yummy!</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id}>
              <p>{item.name}</p>
              <p>Rs. {item.price}</p>

              <button onClick={() => toggleCart(item.name)}>
                Remove
              </button>
            </div>
          ))}

          <hr />

          <p>Subtotal: Rs. {subtotal}</p>

          <button onClick={clearCart}>
            Clear Cart
          </button>

          <p>
            Delivery: {delivery === 0 ? "Free" : `Rs. ${delivery}`}
          </p>

          <h3>Total: Rs. {total}</h3>
        </>
      )}
    </section>
  );
}
