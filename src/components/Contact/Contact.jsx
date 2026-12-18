import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { TextField } from "@mui/material";
import "./Contact.scss";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-header reveal">
        <span className="section-tag">Get in touch</span>
        <h2 className="section-title">Contact Me</h2>
      </div>
      <div className="contact-container">
        <div className="contact-info reveal">
          <h3>Let's work together</h3>
          <p>Open to new opportunities, freelance projects, or a conversation about React, TypeScript, and frontend engineering.</p>
          <ul className="contact-list">
            <li>
              <a href="https://www.google.com/maps?q=Bangalore,India" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon"><FaMapMarkerAlt /></span>Bangalore, India
              </a>
            </li>
            <li>
              <a href="tel:+917894555416">
                <span className="contact-icon"><FaPhoneAlt /></span>+91 7894555416
              </a>
            </li>
            <li>
              <a href="mailto:bikashsingh2104@gmail.com">
                <span className="contact-icon"><FaEnvelope /></span>bikashsingh2104@gmail.com
              </a>
            </li>
          </ul>
          <div className="social-row">
            <a href="https://www.linkedin.com/in/bikashbaliarsingh" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
              <FaLinkedin /> LinkedIn
            </a>
            <a href="https://github.com/Bikash2104" target="_blank" rel="noopener noreferrer" className="social-btn github">
              <FaGithub /> GitHub
            </a>
          </div>
        </div>

        <form className="contact-form reveal">
          <h3>Send a Message</h3>
          <TextField variant="outlined" label="Your Name" fullWidth className="form-field" />
          <TextField variant="outlined" label="Your Email" type="email" fullWidth className="form-field" />
          <TextField variant="outlined" label="Your Message" multiline rows={4} fullWidth className="form-field" />
          <button type="submit" className="submit-btn">
            Send Message <FaEnvelope />
          </button>
        </form>
      </div>
    </section>
  );
}
