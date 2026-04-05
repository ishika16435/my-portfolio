import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certifications",
  "contact",
];

const Navbar = ({ theme, toggleTheme }) => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            setActiveSection(sectionId);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-content">
        <h2 className="logo">Ishika.</h2>

        <nav className={open ? "nav-links active" : "nav-links"}>
          <a href="#home" className={activeSection === "home" ? "active-link" : ""} onClick={closeMenu}>Home</a>
          <a href="#about" className={activeSection === "about" ? "active-link" : ""} onClick={closeMenu}>About</a>
          <a href="#skills" className={activeSection === "skills" ? "active-link" : ""} onClick={closeMenu}>Skills</a>
          <a href="#projects" className={activeSection === "projects" ? "active-link" : ""} onClick={closeMenu}>Projects</a>
          <a href="#experience" className={activeSection === "experience" ? "active-link" : ""} onClick={closeMenu}>Experience</a>
          <a href="#education" className={activeSection === "education" ? "active-link" : ""} onClick={closeMenu}>Education</a>
          <a href="#certifications" className={activeSection === "certifications" ? "active-link" : ""} onClick={closeMenu}>Certifications</a>
          <a href="#contact" className={activeSection === "contact" ? "active-link" : ""} onClick={closeMenu}>Contact</a>
        </nav>

        <div className="nav-right">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <div className="menu-icon" onClick={() => setOpen(!open)}>
            {open ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;