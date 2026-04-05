import { motion } from "framer-motion";

const data = [
  "Clean & Responsive UI",
  "Reusable Components",
  "Fast Learner",
  "Modern React Development",
];

const WhyHireMe = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-label">Why Me</p>
          <h2 className="section-title">Why Hire Me</h2>
        </div>

        <div className="why-grid">
          {data.map((item, i) => (
            <motion.div key={i} className="why-card">
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;