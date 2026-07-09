import { useState } from "react";
import "./Shop.css";
import { useCart } from "../CartContext.jsx";

function Shop() {
  const { addToCart } = useCart();

  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openForm = (item) => {
    setSelectedProduct(item);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedProduct(null);
  };

  const handleOrder = () => {
    if (!selectedProduct) return;

    addToCart(selectedProduct);

    alert("Added to cart 🛒");
    closeForm();
  };

  return (
    <div className="shop">
      <h1>Our Bakery Products</h1>

      {/* your products map here */}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">

            <h2>Order Booking Form</h2>

            <p>{selectedProduct?.name}</p>

            <input type="text" placeholder="Name" />
            <input type="text" placeholder="Phone" />
            <input type="text" placeholder="Address" />

            <button onClick={handleOrder}>
              Add to Cart
            </button>

            <button onClick={closeForm}>
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default Shop;