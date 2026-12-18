import { Icon } from "@iconify/react";
import { skillGroups } from "../../data";
import "./Skills.scss";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-header reveal">
        <span className="section-tag">What I work with</span>
        <h2 className="section-title">Skills & Technologies</h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group, gi) => (
          <div
            className="skill-card reveal"
            key={group.label}
            style={{ "--gcolor": group.accent, animationDelay: `${gi * 0.1}s` }}
          >
            <h3><Icon icon={group.icon} width="20" /> {group.label}</h3>
            <div className="icons">
              {group.skills.map((s, si) => (
                <div
                  className="icon-block"
                  key={s.label}
                  style={{ animationDelay: `${gi * 0.1 + si * 0.05}s` }}
                >
                  <Icon icon={s.icon} width="40" height="40" />
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
