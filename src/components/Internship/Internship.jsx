import "./Internship.css";
import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaEye,
  FaDownload,
} from "react-icons/fa";

function Internship() {
  return (
    <section id="internship" className="internship">

      <div className="container">

        <div className="section-heading">
          <h5>Professional Experience</h5>

          <h2>Internships</h2>

          <p>
            My internship experiences helped me enhance my frontend
            development skills by working on real-world projects.
          </p>
        </div>

        {/* Internship 1 */}

        <div className="internship-card">

          <div className="internship-icon">
            <FaBriefcase />
          </div>

          <div className="internship-content">

            <h3>Frontend Web Development Intern</h3>

            <h4>One IT Solutions</h4>

            <div className="internship-details">

              <span>
                <FaCalendarAlt />
                Jan 2025 – Feb 2025
              </span>

              <span>
                <FaMapMarkerAlt />
                Offline -Online
              </span>

            </div>

            <p>• Developed responsive web pages using React.js.</p>

            <p>• Built reusable UI components.</p>

            <p>• Worked with HTML, CSS, JavaScript and Bootstrap.</p>

            <p>• Collaborated on real-world frontend projects.</p>

            <div className="internship-buttons">

              <a
                href="/certificates/one-it-solutions.pdf"
                target="_blank"
                rel="noreferrer"
                className="intern-btn view-btn"
              >
                <FaEye />
                View Certificate
              </a>

              <a
                href="/certificates/one-it-solutions.pdf"
                download
                className="intern-btn download-btn"
              >
                <FaDownload />
                Download
              </a>

            </div>

          </div>

        </div>

        {/* Internship 2 */}

        <div className="internship-card">

          <div className="internship-icon">
            <FaBriefcase />
          </div>

          <div className="internship-content">

            <h3>Frontend Web Development Intern</h3>

            <h4>Hackveda Solutions</h4>

            <div className="internship-details">

              <span>
                <FaCalendarAlt />
                March 2026 – May 2026
              </span>

              <span>
                <FaMapMarkerAlt />
                Online
              </span>

            </div>

            <p>• Designed responsive web applications using React.js.</p>

            <p>• Integrated APIs and improved application performance.</p>

            <p>• Followed modern UI/UX practices.</p>

            <p>• Successfully completed internship tasks and projects.</p>

            <div className="internship-buttons">

              <a
                href="/certificates/hackveda.pdf"
                target="_blank"
                rel="noreferrer"
                className="intern-btn view-btn"
              >
                <FaEye />
                View Certificate
              </a>

              <a
                href="/certificates/hackveda.pdf"
                download
                className="intern-btn download-btn"
              >
                <FaDownload />
                Download
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Internship;