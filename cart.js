import { useSelector, useDispatch } from "react-redux";
import { increase, decrease, removeFromCart } from "./redux/cartSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { items, totalQuantity, totalPrice } = useSelector(
    state => state.cart
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Shopping Cart</h2>
      <p>Total Items: {totalQuantity}</p>
      <p>Total Price: ₹{totalPrice}</p>

      {items.map(item => (
        <div key={item.id}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => dispatch(increase(item))}>+</button>
          <button onClick={() => dispatch(decrease(item))}>−</button>
          <button onClick={() => dispatch(removeFromCart(item))}>
            Delete
          </button>
        </div>
      ))}

      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

      <button onClick={() => navigate("/products")}>
        Continue Shopping
      </button>
    </div>
  );
}

export default Cart;
