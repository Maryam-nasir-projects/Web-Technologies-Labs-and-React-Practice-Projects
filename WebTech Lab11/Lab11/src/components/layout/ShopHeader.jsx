
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function ShopHeader({ cartCount }) {
  return (
    <header className="shop-header">
      <div className="header-brand">
        <Logo />
      </div>

      <NavLinks />

      <div className="header-cart">
        Cart ({cartCount})
      </div>
    </header>
  );
}

export default ShopHeader;
