import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Team.css";

const team = [
  {
    number: "01",
    name: "Kameel",
    role: "Creative Designer",
    skills: [
      "UI/UX Design",
      "Video Editing",
      "Logo Design",
      "Poster Design",
      "Figma Design",
      "Prototyping"
    ]
  },
  {
    number: "02",
    name: "Faaiq",
    role: "Digital Marketing",
    skills: [
      "Social Media Marketing",
      "Content Strategy",
      "Social Media Management",
      "Brand Promotion",
      "Marketing Campaigns"
    ]
  },
  {
    number: "03",
    name: "Haris",
    role: "Frontend Developer",
    skills: [
      "Frontend Development",
      "Website Development",
      "Responsive Design",
      "UI Implementation"
    ]
  },
  {
    number: "04",
    name: "Sabeel",
    role: "Backend & Full-Stack Developer",
    skills: [
      "Backend Development",
      "Database Management",
      "API Development",
      "Full-Stack Development"
    ]
  }
];

function OurTeam() {
  return (
    <section className="team-section" id="team">
      <div className="team-container">

        <motion.div
          className="team-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="team-label">MEET OUR TEAM</span>

          <h2>
            The People Behind
            <br />
            <span>VELTRIX.VORK.</span>
          </h2>

          <p>
            A team of creative thinkers, designers and developers
            working together to turn ideas into meaningful
            digital solutions.
          </p>
        </motion.div>

        <div className="team-grid">
          {team.map((member, index) => (
            <motion.div
              className="team-card"
              key={member.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12
              }}
            >
              <div className="team-card-top">
                <span className="team-number">
                  {member.number}
                </span>

                <ArrowUpRight size={20} />
              </div>

              <div className="team-name-display">
                {member.name}
              </div>

              <div className="team-info">
                <h3>{member.name}</h3>

                <span className="team-role">
                  {member.role}
                </span>

                <div className="team-skills">
                  {member.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default OurTeam;