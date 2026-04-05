import { motion } from "framer-motion";
import { FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";

const roles = [
  "Frontend Developer",
  "React Developer",
  "UI Focused Developer",
];

const Hero = () => {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentRole.charAt(charIndex));
        setCharIndex((prev) => prev + 1);
      }, 80);

      return () => clearTimeout(timeout);
    } else {
      const pause = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1400);

      return () => clearTimeout(pause);
    }
  }, [charIndex, roleIndex]);

  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-tag">
            {text}
            <span className="typing-cursor">|</span>
          </p>

          <h1>
            Hi, I'm <span>{portfolioData.name}</span>
          </h1>

          <h2>{portfolioData.title}</h2>

          <p className="hero-desc">{portfolioData.intro}</p>

          <div className="hero-badges">
            <span>MCA Graduate</span>
            <span>React.js Developer</span>
            <span>Responsive UI</span>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn outline">Contact Me</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn outline">
              Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href={`mailto:${portfolioData.contact.email}`} aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="hero-image-card">
            <img src={profileImg} alt="Ishika Gupta" className="hero-image" />
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll Down">
        <FaArrowDown />
      </a>
    </section>
  );
};

export default Hero;