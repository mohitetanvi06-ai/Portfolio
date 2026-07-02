import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import Project from "./components/Project/Project";
import Internship from "./components/Internship/Internship";
import Certification from "./components/Certification/Certification";
import Contact from "./components/Contact/Contact";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Project />
        <Internship />
        <Certification />
        <Contact />
      </main>
    </>
  );
}

export default App;