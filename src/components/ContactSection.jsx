import "./ContactSection.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="contact-section">

      {/* Left Side Form */}
      <div className="contact-form-box">

        <h2>Send Message</h2>

        <form>

          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Subject" required />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button type="submit">Send Message</button>

        </form>
      </div>

      {/* Right Side Contact Info */}
      <div className="contact-info-box">

        <h2>Contact Information</h2>

        <p>
          Feel free to contact our bakery anytime.
          We are always ready to help you.
        </p>

        <div className="info-card">
          <FaPhoneAlt className="icon" />
          <div>
            <h4>Phone</h4>
            <span>+91 9876543210</span>
          </div>
        </div>

        <div className="info-card">
          <FaEnvelope className="icon" />
          <div>
            <h4>Email</h4>
            <span>bakery@gmail.com</span>
          </div>
        </div>

        <div className="info-card">
          <FaMapMarkerAlt className="icon" />
          <div>
            <h4>Address</h4>
            <span>New Delhi, India</span>
          </div>
        </div>

      </div>

    </section>
  );
};

export default ContactSection;