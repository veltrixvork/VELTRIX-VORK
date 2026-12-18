import { motion } from "framer-motion";
import {
  Palette,
  Monitor,
  Code2,
  TrendingUp,
  ArrowUpRight
} from "lucide-react";
import "./Services.css";

const services = [
  {
    number: "01",
    icon: Palette,
    title: "UI/UX & Creative Design",
    description:
      "We create engaging user interfaces and visual designs that communicate your brand identity through thoughtful creativity.",
    tags: ["UI/UX Design", "Logo Design", "Figma Design", "Prototyping", "Posters", "Video Editing", "Design Systems", "Responsive Design"]
  },
  {
    number: "02",
    icon: Monitor,
    title: "Frontend Development",
    description:
      "We build responsive, interactive and visually engaging websites that deliver smooth experiences across devices.",
    tags: ["HTML", "CSS", "JavaScript", "React", "React.js", "Framer Motion", "Responsive Design"]
  },
  {
    number: "03",
    icon: Code2,
    title: "Backend & Full-Stack Development",
    description:
      "We develop reliable backend systems and complete web applications with practical functionality and database integration.",
    tags: ["Python", "Flask", "Java", "PostgreSQL", "MySQL", "REST API Development", "Database Integration"]
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "We help brands build their digital presence through strategic content, social media marketing and creative campaigns.",
    tags: ["Social Media Management", "Content Strategy", "Brand Promotion", "Campaigns"]
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <motion.div
          className="services-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="services-label">WHAT WE OFFER</span>

          <h2>
            Our Services <br />
            <span>Solutions Built Around Your Vision.</span>
          </h2>

          <p>
            From creative design to full-stack development and digital
            marketing, we bring the right skills together to build
            meaningful digital experiences.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>

                  <div className="service-icon">
                    <Icon size={27} />
                  </div>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="service-arrow">
                  <ArrowUpRight size={20} />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;