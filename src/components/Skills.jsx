import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function Skills({ skills = [] }) {
  const [showAll, setShowAll] = useState(false);
  const initialCount = 4;
  const displayedSkills = showAll ? skills : skills.slice(0, initialCount);

  return (
    <section className="card skills-section">
      <h2>Skills & Expertise</h2>

      <div className="skills-grid">
        {displayedSkills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-header">
              <img
                src={skill.icon || ""}
                alt={skill.name || "No Name"}
                className="skill-icon"
              />
              <div className="skill-info">
                <h3>{skill.name || "No Name"}</h3>
                <p>{skill.experience || "-"}</p>
              </div>
              <span className="badge">{skill.category || "Main"}</span>
            </div>

            <div className="skill-level">{skill.levelText || "-"}</div>

            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${skill.percent || 0}%` }}
              ></div>
            </div>

            <div className="percent">{skill.percent || 0}%</div>
          </div>
        ))}
      </div>

      {/* TOMBOL HANYA IKON PANAH */}
      {skills.length > initialCount && (
        <div style={{ textAlign: "center", marginTop: "15px" }}>
          <button
            onClick={() => setShowAll(!showAll)}
            style={{
              cursor: "pointer",
              border: "none",
              background: "transparent",
              fontSize: "24px",
            }}
          >
            {showAll ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>
      )}
    </section>
  );
}
