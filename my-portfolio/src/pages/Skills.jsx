import "./Skills.css";
import {FaCode} from "react-icons/fa"
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaGitAlt,
  FaWordpress,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,


} from "react-icons/si";

function Skills() {

  const skills = [
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3Alt />, name: "CSS3" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaReact />, name: "React" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiExpress />, name: "Express.js" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <FaBootstrap />, name: "Bootstrap" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <FaWordpress />, name: "WordPress" },
    { icon: <FaCode />, name: "VS Code" },
  ];

  return (
    <section id="skills" className="skills">

      <div className="skills-title" data-aos="fade-up">
        <span>MY SKILLS</span>

        <h2>Technologies I Use</h2>

        <p>
          I build modern, responsive and scalable web applications
          using the latest technologies and best development practices.
        </p>
      </div>

      {/* Slider 1 */}

      <div className="slider">

        <div className="slide-track">

          {[...skills, ...skills].map((skill, index) => (

            <div className="skill-card" key={index}>

              <div className="icon">{skill.icon}</div>

              <h4>{skill.name}</h4>

            </div>

          ))}

        </div>

      </div>

      {/* Slider 2 */}

      <div className="slider reverse">

        <div className="slide-track">

          {[...skills, ...skills].map((skill, index) => (

            <div className="skill-card" key={index}>

              <div className="icon">{skill.icon}</div>

              <h4>{skill.name}</h4>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;