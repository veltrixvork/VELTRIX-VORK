import { motion } from "framer-motion";
import {
  Globe,
  Users,
  TrendingDown,
  Workflow,
  ArrowUpRight
} from "lucide-react";
import "./ProblemsWeSolve.css";

const problems = [
  {
    number: "01",
    icon: Globe,
    title: "Outdated Websites",
    description:
      "Old-fashioned websites can make it difficult for businesses to create a strong first impression. We build modern and responsive digital experiences."
  },
  {
    number: "02",
    icon: Users,
    title: "Poor User Experience",
    description:
      "Confusing layouts and complicated navigation can frustrate visitors. We focus on clean interfaces and user-friendly experiences."
  },
  {
    number: "03",
    icon: TrendingDown,
    title: "Limited Online Presence",
    description:
      "Businesses need a clear digital identity to reach their audience. We help brands strengthen their online presence through creative digital solutions."
  },
  {
    number: "04",
    icon: Workflow,
    title: "Inefficient Digital Solutions",
    description:
      "Disconnected or unsuitable digital tools can slow down everyday work. We develop practical solutions around real business requirements."
  }
];

function ProblemsWeSolve() {
  return (
    <section className="problems-section" id="problems">
      <div className="problems-container">

        <motion.div
          className="problems-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="problems-label">WHAT WE SOLVE</span>

          <h2>
            Digital Challenges? <br />
            <span>We've Got Solutions.</span>
          </h2>

          <p>
            Every business faces digital challenges. We turn those
            challenges into opportunities with thoughtful design,
            modern development and creative digital strategies.
          </p>
        </motion.div>

        <div className="problems-grid">
          {problems.map((problem, index) => {
            const Icon = problem.icon;

            return (
              <motion.div
                className="problem-card"
                key={problem.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="problem-card-top">
                  <span className="problem-number">{problem.number}</span>

                  <div className="problem-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <h3>{problem.title}</h3>

                <p>{problem.description}</p>

                <div className="problem-arrow">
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

export default ProblemsWeSolve;