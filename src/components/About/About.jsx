import "./About.css";
import profile from "../../assets/images/profile.png";
import { FaDownload } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="about">
      <div className="container about-container">

        {/* Left Side - Profile Image */}
        <div className="about-image">
          <img src={profile} alt="Tanvi Mohite" />
        </div>

        {/* Right Side - About Content */}
        <div className="about-content">

          <h5>Get To Know Me</h5>

          <h2>About Me</h2>

          <h3>Computer Engineering Student & React Developer</h3>

          <p>
            Hello! I'm <strong>Tanvi Mohite</strong>, a passionate Computer
            Engineering student with a strong interest in Frontend Web
            Development. I enjoy creating responsive, user-friendly, and
            modern web applications using React.js, JavaScript, Bootstrap,
            HTML, CSS, and MySQL.
          </p>

          <p>
            My goal is to become a Full Stack Web Developer and contribute to
            innovative software solutions while continuously improving my
            technical and problem-solving skills.
          </p>

          <div className="about-info">

            <div>
              <span>Name :</span>
              <p>Tanvi Mohite</p>
            </div>

            <div>
              <span>Degree :</span>
              <p>B.E. Computer Engineering</p>
            </div>

            <div>
              <span>Email :</span>
              <p>mohitetanvi06@gmail.com.com</p>
            </div>

            <div>
              <span>Location :</span>
              <p>Pune, Maharashtra</p>
            </div>

            <div>
              <span>Languages :</span>
              <p>English, Hindi, Marathi</p>
            </div>

          </div>

          {/* <a
            href="/resume.pdf"
            download
            className="about-btn"
          >
            <FaDownload />
            <span>Download Resume</span>
          </a> */}

        </div>

      </div>
    </section>
  );
}

export default About;