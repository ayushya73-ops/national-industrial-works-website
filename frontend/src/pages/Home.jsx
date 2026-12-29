import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { EditorialMarquee } from "../components/EditorialMarquee";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { Clients } from "../components/Clients";
import { Testimonials } from "../components/Testimonials";
import { Industries } from "../components/Industries";
import { Process } from "../components/Process";
import { BrochureCTA } from "../components/BrochureCTA";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { scrollToId } from "../components/Reveal";
import { useLenis } from "../hooks/useLenis";

export default function Home() {
  useLenis();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => scrollToId(hash.slice(1)), 400);
    return () => clearTimeout(t);
  }, [hash]);
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <EditorialMarquee />
      <About />
      <Services />
      <Clients />
      <Testimonials />
      <Industries />
      <Process />
      <BrochureCTA />
      <Contact />
      <Footer />
    </main>
  );
}
