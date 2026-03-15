import { useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Online");

  const profile = {
    name: "G.Neha Chowdary",
    role: "Web Developer",
    age: 18,
    bio: "Designing elegant interfaces with scalable front-end architecture.",
    skills: ["React", "Java", "HTML", "CSS", "UI Design"],
    hobbies: ["Coding", "Reading", "Music"],
    linkedin: "https://www.linkedin.com",
    github: "https://github.com"
  };

  return (
    <div className="dashboard">
      <div className="profile-card">
        <div className="glow"></div>

        <div className="avatar">SP</div>

        <h2>{profile.name}</h2>
        <p className="role">{profile.role}</p>
        <p className="bio">{profile.bio}</p>

        <span className={`status ${status === "Online" ? "online" : "offline"}`}>
          {status}
        </span>

        <div className="info">
          <p><strong>Age:</strong> {profile.age}</p>
          <p><strong>Hobbies:</strong> {profile.hobbies.join(", ")}</p>
        </div>

        <div className="skills">
          {profile.skills.map((skill, i) => (
            <span key={i} className="skill">{skill}</span>
          ))}
        </div>

        <div className="links">
          <a href={profile.linkedin} target="_blank">LinkedIn</a>
          <a href={profile.github} target="_blank">GitHub</a>
        </div>

        <button
          onClick={() =>
            setStatus(status === "Online" ? "Offline" : "Online")
          }
        >
          Toggle Status
        </button>
      </div>
    </div>
  );
}

export default App;



