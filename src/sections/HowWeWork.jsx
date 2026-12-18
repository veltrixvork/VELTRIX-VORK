import { motion } from "framer-motion";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  ShieldCheck,
  Rocket
} from "lucide-react";
import "./HowWeWork.css";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    description:
      "We understand your ideas, business needs and project requirements."
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Planning",
    description:
      "We define project goals, organize tasks and create a clear roadmap."
  },
  {
    number: "03",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "We create thoughtful layouts and visual designs for your project."
  },
  {
    number: "04",
    icon: Code2,
    title: "Development",
    description:
      "We turn approved designs into functional digital experiences."
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Testing",
    description:
      "We check functionality, responsiveness and overall user experience."
  },
  {
    number: "06",
    icon: Rocket,
    title: "Launch",
    description:
      "We deploy the completed project and make it ready for users."
  }
];

function HowWeWork() {
  return (
    <section className="process-section" id="process">
      <div className="process-container">

        <motion.div
          className="process-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="process-label">HOW WE WORK</span>

          <h2>
            Transparent, <br />
            <span>Proven Process.</span>
          </h2>

          <p>
            Every successful project starts with a clear process.
            From the first conversation to the final launch,
            we keep every stage organized and focused.
          </p>
        </motion.div>

        <div className="process-timeline">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                className="process-step"
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}
              >
                <div className="process-step-top">
                  <span className="process-number">
                    {step.number}
                  </span>

                  <div className="process-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowWeWork;