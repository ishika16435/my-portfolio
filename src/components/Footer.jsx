import { portfolioData } from "../data/portfolioData";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <h3>Ishika Gupta</h3>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <p>{portfolioData.contact.email}</p>

        <p className="copyright">
          © 2026 Ishika Gupta. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;