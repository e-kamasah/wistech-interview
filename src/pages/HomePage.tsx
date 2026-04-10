import Hero from "../components/Hero";
import About from "../components/About";
import Portfolio from "../components/Portfolio";
import WhyUs from "../components/WhyUs";
import TechStack from "../components/TechStack";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import ServicesGrid from "../components/ServicesGrid";

const HomePage = () => {
  return (
    <>
    <Hero />
    <ServicesGrid />
    <Portfolio />
    <About />
    <TechStack />
    <Testimonials />
    <WhyUs />
    <CTA />

      
    </>
  )
}

export default HomePage
