import "./Hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">

          <span>Fresh Bakery Since 2018</span>

          <h1>
            Freshly Baked <br />
            Happiness Everyday
          </h1>

          <p>
            Cakes, Pastries, Donuts, Cookies and Cupcakes
            made with premium ingredients and lots of love.
          </p>

          <div className="hero-buttons">
            <button onClick={() => navigate("/shop")}>
              Shop Now
            </button>

            <button
              className="learn-btn"
              onClick={() => navigate("/menu")}
            >
              Explore Menu
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;