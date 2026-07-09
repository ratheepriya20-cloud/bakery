import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

import AboutHero from "../components/AboutHero.jsx";
import Story from "../components/Story.jsx";
import WhyChoose from "../components/WhyChoose.jsx";
import Team from "../components/Team.jsx";
import Stats from "../components/Stats.jsx";
import Mission from "../components/Mission.jsx";


function About() {
  return (
    <>
      <Navbar />

      <AboutHero />

      <Story />
      <Mission />

      <WhyChoose />

      <Team />

      <Stats />


      <Footer />
    </>
  );
}

export default About;