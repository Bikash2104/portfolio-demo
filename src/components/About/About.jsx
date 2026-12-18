import { Icon } from "@iconify/react";
import "./About.scss";

const highlights = [
  { icon: "mdi:code-braces",        label: "Component Architecture" },
  { icon: "mdi:translate",          label: "i18n / Localization" },
  { icon: "mdi:map-marker-outline", label: "Google Maps Integration" },
  { icon: "mdi:shield-lock-outline",label: "Auth & RBAC" },
  { icon: "mdi:chart-bar",          label: "Data-heavy Dashboards" },
  { icon: "mdi:responsive",         label: "Responsive & Mobile-first" },
];

const badges = ["React.js", "TypeScript", "Redux Toolkit", "MUI", "Tailwind CSS", "Next.js", "Node.js", "MongoDB"];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-header reveal">
        <span className="section-tag">Who I am</span>
        <h2 className="section-title">About Me</h2>
      </div>
      <div className="about-container">
        <div className="about-visual reveal">
          <Icon icon="vscode-icons:file-type-reactjs" width="220" height="220" className="react-icon-spin" />
          <div className="about-tech-badges">
            {badges.map((t) => <span className="tech-badge" key={t}>{t}</span>)}
          </div>
        </div>
        <div className="about-content reveal">
          <p>
            I'm a <strong>Frontend Developer</strong> with <strong>2.5 years of professional experience</strong> at{" "}
            <strong className="accent">Acintyo Tech Innovations Pvt. Ltd.</strong>, building production-grade
            web applications with <strong>React.js, TypeScript, and Redux Toolkit</strong>.
          </p>
          <p>
            I've shipped across three domains — <strong>B2B e-commerce (AGGREKART)</strong>,{" "}
            <strong>Healthcare & Pharma (LocalSupplier)</strong>, and <strong>HRMS (HRM Suite)</strong> —
            working on Google Maps integrations, Razorpay payments, complex role-based dashboards,
            and multi-language support.
          </p>
          <p>
            I focus on <strong>reusable component architecture</strong>, scalable state management, and
            clean UX. I hold an <strong>MCA from BPUT</strong> and also have working knowledge of
            Node.js, Express.js, and MongoDB.
          </p>
          <div className="about-highlights">
            {highlights.map((h) => (
              <div className="highlight-item" key={h.label}>
                <Icon icon={h.icon} width="18" /> {h.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
