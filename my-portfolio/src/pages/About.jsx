import "./About.css";
// import aboutImage from "../../assets/about.png";

import {
  FaAward,
  FaFolderOpen,
  FaLaptopCode,
  FaLightbulb,
  FaDownload,
  FaCheckCircle,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">

      <div className="section-header" data-aos="fade-up">
        <span>GET TO KNOW ME</span>
        <h2>About Me</h2>
      </div>

      <div className="about-container">

        {/* Image */}

        <div className="about-image" data-aos="fade-right">

          <div className="image-bg"></div>

          <div className="dots"></div>

          <img src="src/assets/header-section/aboutsection/about.png" alt="Anis Amara" />

        </div>

        {/* Content */}

        <div className="about-content" data-aos="fade-left">

          <span className="small-title">
            Hello There 👋
          </span>

          <h3>
            I'm <span>Anis Amara</span>
          </h3>

          <h4>
            MERN Stack Web Developer
          </h4>

          <p>
            I’m a passionate Full Stack Web Developer who enjoys
            transforming ideas into modern, responsive and
            user-friendly web applications.

            I focus on creating clean interfaces, writing
            maintainable code and delivering fast,
            scalable and engaging digital experiences.

            My goal is to continuously improve my skills,
            learn new technologies and build projects that
            make a real impact.
          </p>

          <div className="about-list">

            <div>
              <FaCheckCircle />
              Clean & Maintainable Code
            </div>

            <div>
              <FaCheckCircle />
              Responsive Web Design
            </div>

            <div>
              <FaCheckCircle />
              Modern UI / UX
            </div>

           

            <div>
              <FaCheckCircle />
              WordPress Development
            </div>

           

          </div>

          

        </div>

      </div>

      {/* Cards */}

      <div className="about-cards">

        <div
          className="card"
          data-aos="zoom-in"
          data-aos-delay="100"
        >

          <FaAward />

          <h3>1+</h3>

          <p>Years of Learning</p>

        </div>

        <div
          className="card"
          data-aos="zoom-in"
          data-aos-delay="200"
        >

          <FaFolderOpen />

          <h3>6+</h3>

          <p>Personal Projects</p>

        </div>

        <div
          className="card"
          data-aos="zoom-in"
          data-aos-delay="300"
        >

          <FaLaptopCode />

          <h3>100%</h3>

          <p>Responsive Websites</p>

        </div>

        <div
          className="card"
          data-aos="zoom-in"
          data-aos-delay="400"
        >

          <FaLightbulb />

          <h3>Always</h3>

          <p>Learning New Technologies</p>

        </div>

      </div>

    </section>
  );
}

export default About;