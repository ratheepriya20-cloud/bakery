import "./ContactHero.css";

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <div className="overlay"></div>

      <div className="contact-content">
        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you. Get in touch with our bakery team
          for orders, support, or any questions.
        </p>

        <button>Get In Touch</button>
      </div>
    </section>
  );
};

export default ContactHero;