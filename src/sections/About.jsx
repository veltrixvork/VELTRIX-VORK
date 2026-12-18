import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Lightbulb,
  ArrowUpRight,
  Users,
  Zap,
  Sparkles
} from "lucide-react";
import "./About.css";

const aboutCards = [
  {
    icon: Target,
    number: "01",
    title: "Our Mission",
    description:
      "To transform ideas into meaningful digital solutions through creative design, modern technology and strategic thinking."
  },
  {
    icon: Eye,
    number: "02",
    title: "Our Vision",
    description:
      "To become a trusted digital team that helps businesses build their presence, connect with people and grow confidently."
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Our Approach",
    description:
      "We combine creativity, development and marketing to deliver practical solutions that create real value."
  }
];

const drivingValues = [
  {
    icon: Users,
    number: "01",
    title: "Client Success First",
    description:
      "Your growth is our KPI. We only win when you win."
  },
  {
    icon: Zap,
    number: "02",
    title: "Move Fast, Build Right",
    description:
      "Speed matters, but quality is non-negotiable."
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Innovation Always",
    description:
      "We use modern technologies to create solutions that help businesses stay competitive."
  }
];

const statistics = [
  { number: "00", label: "Projects Delivered" },
  { number: "03", label: "Projects Showcased" },
  { number: "04", label: "Team Members" },
  { number: "24/7", label: "Client Support" }
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-label">WHO WE ARE</span>

          <h2>
            A CREATIVE TEAM.
            <br />
            <span>A DIGITAL VISION.</span>
          </h2>

          <p>
            We are VELTRIX.VORK, a team of four passionate minds
            bringing together design, development and digital
            marketing to turn ambitious ideas into reality.
          </p>
        </motion.div>

        <motion.div
          className="about-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="about-intro-text">
            <span>MORE THAN JUST A TEAM</span>

            <h3>
              We create digital experiences that move ideas forward.
            </h3>
          </div>

          <a href="#services" className="about-link">
            Explore Our Services
            <ArrowUpRight size={19} />
          </a>
        </motion.div>

        <div className="about-cards">
          {aboutCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                className="about-card"
                key={card.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="about-card-top">
                  <div className="about-icon">
                    <Icon size={25} />
                  </div>

                  <span>{card.number}</span>
                </div>

                <h3>{card.title}</h3>

                <p>{card.description}</p>

                <div className="about-card-line"></div>
              </motion.div>
            );
          })}
        </div>

        {/* What Drives Us */}

        <motion.div
          className="drives-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="drives-heading">
            <span>OUR CORE VALUES</span>
            <h3>What Drives Us</h3>
            <p>
              The principles behind every idea, decision and
              digital experience we create.
            </p>
          </div>

          <div className="drives-grid">
            {drivingValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  className="drives-card"
                  key={value.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12
                  }}
                >
                  <div className="drives-card-top">
                    <div className="drives-icon">
                      <Icon size={25} />
                    </div>

                    <span>{value.number}</span>
                  </div>

                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Statistics */}

        <motion.div
          className="about-statistics"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="statistics-heading">
            <span>OUR IMPACT</span>

            <h3>
              We Don't Just Build Websites.
              <br />
              <span>We Solve Business Problems.</span>
            </h3>
          </div>

          <div className="statistics-grid">
            {statistics.map((stat, index) => (
              <motion.div
                className="statistics-item"
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12
                }}
              >
                <h4>{stat.number}</h4>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;