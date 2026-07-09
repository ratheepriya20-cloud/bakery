import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../CartContext.jsx";

function Navbar() {
  const [menu, setMenu] = useState(false);
  const { cart } = useCart() || { cart: [] }; // ⭐ SAFE FIX

  return (
    <nav className="navbar">

      <div className="logo">
        <h2>Sweet Bakery</h2>
      </div>

      <ul className={menu ? "nav-links active" : "nav-links"}>

        <li><Link to="/" onClick={() => setMenu(false)}>Home</Link></li>
        <li><Link to="/shop" onClick={() => setMenu(false)}>Shop</Link></li>
        <li><Link to="/about" onClick={() => setMenu(false)}>About</Link></li>
        <li><Link to="/menu" onClick={() => setMenu(false)}>Menu</Link></li>
        <li><Link to="/learn" onClick={() => setMenu(false)}>Learn</Link></li>
        <li><Link to="/contact" onClick={() => setMenu(false)}>Contact</Link></li>

        {/* CART ICON */}
        <li className="cart-icon">
          <Link to="/cart" onClick={() => setMenu(false)}>
            <FaShoppingCart />
            <span className="cart-count">
              {cart?.length || 0}
            </span>
          </Link>
        </li>

      </ul>

      <div className="menu-icon" onClick={() => setMenu(!menu)}>
        {menu ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );
}

export default Navbar;