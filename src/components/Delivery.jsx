import "./Delivery.css";
import { useNavigate } from "react-router-dom";

function Delivery() {

  const navigate = useNavigate();

  return (
    <section className="delivery">

      <h2>Fast Delivery</h2>

      <p>
        Fresh bakery items delivered to your doorstep
        quickly and safely.
      </p>

      <button onClick={() => navigate("/contact")}>
        Order Delivery
      </button>

    </section>
  );
}

export default Delivery;