import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./redux/cartSlice";

const plants = [
  { id: 1, name: "Aloe Vera", price: 200, category: "Indoor" },
  { id: 2, name: "Snake Plant", price: 300, category: "Indoor" },
  { id: 3, name: "Cactus", price: 150, category: "Succulent" },
  { id: 4, name: "Jade Plant", price: 250, category: "Succulent" },
  { id: 5, name: "Peace Lily", price: 400, category: "Air" },
  { id: 6, name: "Areca Palm", price: 500, category: "Air" },
];

function Products() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  return (
    <div>
      <h2>Products</h2>

      {plants.map(plant => {
        const isAdded = cartItems.some(i => i.id === plant.id);

        return (
          <div key={plant.id}>
            <h4>{plant.name}</h4>
            <p>₹{plant.price}</p>

            <button
              disabled={isAdded}
              onClick={() => dispatch(addToCart(plant))}
            >
              {isAdded ? "Added" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Products;
