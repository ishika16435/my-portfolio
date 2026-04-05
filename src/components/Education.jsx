import { motion } from "framer-motion";

const Education = () => {
  return (
    <section id="education" className="section alt-section">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-label">Education</p>
          <h2 className="section-title">My Education</h2>
        </div>

        <div className="education-grid">
          <motion.div className="edu-card">
            <h3>MCA</h3>
            <p>2023 – 2025</p>
            <span>Kalka Institute of Engineering Technology</span>
          </motion.div>

          <motion.div className="edu-card">
            <h3>BCA</h3>
            <p>2020 – 2023</p>
            <span>Delhi Institute of Engineering Technology</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;