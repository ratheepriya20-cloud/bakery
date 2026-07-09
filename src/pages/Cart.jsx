import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-page">

      <h1>Your Cart 🛒</h1>
      <button className="back-btn" onClick={() => navigate("/menu")}>
        ⬅ Back to Menu
      </button>

      {cart.length === 0 ? (
        <h2>Cart is empty</h2>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default Cart;