import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import ProblemsWeSolve from "./sections/ProblemsWeSolve";
import Services from "./sections/Services";
import Technologies from "./sections/Technologies";
import Projects from "./sections/Projects";
import WhyChooseUs from "./sections/WhyChooseUs";
import HowWeWork from "./sections/HowWeWork";
import Team from "./sections/Team";
import FAQ from "./sections/FAQ";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ProblemsWeSolve />
      <Services />
      <Technologies />
      <Projects />
      <WhyChooseUs />
      <HowWeWork />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}

export default App;