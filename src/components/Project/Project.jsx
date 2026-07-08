import "./Project.css";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
} from "react-icons/fa";

function Project() {
  return (
    <section id="projects" className="projects">
      <div className="container">

        <div className="section-heading">
          <h5>My Recent Work</h5>
          <h2>Projects</h2>
          <p>
            Here are some of my academic and personal projects.
          </p>
        </div>

        <div className="project-grid">

          {/* Project 1 */}

          <div className="project-card">

            <div className="project-icon">
              <FaReact />
            </div>

            <h3>Personal Finance Dashboard</h3>

            <p>
              Developed a responsive Personal Finance Dashboard that enables users to track income, expenses, savings, and budgets with interactive charts and real-time financial insights.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Chart.js</span>
              <span>React Context API</span>
              <span>Local Storage</span>
            </div>

            <div className="project-buttons">

              <a
                href="https://github.com/mohitetanvi06-ai/personal-finance-dashboard"
                target="_blank"
                rel="noreferrer"
                className="project-btn github-btn"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://personal-finance-dashboard-peach.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="project-btn demo-btn"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

            </div>

          </div>

          {/* Project 2 */}

          <div className="project-card">

            <div className="project-icon">
              <FaReact />
            </div>

            <h3>Weather Dashboard</h3>

            <p>
              Developed a responsive Weather Dashboard that provides real-time weather updates, forecasts, and key weather metrics for any location using a weather API, with an intuitive and user-friendly interface.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>OpenWeatherMap API</span>
              <span>HTTP Client: Axios</span>
              <span>JavaScript</span>
            </div>

            <div className="project-buttons">

              <a
                href="https://github.com/mohitetanvi06-ai/Weather-Dashboard"
                target="_blank"
                rel="noreferrer"
                className="project-btn github-btn"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://weather-dashboard-app-liart.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="project-btn demo-btn"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

            </div>

          </div>

          {/* Project 3 */}

          <div className="project-card">

            <div className="project-icon">
              <FaReact />
            </div>

            <h3>Food Recipe Finder</h3>

            <p>
              A modern and responsive web application that helps users discover recipes from around the world. Users can search recipes by name, browse categories, view detailed cooking instructions, and save their favorite recipes for quick access. The application integrates a live recipe API to provide real-time data and offers a clean, user-friendly interface with dark mode support for an enhanced user experience..
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Bootstrap</span>
              <span>JavaScript</span>
              <span>Axios</span>
              <span>Context API</span>
            <span>TheMealDB API</span>
            </div>

            <div className="project-buttons">

              <a
                href="https://github.com/mohitetanvi06-ai/food-recipe-finder"
                target="_blank"
                rel="noreferrer"
                className="project-btn github-btn"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://food-recipe-finder-gamma.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="project-btn demo-btn"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Project;