// import { useState } from "react";
// import { Container, Navbar, Nav } from "react-bootstrap";
// import { Link } from "react-scroll";
// import { FaBars, FaTimes } from "react-icons/fa";

// import "./Navbar.css";

// function Navigation() {

//   const [expand, setExpand] = useState(false);

//   return (

//     <Navbar
//       expand="lg"
//       fixed="top"
//       expanded={expand}
//       className="custom-navbar"
//     >

//       <Container>

//         <Navbar.Brand href="#home" className="logo">

//           Tanvi<span>.</span>

//         </Navbar.Brand>

//         <Navbar.Toggle
//           aria-controls="basic-navbar-nav"
//           onClick={() => setExpand(!expand)}
//         >
//           {expand ? <FaTimes color="white"/> : <FaBars color="white"/>}
//         </Navbar.Toggle>

//         <Navbar.Collapse id="basic-navbar-nav">

//           <Nav className="ms-auto">

//             <Link
//               to="home"
//               spy={true}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="nav-link"
//             >
//               Home
//             </Link>

//             <Link
//               to="about"
//               spy={true}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="nav-link"
//             >
//               About
//             </Link>

//             <Link
//               to="skills"
//               spy={true}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="nav-link"
//             >
//               Skills
//             </Link>

//             <Link
//               to="education"
//               spy={true}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="nav-link"
//             >
//               Education
//             </Link>

//             <Link
//               to="projects"
//               spy={true}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="nav-link"
//             >
//               Projects
//             </Link>

//             <Link
//               to="contact"
//               spy={true}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="nav-link"
//             >
//               Contact
//             </Link>

//           </Nav>

//         </Navbar.Collapse>

//       </Container>

//     </Navbar>

//   );
// }

// export default Navigation;

import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">

      <div className="container navbar-container">

        {/* Logo */}

        <div className="logo">
          Tanvi<span>.</span>
        </div>

        {/* Desktop Menu */}

        <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

          <Link
            to="home"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="about"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            About
          </Link>

          <Link
            to="skills"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Skills
          </Link>

          <Link
            to="education"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Education
          </Link>

          <Link
            to="projects"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Projects
          </Link>

          <Link
            to="internship"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Internship
          </Link>

          <Link
            to="certifications"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Certifications
          </Link>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="active-link"
            onClick={closeMenu}
          >
            Contact
          </Link>

        </nav>

        {/* Mobile Menu Icon */}

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

    </header>
  );
}

export default Navbar;