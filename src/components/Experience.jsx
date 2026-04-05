import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const Experience = () => {
  return (
    <section id="experience" className="section alt-section">
      <div className="container">
        <motion.div
          className="section-heading-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        <div className="timeline">
          {portfolioData.experience.map((item, index) => (
            <motion.div
              className="timeline-item"
              key={index}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
            >
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <span>{item.duration}</span>

              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;