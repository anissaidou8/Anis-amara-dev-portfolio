import "./Hero.css";
import { useTheme } from "../../contextTheme/Theme";

import { TypeAnimation } from "react-type-animation";

import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa";

function Hero() {
   
  const { t } = useTheme();
  return (
    
    
    <section className="hero" id="home">

      <div className="hero-left" >

        <p className="hello" data-aos="fade-right" data-aos-duration="500">{t.hero_title}</p>

        <h1 data-aos="fade-right" data-aos-duration="700">
          Anis <br /> Amara
        </h1>

        <h3 data-aos="fade-right" data-aos-duration="900">
          <TypeAnimation
            sequence={[
              "Full Stack MERN Web Developer",
              2000,

              "",
              500,

              "UI / UX Designer",

              2000,

              "",
              500,
              "React Developer",

              2000,
              "",
              500,
              "WordPress Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </h3>

        <p className="hero-description" data-aos="fade-right" data-aos-duration="1100">
         {t.hero_desc}
        </p>

        <div className="hero-buttons" data-aos="fade-right" data-aos-duration="1100">

          <a href="#contact" className="btn-dark">
            Hire Me
          </a>


        </div>

        <div className="socials" data-aos="fade-right" data-aos-duration="1100">

          <a href="#">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="#">
            <FaFacebook />
          </a>

          <a href="#">
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-right" data-aos="zoom-in">
        <div className="image-wrapper" >
          <img src="src/assets/header-section/image.png" alt="Anis Amara" />
        </div>

      </div>

    </section>
  );
}

export default Hero;