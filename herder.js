import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header() {
  const totalItems = useSelector(state => state.cart.totalQuantity);

  return (
    <header>
      <h2>Houseplant Shop</h2>
      <nav>
        <Link to="/products">Products</Link> |{" "}
        <Link to="/cart">Cart 🛒 {totalItems}</Link>
      </nav>
    </header>
  );
}

export default Header;
