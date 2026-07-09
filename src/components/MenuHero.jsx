import "./MenuHero.css";
import { useNavigate } from "react-router-dom";

function MenuHero() {

  const navigate = useNavigate();

  return (
    <section className="menu-hero">

      <div className="menu-overlay"></div>

      <div className="menu-content">

        <h4>Fresh & Delicious</h4>

        <h1>Explore Our Bakery Menu</h1>

        <p>
          Discover freshly baked cakes, pastries, cookies,
          breads and sweet treats made with love every day.
        </p>

        <button
          onClick={() => navigate("/order")}
        >
          Order Now
        </button>

      </div>

    </section>
  );
}

export default MenuHero;