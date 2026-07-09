import "./App.css";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Learn from "./pages/Learn.jsx";
import About from "./pages/About.jsx";
import Menu from "./pages/Menu.jsx";
import Contact from "./pages/Contact.jsx";
import Order from "./pages/Order.jsx";
import Cart from "./pages/Cart.jsx";
import CategoryPage from "./pages/CategoryPage.jsx"; // ⭐ NEW

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/order" element={<Order />} />
      <Route path="/learn" element={<Learn />} />
      <Route path="/about" element={<About />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/contact" element={<Contact />} />
       <Route path="/cart" element={<Cart />} />
      {/* ⭐ CATEGORY ROUTE */}
      <Route path="/category/:name" element={<CategoryPage />} />

    </Routes>
  );
}

export default App;