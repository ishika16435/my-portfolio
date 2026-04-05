import { motion } from "framer-motion";

const certifications = [
  {
    title: "Basics of JavaScript Programming",
    issuer: "OpenWeaver",
  },
  {
    title: "Full Stack Web Development Internship Program",
    issuer: "Edureka",
  },
  {
    title: "MCA Completed",
    issuer: "Academic Achievement",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-heading-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Certifications</p>
          <h2 className="section-title">Learning & Achievements</h2>
        </motion.div>

        <div className="certification-grid">
          {certifications.map((item, index) => (
            <motion.div
              className="certification-card"
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="cert-badge">0{index + 1}</div>
              <h3>{item.title}</h3>
              <p>{item.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;