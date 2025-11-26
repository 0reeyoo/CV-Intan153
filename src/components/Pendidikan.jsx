import React from "react";

export default function Pendidikan() {
  return (
    <section className="card skills-section">
      <h2>Pendidikan</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <div className="skill-header" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="skill-icon pendidikan-icon" style={{ fontSize: "2rem" }}>🏫</span>
            <div className="skill-info">
              <h3>Universitas Muhammadiyah Surakarta</h3>
              <p>Teknik Informatika</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
