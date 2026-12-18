import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Projects.css";

const projects = [
  {
  number: "01",
  name: "CareNova",
  category: "Healthcare Website",
  description:
    "A modern healthcare website designed to deliver a smooth browsing experience, present clinic information and make healthcare services easier to explore.",
  status: "COMPLETED",
  link: "https://carenova-clinic.vercel.app/",
  className: "carenova"
  },

  {
    number: "02",
    name: "FoodieHub",
    category: "Restaurant Website",
    description:
      "A modern restaurant website featuring an interactive menu, shopping cart, reservations and order management.",
    status: "COMPLETED",
    link: "https://foodiehub-beta-gold.vercel.app/",
    className: "foodiehub"
  },

  {
  number: "03",
  name: "UI/UX Design",
  category: "UI/UX Design Project",
  description:
    "A creative UI/UX design project focused on visual presentation, thoughtful layouts and user-friendly digital experiences.",
  status: "COMPLETED",
  link: "https://go.fliplink.me/view/D089B6E5-0720-4444-B137-AD1AB893CF4F",
  className: "uiux-design"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="projects-label">OUR PORTFOLIO</span>

          <h2>
            Ideas Into <span>Reality.</span>
          </h2>

          <p>
            Explore some of our work, where creativity,
            technology and thoughtful development come together.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className={`project-item ${project.className}`}
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="project-visual">
                <span className="project-visual-number">
                  {project.number}
                </span>

                <div className="project-visual-content">
                  <span>{project.status}</span>
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>

                <span className="project-visual-decoration">
                  {project.number}
                </span>
              </div>

              <div className="project-details">
                <div>
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Explore Project
                    <ArrowUpRight size={19} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;