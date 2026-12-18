import { Icon } from "@iconify/react";
import { services } from "../../data";
import "./Services.scss";

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="section-header reveal">
        <span className="section-tag">What I do</span>
        <h2 className="section-title">Services & Expertise</h2>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <div
            className="service-card reveal"
            key={s.title}
            style={{ "--scolor": s.color, animationDelay: `${i * 0.08}s` }}
          >
            <div className="service-icon">
              <Icon icon={s.icon} width="30" />
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
