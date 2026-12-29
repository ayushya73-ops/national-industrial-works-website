import { useEffect } from "react";
import Lenis from "lenis";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { EditorialMarquee } from "../components/EditorialMarquee";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { Clients } from "../components/Clients";
import { Industries } from "../components/Industries";
import { Process } from "../components/Process";
import { BrochureCTA } from "../components/BrochureCTA";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <EditorialMarquee />
      <About />
      <Services />
      <Clients />
      <Industries />
      <Process />
      <BrochureCTA />
      <Contact />
      <Footer />
    </main>
  );
}
