import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">

        <div className="section-heading">
          <h5>Get In Touch</h5>
          <h2>Contact Me</h2>
          <p>
            Feel free to reach out for internships, placements, freelance
            opportunities, or collaborations.
          </p>
        </div>

        <div className="contact-container">

          {/* Left Side */}

          <div className="contact-info">

            <h3>Let's Connect</h3>

            <div className="info-box">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>Email</h4>
                <p>mohitetanvi06@gmail.com</p>
              </div>
            </div>

            <div className="info-box">
              <FaPhoneAlt className="info-icon" />
              <div>
                <h4>Phone</h4>
                <p>+91 96237 19231</p>
              </div>
            </div>

            <div className="info-box">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h4>Location</h4>
                <p>Pune, Maharashtra</p>
              </div>
            </div>

            <div className="social-icons">

              <a
                href="https://github.com/mohitetanvi06-ai"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/tanvi-mohite-64217b338"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div className="contact-form">

            <form>

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                required
              ></textarea>

              <button type="submit">

                <FaPaperPlane />

                Send Message

              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;