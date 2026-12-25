import "./Projects.css";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

// import project1 from "../../assets/projects/project1.png";
// import project2 from "../../assets/projects/project2.png";
// import project3 from "../../assets/projects/project3.png";

const projects = [
  {
    // image: project1,
    title: "Travel Agency",
    // description:
    //   "",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "Travel Agency",
    demo: "https://travel-agency-travel-frontend.vercel.app/",
  },
  {
    // image: project2,
    title: "Portfolio Website",
    // description:
    //   "",
    tech: ["React", "CSS", "AOS", "Thilwind"],
    github: "#",
    demo: "#",
  },
  {
    // image: project3,
    title: "Not Yet",
    // description:
    //   "",
    tech: ["React", "Express", "MongoDB"],
    github: "#",
    demo: "#",
  },
  {
    // image: project3,
    title: "Not Yet",
    // description:
    //   "",
    tech: ["Html", "Css", "Java script"],
    github: "#",
    demo: "#",
  },
  {
    // image: project3,
    title: "Not Yet",
    // description:
    //   "",
    tech: ["Html", "Css", "Java script"],
    github: "#",
    demo: "#",
  },
  {
    // image: project3,
    title: "Not Yet",
    // description:
    //   "",
    tech: ["Html", "Css", "Java script"],
    github: "#",
    demo: "#",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-title" data-aos="fade-up">
        <span>MY WORK</span>
        <h2>Featured Projects</h2>
        <p>
          A collection of projects showcasing my passion for creating
          modern, responsive and interactive web applications.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <div
            className="project-card"
            key={index}
            data-aos="zoom-in-up"
            data-aos-delay={index * 150}
          >

            <div className="project-image">

              <img src={project.image} alt={project.title} />

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">

                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}

              </div>

              <div className="project-links">

                <a href={project.github}>
                  <FaGithub />
                  Github
                </a>

                <a href={project.demo}>
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;