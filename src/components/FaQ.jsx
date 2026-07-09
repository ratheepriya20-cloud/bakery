import "./FaQ.css";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faQData = [
  {
    question: "Do you provide home delivery?",
    answer:
      "Yes, we provide fast and fresh home delivery for cakes, pastries, and bakery items.",
  },

  {
    question: "Can I order custom cakes?",
    answer:
      "Absolutely! You can order custom birthday, wedding, and celebration cakes.",
  },

  {
    question: "What are your opening hours?",
    answer:
      "Our bakery is open daily from 9:00 AM to 10:00 PM.",
  },

  {
    question: "Do you offer eggless cakes?",
    answer:
      "Yes, we have a wide variety of delicious eggless cakes available.",
  },
];

const FaQ = () => {
  const [active, setActive] = useState(null);

  const toggleFaq = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="faq-heading">
        <h2>Frequently Asked Questions</h2>

        <p>
          Everything you need to know about our bakery services.
        </p>
      </div>

      <div className="faq-container">

        {faQData.map((item, index) => (
          <div
            className={`faq-box ${active === index ? "active" : ""}`}
            key={index}
          >

            <div
              className="faq-question"
              onClick={() => toggleFaq(index)}
            >

              <h3>{item.question}</h3>

              <span>
                {active === index ? <FaMinus /> : <FaPlus />}
              </span>

            </div>

            {active === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
};

export default FaQ;