import "./AboutHero.css";
import { useNavigate } from "react-router-dom";

function AboutHero() {

  const navigate = useNavigate();

  return (
    <section className="about-hero">

      <div className="about-left">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop"
          alt="Bakery"
        />
      </div>

      <div className="about-right">

        <h4>About Our Bakery</h4>

        <h1>Freshly Baked Happiness Every Day</h1>

        <p>
          Welcome to Sweet Crumbs Bakery where every cake,
          pastry and bread is crafted with love.
        </p>

        <p>
          From custom birthday cakes to warm morning croissants,
          our bakery delivers fresh flavors every day.
        </p>

        <button onClick={() => navigate("/menu")}>
          Explore Menu
        </button>

      </div>

    </section>
  );
}

export default AboutHero;