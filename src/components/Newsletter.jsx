import "./Newsletter.css";
import { FaPaperPlane } from "react-icons/fa";

const Newsletter = () => {
  return (
    <section className="newsletter">

      <div className="newsletter-container">

        <h2>Subscribe To Our Newsletter</h2>

        <p>
          Get fresh bakery updates, special offers,
          and delicious new arrivals directly in your inbox.
        </p>

        <form className="newsletter-form">

          <input
            type="email"
            placeholder="Enter your email address"
          />

          <button type="submit">
            Subscribe <FaPaperPlane />
          </button>

        </form>

      </div>

    </section>
  );
};

export default Newsletter;