import React from "react";
import Profile from "./components/Profile";
import Pendidikan from "./components/Pendidikan";
import Skills from "./components/Skills";
import Experiences from "./components/Experiences";
import Views from "./components/views"; // Import komponen Views
import data from "./data/dataMahasiswa.json";

export default function App() {
  const profile = {
    photo: "/profile.jpg",
    name: "INTAN FAJAR SRININGSIH",
    title: "Fullstack Web Developer & UI/UX Designer | React & Django Enthusiast",
    studentId: "L200230153",
    department: "Teknik Informatika",
    year: "2023",
    location: "Surakarta, Jawa Tengah",
    bio: "Saya adalah mahasiswa Teknik Informatika yang antusias mengembangkan solusi digital yang efisien dan berdampak. Berpengalaman membangun aplikasi web dan sistem informasi berbasis PHP serta MySQL, dengan cara kerja analitis dan terstruktur.",
    linkedin: "https://www.linkedin.com/in/intan-fajar-14441b288",
    email: "mailto:intanfajar76@gmail.com",
    github: "https://github.com/0reeyoo",
  };

  return (
    <div className="container">
      <Profile profile={profile} />
      <Pendidikan />          {/* tampil di atas Skills */}
      <Skills skills={data.skills} />
      <Experiences experiences={data.experiences} />
    </div>
  );
}
