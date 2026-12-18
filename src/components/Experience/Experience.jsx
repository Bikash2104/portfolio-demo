import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { experience } from "../../data";
import "./Experience.scss";

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-header reveal">
        <span className="section-tag">My journey</span>
        <h2 className="section-title">Experience & Education</h2>
      </div>
      <div className="timeline">
        {experience.map((item, i) => (
          <div
            className={`timeline-item reveal ${item.type}`}
            key={i}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="timeline-dot">
              {item.type === "work" ? <FaBriefcase /> : <FaGraduationCap />}
            </div>
            <div className="timeline-card">
              <span className="timeline-period">{item.period}</span>
              <h3>{item.role}</h3>
              <span className="timeline-company">{item.company}</span>
              {item.points.length > 0 && (
                <ul>
                  {item.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
