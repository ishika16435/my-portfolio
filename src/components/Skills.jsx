import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const Skills = () => {
  return (
    <section id="skills" className="section alt-section">
      <div className="container">
        <motion.div
          className="section-heading-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title">My Skills</h2>
        </motion.div>

        <motion.div
          className="skills-grid"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {portfolioData.skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </motion.div>

        <div className="tools-wrap">
          <h3 className="tools-title">AI Tools</h3>
          <div className="skills-grid small-grid">
            {portfolioData.aiTools.map((tool, index) => (
              <div className="skill-card" key={index}>
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;