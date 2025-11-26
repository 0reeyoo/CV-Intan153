import React from "react";

export default function Experiences() {
  const experiences = [
    {
      icon: "🤖",
      title: "Anggota Ekstrakurikuler Robotika",
      type: "organization",
      company: "Ekstrakurikuler Robotika UMS",
      period: "2017 – 2020",
      desc: "Aktif mengikuti kegiatan robotika, merakit robot, mempelajari sensor, dan mengikuti berbagai workshop teknologi.",
      tags: ["Robotics", "Arduino", "Teamwork"]
    },
    {
      icon: "🎨",
      title: "UI/UX Bootcamp Participant",
      type: "course",
      company: "Bimbing",
      period: "4 Days Program",
      desc: "Mengikuti bootcamp intensif UI/UX selama 4 hari di Bimbing, mempelajari dasar user interface, user experience, wireframing, dan pembuatan prototipe.",
      tags: ["UI/UX", "Figma", "Design Thinking"]
    },
    {
      icon: "🌐",
      title: "Responsive Web Design Certification",
      type: "course",
      company: "freeCodeCamp",
      period: "Agustus 2025",
      desc: "Menyelesaikan sertifikasi Responsive Web Design dari freeCodeCamp.",
      tags: ["HTML", "CSS", "Responsive Design"]
    }
  ];

  return (
    <section className="exp-section">
      <div className="card">
        <h2>Experience</h2>

        {experiences.map((exp, i) => (
          <div key={i} className="exp-card">
            <div className="exp-icon">{exp.icon}</div>

            <div>
              <div className="exp-header">
                <h3>{exp.title}</h3>

                {/* BADGE */}
                <span className={`exp-badge badge-${exp.type}`}>
                  {exp.type}
                </span>
              </div>

              <div className="exp-company">{exp.company}</div>
              <div className="exp-period">{exp.period}</div>
              <div className="exp-desc">{exp.desc}</div>

              <div className="exp-tags">
                {exp.tags.map((tag, t) => (
                  <span key={t} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
