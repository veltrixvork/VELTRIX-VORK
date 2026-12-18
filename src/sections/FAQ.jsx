import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import "./FAQ.css";

const questions = [
  {
    question: "What services does VELTRIX.VORK offer?",
    answer:
      "We offer creative design, UI/UX design, frontend development, backend and full-stack development, and digital marketing services."
  },
  {
    question: "Can you build a website for my business?",
    answer:
      "Yes! We can create modern, responsive websites based on your business requirements, goals and preferred design."
  },
  {
    question: "What technologies do you work with?",
    answer:
      "Our technology stack includes React, JavaScript, HTML, CSS, Python, Flask, Java, MySQL and other creative development tools."
  },
  {
    question: "How do I start a project with your team?",
    answer:
      "You can contact us through email or Instagram. Share your project idea and requirements, and our team can discuss the next steps with you."
  },
  {
    question: "How much does a project cost?",
    answer:
      "Project costs depend on the requirements, features, complexity and estimated work. Contact us with your idea to discuss a suitable quotation."
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on the project size, features and requirements. We discuss the estimated timeline before starting the work."
  },
  {
    question: "Do you provide custom design solutions?",
    answer:
      "Yes! Our creative designer works on UI/UX, logos, posters and video editing based on your brand identity and requirements."
  },
  {
    question: "How can I contact VELTRIX.VORK?",
    answer:
      "You can reach our team through veltrix.vork@gmail.com or connect with us on Instagram at @veltrix.vork."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        <motion.div
          className="faq-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="faq-label">FREQUENTLY ASKED QUESTIONS</span>

          <h2>
            Got Questions?
            <br />
            <span>We've Got Answers.</span>
          </h2>

          <p>
            Find answers to common questions about our services,
            technologies and project process.
          </p>
        </motion.div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <motion.div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span className="faq-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="faq-question-text">
                  {item.question}
                </span>

                <span className="faq-icon">
                  <Plus size={21} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {activeIndex === index && (
                  <motion.div
                    className="faq-answer-wrapper"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="faq-answer">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;