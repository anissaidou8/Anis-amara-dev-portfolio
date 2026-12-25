import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-left">

          <h2>Anis Amara</h2>

          <p>
            Full Stack Web Developer passionate about creating
            modern, responsive and user-friendly web applications.
          </p>

        </div>

        {/* Center */}

        <div className="footer-center">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Right */}

        <div className="footer-right">

          <h3>Follow Me</h3>

          <div className="footer-social">

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

          </div>

         

        </div>

      </div>

      <div className="footer-bottom">

        © {new Date().getFullYear()} Anis Amara. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;