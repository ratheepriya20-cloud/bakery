import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import PopularItems from "../components/PopularItems";
import SpecialOffer from "../components/SpecialOffer";
import WhyChoose from "../components/WhyChoose";
import Stats from "../components/Stats";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <PopularItems /> 
      <SpecialOffer />
      <WhyChoose />
      <Stats />
      <Newsletter />
      <Footer />
    </>
  );
}

export default Home;