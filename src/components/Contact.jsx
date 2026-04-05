import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "emailjs-com";
import { FaEnvelope, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_kgn1ynd",   // 👈 tumhara service id (already screenshot me hai)
        "template_nsrdapt",  // 👈 yaha template id daalna
        form,
        "wRVJUCbCRTNCi91XL"    // 👈 yaha public key daalna
      )
      .then(
        () => {
          setSuccess(true);
          setForm({ name: "", email: "", message: "" });

          setTimeout(() => setSuccess(false), 3000);
        },
        () => {
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-heading-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">Get In Touch</h2>
        </motion.div>

        <div className="contact-box">
          <p className="contact-subtext">
            Send me a message and I’ll get back to you soon.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-grid">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="btn primary contact-btn">
              <FaPaperPlane />
              Send Message
            </button>

            {success && (
              <p className="success-message">
                ✅ Message sent successfully!
              </p>
            )}
          </form>

          <div className="contact-cards">
            <a href={`mailto:${portfolioData.contact.email}`} className="contact-card">
              <FaEnvelope /> {portfolioData.contact.email}
            </a>

            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;