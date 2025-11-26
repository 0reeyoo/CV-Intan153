import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Profile({ profile }) {
  const [views, setViews] = useState(0);

  useEffect(() => {
    // Ambil jumlah view sebelumnya dari localStorage
    const savedViews = parseInt(localStorage.getItem("totalViews")) || 0;

    // Tambah 1 setiap load
    const newViews = savedViews + 1;
    localStorage.setItem("totalViews", newViews);

    setViews(newViews);
  }, []);

  return (
    <section
      className="card profile-card"
      style={{ display: "flex", gap: "20px", padding: "20px" }}
    >
      {/* LEFT SECTION: PHOTO */}
      <div className="profile-left">
        <img
          src={profile.photo}
          alt={`${profile.name} avatar`}
          className="avatar"
          style={{ width: "150px", borderRadius: "10px" }}
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="profile-right" style={{ flex: 1 }}>
        <h1 className="name">{profile.name}</h1>
        <p className="subtitle">{profile.title}</p>

        <div
          className="meta"
          style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
        >
          <span className="badge">ID: {profile.studentId}</span>
          <span className="badge">{profile.department}</span>
          <span className="badge">Angkatan {profile.year}</span>
        </div>

        <p className="location">
          {profile.location} · {views} views
        </p>

        <p className="bio">{profile.bio}</p>

        {/* SOCIAL ICONS */}
        <div
          className="social-icons"
          style={{ display: "flex", gap: "15px", marginTop: "15px" }}
        >
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin size={28} color="#0077b5" />
            </a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`}>
              <MdEmail size={28} color="#c71610" />
            </a>
          )}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub size={28} />
            </a>
          )}
        </div>

        {/* EXPERIENCE SECTION */}
        {profile.experience && profile.experience.length > 0 && (
          <div
            className="experience-section"
            style={{
              marginTop: "25px",
              padding: "15px",
              border: "1px solid #d3d3d3ff",
              borderRadius: "10px",
              background: "#bdbdbdff",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>Experience</h3>

            <ul style={{ paddingLeft: "20px", margin: 0 }}>
              {profile.experience.map((exp, idx) => (
                <li key={idx} style={{ marginBottom: "8px" }}>
                  <strong>{exp.role}</strong> — {exp.company}
                  <div style={{ fontSize: "14px", color: "#666" }}>
                    {exp.year}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
