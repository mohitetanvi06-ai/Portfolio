import "./Certification.css";
import {
  FaAward,
  FaEye,
  FaDownload,
  FaCalendarAlt,
  FaBuilding,
} from "react-icons/fa";

function Certification() {
  return (
    <section id="certifications" className="certification">

      <div className="container">

        <div className="section-heading">
          <h5>My Achievements</h5>

          <h2>Certifications</h2>

          <p>
            Professional certifications and participation that enhanced my
            technical knowledge and practical skills.
          </p>
        </div>

        <div className="certificate-grid">

          {/* Certificate 1 */}

          <div className="certificate-card">

            <div className="certificate-icon">
              <FaAward />
            </div>

            <h3>React Development Course</h3>

            <h4>
              <FaBuilding />
              Infosys Springboard
            </h4>

            <p>
              Successfully completed the React Development course covering
              React fundamentals, components, hooks, routing and project
              development.
            </p>

            <div className="certificate-details">

              <span>
                <FaCalendarAlt />
                2026
              </span>

            </div>

            <div className="certificate-buttons">

              <a
                href="/certificates/infosys-react.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-btn view-btn"
              >
                <FaEye />
                View
              </a>

              <a
                href="/certificates/infosys-react.pdf"
                download
                className="cert-btn download-btn"
              >
                <FaDownload />
                Download
              </a>

            </div>

          </div>

          {/* Certificate 2 */}

          <div className="certificate-card">

            <div className="certificate-icon">
              <FaAward />
            </div>

            <h3>Internal Smart India Hackathon (SIH)</h3>

            <h4>
              <FaBuilding />
              College Internal Hackathon
            </h4>

            <p>
              Participated in the Internal Smart India Hackathon and worked
              collaboratively to design and develop an innovative solution
              for a real-world problem.
            </p>

            <div className="certificate-details">

              <span>
                <FaCalendarAlt />
                2026
              </span>

            </div>

            <div className="certificate-buttons">

              <a
                href="/certificates/internal-hackathon.pdf"
                target="_blank"
                rel="noreferrer"
                className="cert-btn view-btn"
              >
                <FaEye />
                View
              </a>

              <a
                href="/certificates/internal-hackathon.pdf"
                download
                className="cert-btn download-btn"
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

export default Certification;