import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div
          className="section-heading-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">About</p>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-text">{portfolioData.about}</p>

          <div className="about-highlights">
            <div className="about-item">
              <h3>1+ Year</h3>
              <p>Experience</p>
            </div>
            <div className="about-item">
              <h3>MCA</h3>
              <p>Completed</p>
            </div>
            <div className="about-item">
              <h3>React.js</h3>
              <p>Frontend Focus</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;