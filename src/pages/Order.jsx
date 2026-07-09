import { useState } from "react";
import "./Order.css";

function Order() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    quantity: "",
    address: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ❌ validation check
    if (
      !formData.name ||
      !formData.phone ||
      !formData.product ||
      !formData.quantity ||
      !formData.address
    ) {
      setMessage("❌ Please fill all required fields!");
      return;
    }

    // ✅ success
    setMessage("🎉 Order Placed Successfully!");

    // clear form
    setFormData({
      name: "",
      phone: "",
      email: "",
      product: "",
      quantity: "",
      address: "",
    });
  };

  return (
    <section className="order-page">

      <div className="order-container">

        <div className="order-left">
          <h4>Sweet Bakery</h4>
          <h1>Place Your Order</h1>
          <p>
            Order your favorite cakes, pastries, cookies,
            cupcakes and bakery treats online.
          </p>

          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200"
            alt="Cake"
          />
        </div>

        <div className="order-right">

          <form onSubmit={handleSubmit}>

            <h2>Order Form</h2>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            <select
              name="product"
              value={formData.product}
              onChange={handleChange}
            >
              <option value="">Select Product</option>
              <option>Chocolate Cake</option>
              <option>Vanilla Cupcake</option>
              <option>Donuts</option>
              <option>Cookies</option>
              <option>Pastry</option>
              <option>Brownie</option>
            </select>

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
            />

            <textarea
              name="address"
              rows="5"
              placeholder="Delivery Address"
              value={formData.address}
              onChange={handleChange}
            ></textarea>

            <button type="submit">
              Place Order
            </button>

            {/* ⭐ MESSAGE POPUP */}
            {message && (
              <p className="form-message">
                {message}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
}

export default Order;