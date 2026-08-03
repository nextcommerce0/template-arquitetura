import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import CTA from "./sections/CTA";
import FAQ from "./sections/FAQ"
import Expertise from "./sections/Expertise";
import Team from "./sections/Team";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Expertise />
      <Team />
      <FAQ/>
      <CTA/>
      <Footer />
    </div>
  );
}
