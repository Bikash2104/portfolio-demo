import { useEffect, useRef, useState } from "react";
import { FaDownload } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import profileImg from "../../assets/Profile-Photo(Bikash).jpg";
import resume from "../../assets/Frontend_Developer_Bikash_Baliarsingh_2.5yrs_Hyderabad.pdf";
import { stats } from "../../data";
import "./Hero.scss";

function StatItem({ value, suffix, label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let n = 0;
    const step = value / (1200 / 16);
    const t = setInterval(() => {
      n += step;
      if (n >= value) {
        setCount(value);
        clearInterval(t);
      } else setCount(Math.floor(n * 10) / 10);
    }, 16);
    return () => clearInterval(t);
  }, [started, value]);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-value">
        {count}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-orbs">
        <span className="orb orb1" />
        <span className="orb orb2" />
        <span className="orb orb3" />
      </div>

      <div className="hero-content">
        <div className="hero-text reveal">
          <span className="greeting-badge">
            👋 Frontend Developer · React.js / TypeScript / Redux
          </span>
          <h1>
            Hi, I'm{" "}
            <span className="highlight">
              <Typewriter
                words={["Bikash Baliarsingh"]}
                loop={1}
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={800}
              />
            </span>
          </h1>
          <h2 className="subtitle">
            <Typewriter
              words={[
                "Frontend Developer",
                "React.js Specialist",
                "Redux & TypeScript Dev",
                "UI Engineer",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={40}
              delaySpeed={1800}
            />
          </h2>
          <p>
            <strong>2.5 years of experience</strong> building production-grade
            web apps at{" "}
            <strong className="accent">Acintyo Tech Innovations</strong> across{" "}
            <strong>Healthcare, B2B e-commerce & HRMS</strong> domains using
            React.js, TypeScript, Redux Toolkit, and RESTful APIs.
          </p>
          <div className="hero-buttons">
            <a href={resume} download className="btn primary">
              <FaDownload /> Download CV
            </a>
            <button className="btn outline" onClick={() => scrollTo("contact")}>
              Let's Talk
            </button>
          </div>
        </div>

        <div className="hero-image reveal">
          <div className="profile-ring">
            <img src={profileImg} alt="Bikash Baliarsingh" />
          </div>
        </div>
      </div>

      <div className="stats-bar">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
