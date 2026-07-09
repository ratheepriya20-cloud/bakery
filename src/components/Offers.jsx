import "./Offers.css";

// FontAwesome icons (react-icons)
import { FaBirthdayCake, FaCookie, FaTruck, FaGift } from "react-icons/fa";

function Offers() {
  return (
    <section className="offers">

      <div className="offers-heading">
        <h2>Special Bakery Offers</h2>

        <p>
          Enjoy amazing discounts and exclusive deals on your
          favorite bakery treats.
        </p>
      </div>

      <div className="offers-container">

        <div className="offer-box">
          <div className="offer-icon">
            <FaBirthdayCake />
          </div>

          <h3>Buy 1 Get 1 Free</h3>
          <p>Buy one cupcake and get another absolutely free every Friday.</p>

          <button onClick={() => alert("Buy 1 Get 1 Offer Claimed 🎉")}>
            Claim Offer
          </button>
        </div>

        <div className="offer-box">
          <div className="offer-icon">
            <FaGift />
          </div>

          <h3>20% OFF Cakes</h3>
          <p>Get 20% discount on all custom birthday and celebration cakes.</p>

          <button onClick={() => alert("20% Discount Applied 🎊")}>
            Get Discount
          </button>
        </div>

        <div className="offer-box">
          <div className="offer-icon">
            <FaTruck />
          </div>

          <h3>Free Delivery</h3>
          <p>Enjoy free doorstep delivery on orders above $50.</p>

          <button onClick={() => alert("Free Delivery Activated 🚚")}>
            Order Now
          </button>
        </div>

        <div className="offer-box">
          <div className="offer-icon">
            <FaCookie />
          </div>

          <h3>Cookie Combo Pack</h3>
          <p>Buy any 3 cookie packs and get 1 extra pack free.</p>

          <button onClick={() => alert("Cookie Combo Selected 🍪")}>
            Grab Deal
          </button>
        </div>

      </div>
    </section>
  );
}

export default Offers;