import { motion } from "framer-motion";
import {
  Lightbulb,
  Code2,
  Users,
  Target
} from "lucide-react";
import "./WhyChooseUs.css";

const reasons = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "We bring fresh ideas and thoughtful creativity to every project, helping brands create meaningful digital experiences."
  },
  {
    number: "02",
    icon: Code2,
    title: "Modern Development",
    description:
      "We use modern technologies to build responsive websites and practical digital solutions."
  },
  {
    number: "03",
    icon: Users,
    title: "One Team, Multiple Skills",
    description:
      "Our team brings together creative design, frontend development, full-stack development and digital marketing."
  },
  {
    number: "04",
    icon: Target,
    title: "Client-Focused Approach",
    description:
      "We understand project requirements and focus on delivering solutions that align with your goals."
  }
];

function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        <motion.div
          className="why-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="why-label">WHY VELTRIX.VORK</span>

          <h2>
            More Than Services.
            <br />
            <span>A Team That Builds With Purpose.</span>
          </h2>

          <p>
            We combine creativity, technology and teamwork
            to turn ideas into practical digital experiences.
          </p>
        </motion.div>

        <div className="why-list">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                className="why-item"
                key={reason.number}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="why-number">{reason.number}</span>

                <div className="why-icon">
                  <Icon size={25} />
                </div>

                <div className="why-content">
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>

                <span className="why-arrow">↗</span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;