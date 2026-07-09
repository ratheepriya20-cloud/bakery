import "./GoogleMap.css";

const GoogleMap = () => {
  return (
    <section className="map-section">

      <div className="map-content">

        <h2>Find Us On Map</h2>

        <p>
          Visit our bakery shop and enjoy fresh cakes,
          pastries, and delicious desserts.
        </p>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.48177736817!2d77.06889992876214!3d28.52728034366588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d8f4f2b7d9f%3A0x5555555555555555!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>

      </div>

    </section>
  );
};

export default GoogleMap;