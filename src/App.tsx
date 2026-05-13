import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import YakisobaSection from "./components/YakisobaSection";
import AboutSection from "./components/About";
import Footer from "./components/Footer";
import { Navbar } from "./components/Navbar";
import Pillars from "./components/Pillars";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <YakisobaSection />
        <AboutSection />
        <Pillars />
      </main>
      <Footer />
    </>
  );
}
