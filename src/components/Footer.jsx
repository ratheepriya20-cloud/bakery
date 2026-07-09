import "./Footer.css";

import {
  FaInstagram,
  FaWhatsapp,
  FaTwitter,
  FaTelegram,
  FaFacebookF,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* First Column */}
        <div className="footer-box">

          <h2>Sweet Bakery</h2>

          <p>
            Fresh cakes, pastries, cupcakes and cookies
            baked with love everyday.
          </p>

          <p className="address">
            📍 24 Bakery Street, New Delhi, India
          </p>

          <p>📞 +91 98765 43210</p>

          <p>✉ sweetbakery@gmail.com</p>

        </div>

        {/* Second Column */}
        <div className="footer-box">

          <h2>Quick Links</h2>

          <a href="/">Home</a>

          <a href="/about">About</a>

          <a href="/menu">Menu</a>

          <a href="/contact">Contact</a>

        </div>

        {/* Third Column */}
        <div className="footer-box">

          <h2>Opening Hours</h2>

          <p>Monday - Friday : 8AM - 10PM</p>

          <p>Saturday : 9AM - 11PM</p>

          <p>Sunday : 9AM - 9PM</p>

          <div className="social-icons">

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaWhatsapp />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaTelegram />
            </a>

            <a href="#">
              <FaFacebookF />
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Sweet Bakery | All Rights Reserved
        </p>
      </div>

    </footer>
  );
}

export default Footer;