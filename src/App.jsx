import { useState, useEffect } from "react";
import { FaArrowUp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import Navbar from "./Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import "./App.scss";

export default function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
      setScrollPct(pct);
      setShowTop(doc.scrollTop > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="portfolio">
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      <Navbar />
      <Hero />
      <About />
      <Services />
      <Experience />
      <Skills />
      <Projects />
      <Contact />

      <footer className="footer">
        <p>
          Designed & built by <span className="accent">Bikash Baliarsingh</span> ·
          Frontend Developer · React.js / TypeScript / Redux · {new Date().getFullYear()}
        </p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/bikashbaliarsingh" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/Bikash2104"                  target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="mailto:bikashsingh2104@gmail.com"><FaEnvelope /></a>
        </div>
      </footer>

      <button
        className={`back-to-top ${showTop ? "visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
    </div>
  );
}
