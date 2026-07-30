import { useState } from "react";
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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle, submitting, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://formsubmit.co/ajax/mohitetanvi06@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Subject: formData.subject,
          Message: formData.message,
          _subject: `New Portfolio Message: ${formData.subject}`
        }),
      });

      const data = await response.json();
      if (response.ok || data.success === "true") {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setStatus("error");
    }
  };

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

            {status === "success" && (
              <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
                <div>
                  <strong>Success!</strong> Your message has been sent. Please check your inbox for a verification email if this is your first time.
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                <div>
                  <strong>Error!</strong> Failed to send the message. Please try again.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                disabled={status === "submitting"}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                disabled={status === "submitting"}
              />

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                disabled={status === "submitting"}
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                placeholder="Your Message"
                required
                disabled={status === "submitting"}
              ></textarea>

              <button type="submit" disabled={status === "submitting"}>

                <FaPaperPlane />

                {status === "submitting" ? "Sending..." : "Send Message"}

              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;