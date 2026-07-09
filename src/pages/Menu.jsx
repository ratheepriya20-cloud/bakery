import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import MenuHero from "../components/MenuHero.jsx";
import MenuProducts from "../components/MenuProducts.jsx";
import Offers from "../components/Offers.jsx";
import Delivery from "../components/Delivery.jsx";

function Menu() {
  return (
    <>
      <Navbar />

      <MenuHero />

      <MenuProducts />

      <Offers />

      <Delivery />

      <Footer />
    </>
  );
}

export default Menu;