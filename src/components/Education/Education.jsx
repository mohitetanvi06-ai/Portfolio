import "./Education.css";
import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section id="education" className="education">

      <div className="container">

        <div className="section-heading">
          <h5>My Academic Journey</h5>
          <h2>Education</h2>
          <p>
            My educational background and academic achievements.
          </p>
        </div>

        <div className="timeline">

          {/* BE */}

          <div className="timeline-item">

            <div className="timeline-icon">
              <FaGraduationCap />
            </div>

            <div className="timeline-content">

              <span>2022 - 2026</span>

              <h3>B.E. Computer Engineering</h3>

              <h4>Savitribai Phule Pune University</h4>

              {/* <h5>NESGI College of Engineering, Pune</h5> */}
              <p>
                CGPA: <strong>7.60/10 </strong> |  Final Year SGPA:<strong>9.25/10</strong>
              </p>

            </div>

          </div>

          {/* HSC */}

          <div className="timeline-item">

            <div className="timeline-icon">
              <FaGraduationCap />
            </div>

            <div className="timeline-content">

              <span>2021 - 2022</span>

              <h3>Higher Secondary Certificate (HSC)</h3>

              <h4>Maharashtra State Board</h4>

              <p>
                Percentage: <strong>74.33%</strong>
              </p>

            </div>

          </div>

          {/* SSC */}

          <div className="timeline-item">

            <div className="timeline-icon">
              <FaGraduationCap />
            </div>

            <div className="timeline-content">

              <span>2019 - 2020</span>

              <h3>Secondary School Certificate (SSC)</h3>

              <h4>Maharashtra State Board</h4>

              <p>
                Percentage: <strong>85.60%</strong>
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;