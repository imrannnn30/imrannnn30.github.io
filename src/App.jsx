import { useEffect } from "react";
import { LangProvider } from "./traduction";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import BeyondSchool from "./components/BeyondSchool";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Scroll reveal observer — anime les sections au scroll, gentle
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("on");
        });
      },
      { threshold: 0.1 },
    );
    const t = setTimeout(() => {
      document.querySelectorAll(".rv").forEach((el) => obs.observe(el));
    }, 100);
    return () => {
      clearTimeout(t);
      obs.disconnect();
    };
  }, []);

  return (
    <LangProvider>
      <Cursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <BeyondSchool />
      <Divider />
      <Contact />
      <Footer />
    </LangProvider>
  );
}

function Divider() {
  return <div className="h-px w-full bg-border" />;
}
