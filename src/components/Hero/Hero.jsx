import "./Hero.css";
import profile from "../../assets/images/profile.png";
import resume from "../../assets/resume.pdf";

import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import Typed from "typed.js";
import { useEffect, useRef } from "react";

function Hero() {

    const typedRef = useRef(null);

    useEffect(() => {

        const typed = new Typed(typedRef.current, {

            strings: [
                "Frontend Developer",
                "Computer Engineering Student",
                "Web Developer"
            ],

            typeSpeed: 60,
            backSpeed: 40,
            loop: true

        });

        return () => typed.destroy();

    }, []);

    return (

        <section id="home" className="hero">

            <div className="container">

                <div className="row align-items-center">

                    {/* Left Side */}

                    <div className="col-lg-6 hero-content">

                        <p className="intro">

                            Hello, I'm

                        </p>

                        <h1>

                            Tanvi <span>Mohite</span>

                        </h1>

                        <h2>

                            <span ref={typedRef}></span>

                        </h2>

                        <p className="description">

                            Passionate Computer Engineering student with
                            hands-on experience in React.js, JavaScript,
                            Bootstrap and MySQL.
                            I enjoy building modern, responsive and
                            user-friendly web applications.

                        </p>

                        <div className="hero-buttons">

                            <a
                                href={resume}
                                download
                                className="btn btn-info"
                            >

                                <FaDownload />

                                Download Resume

                            </a>

                            <a
                                href="https://github.com/mohitetanvi06-ai"
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline-light"
                            >

                                <FaGithub />

                                GitHub

                            </a>

                            <a
                                href="https://www.linkedin.com/in/tanvi-mohite-64217b338"
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
                            >

                                <FaLinkedin />

                                LinkedIn

                            </a>

                        </div>

                    </div>

                    {/* Right Side */}

                    <div className="col-lg-6 text-center">

                        <div className="image-box">

                            <img
                                src={profile}
                                alt="profile"
                            />

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Hero;

