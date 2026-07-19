import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="skills">

      <div className="container">

        <div className="section-heading">
          <h5>My Expertise</h5>
          <h2>Skills</h2>
          <p>
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Programming Languages */}

        <div className="skill-category">

          <h3>Programming Languages</h3>

          <div className="skill-grid">

            <div className="skill-card">Java</div>
            <div className="skill-card">HTML5</div>
            <div className="skill-card">CSS3</div>
            <div className="skill-card">JavaScript</div>

          </div>

        </div>

        {/* Frameworks */}

        <div className="skill-category">

          <h3>Frameworks & Libraries</h3>

          <div className="skill-grid">

            <div className="skill-card">React.js</div>
            <div className="skill-card">Bootstrap5</div>
            <div className="skill-card">Chart.js</div>
            <div className="skill-card">Axios</div>

          </div>

        </div>

        {/* Database */}

        <div className="skill-category">

          <h3>Database</h3>

          <div className="skill-grid">

            <div className="skill-card">MySQL</div>
            <div className="skill-card">MongoDB</div>

          </div>

        </div>

        {/* Tools */}

        <div className="skill-category">

          <h3>Tools & Platforms</h3>

          <div className="skill-grid">

            <div className="skill-card">Git</div>
            <div className="skill-card">GitHub</div>
            <div className="skill-card">VS Code</div>
            <div className="skill-card">Eclipse</div>

          </div>

        </div>

        {/* Concepts */}

        <div className="skill-category">

          <h3>Core Concepts</h3>

          <div className="skill-grid">

            <div className="skill-card">OOP</div>
            <div className="skill-card">DBMS</div>
            <div className="skill-card">Responsive Design</div>
            <div className="skill-card">REST API</div>
           

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;