import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Palette,
  Code2,
  TrendingUp,
  Sparkles
} from "lucide-react";
import "./Hero.css";

const projectShipped = 0;
const clientRating = 0;

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    if (value === 0) {
      setCount(0);
      return;
    }

    const timer = setInterval(() => {
      start += 1;
      setCount(start);

      if (start >= value) clearInterval(timer);
    }, 100);

    return () => clearInterval(timer);
  }, [value]);

  return <>{count}{suffix}</>;
}

const expertise = [
  {
    number: "01",
    icon: Palette,
    title: "Creative Design",
    description: "Building meaningful visual identities and engaging user experiences."
  },
  {
    number: "02",
    icon: Code2,
    title: "Web Development",
    description: "Developing modern, responsive and powerful digital platforms."
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Digital Growth",
    description: "Helping brands grow through content and digital marketing strategies."
  }
];

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-tag">
            <Sparkles size={15} />
            <span>DIGITAL INNOVATION AGENCY</span>
          </div>

          <h1>
            WE BUILD
            <br />
            DIGITAL
            <br />
            <span>EXPERIENCES.</span>
          </h1>

          <p className="hero-description">
            We are VELTRIX.VORK — a creative digital team
            combining technology, design and strategy to
            transform ambitious ideas into meaningful
            digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary">
              Explore Our Work
              <ArrowUpRight size={19} />
            </a>

            <a href="#contact" className="hero-secondary">
              Start a Project
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-expertise"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="expertise-heading">
            <span>WHAT WE BRING</span>
            <h2>
              Creativity meets
              <br />
              <span>technology.</span>
            </h2>
          </div>

          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="expertise-card"
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
              >
                <div className="expertise-icon">
                  <Icon size={23} />
                </div>

                <div className="expertise-info">
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight className="expertise-arrow" size={20} />
              </motion.div>
            );
          })}
        </motion.div>

      </div>

      <div className="hero-statistics">

        <div className="hero-stat">
          <strong>
            <Counter value={projectShipped} />
          </strong>
          <span>PROJECTS SHIPPED</span>
        </div>

        <div className="hero-stat-divider"></div>

        <div className="hero-stat">
          <strong>
            <Counter value={clientRating} suffix="/5" />
          </strong>
          <span>CLIENT RATING</span>
        </div>

        <div className="hero-stat-note">
          <span>BUILDING IDEAS INTO REALITY.</span>
          <span>VELTRIX.VORK © 2026</span>
        </div>

      </div>

    </section>
  );
}

export default Hero;