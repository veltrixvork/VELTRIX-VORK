import { motion } from "framer-motion";
import "./Technologies.css";

const categories = [
  {
    number: "01",
    title: "Frontend",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Vite", "Framer Motion", "GSAP", "Lucide React"]
  },
  {
    number: "02",
    title: "Backend",
    technologies: ["Python", "Flask", "Java", "Spring Boot", "REST API"]
  },
  {
    number: "03",
    title: "Database",
    technologies: ["MySQL", "PostgreSQL", "Supabase"]
  },
  {
    number: "04",
    title: "Tools",
    technologies: ["GitHub", "VS Code", "Figma", "Vercel", "Postman"]
  }
];

function Technologies() {
  return (
    <section className="tech-section" id="technologies">
      <div className="tech-container">

        <motion.div
          className="tech-intro"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="tech-label">OUR TECHNOLOGY</span>

          <h2>
            The Tools Behind
            <br />
            <span>Our Innovation.</span>
          </h2>

          <p>
            We combine modern technologies and creative tools
            to transform ideas into powerful digital experiences.
          </p>

          <div className="tech-big-number">04</div>
          <span className="tech-caption">CORE TECHNOLOGY AREAS</span>
        </motion.div>

        <div className="tech-content">
          {categories.map((category, index) => (
            <motion.div
              className="tech-row"
              key={category.number}
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <span className="tech-row-number">
                {category.number}
              </span>

              <div className="tech-row-info">
                <h3>{category.title}</h3>

                <div className="tech-names">
                  {category.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <span className="tech-row-arrow">↗</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Technologies;