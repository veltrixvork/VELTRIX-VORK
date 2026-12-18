import { motion } from "framer-motion";
import {
  Mail,
  GitBranch,
  Phone,
  ArrowUpRight,
  Send
} from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import "./Contact.css";

function InstagramIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "6381365388",
    link: "tel:6381365388"
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "veltrix.vork@gmail.com",
    link: "mailto:veltrix.vork@gmail.com"
  },
  {
    icon: FaInstagram,
    title: "Instagram",
    detail: "@veltrix.vork",
    link: "https://www.instagram.com/veltrix.vork/"
  },
  {
    icon: GitBranch,
    title: "GitHub",
    detail: "veltrixvork",
    link: "https://github.com/veltrixvork"
  }
];

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const subject = form.subject.value;
    const message = form.message.value;

    const body = `
Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
    `;

    const mailtoLink = `mailto:veltrix.vork@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    form.reset();
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            Let's Start a
            <br />
            <span>Conversation.</span>
          </h2>

          <p>
            Have a project idea or looking for a creative
            digital team? We'd love to hear from you.
            Connect with VELTRIX.VORK today.
          </p>
        </motion.div>

        <div className="contact-layout">

          {/* Contact Details */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Contact Details</h3>

            <p>
              Reach out to us through any of the following
              channels. Let's discuss your next idea.
            </p>

            <div className="contact-details-list">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    className="contact-detail-item"
                    href={item.link}
                    target={
                      item.title === "Instagram" ||
                      item.title === "GitHub"
                        ? "_blank"
                        : undefined
                    }
                    rel="noreferrer"
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1
                    }}
                  >
                    <div className="contact-icon">
                      <Icon size={22} />
                    </div>

                    <div className="contact-card-info">
                      <h4>{item.title}</h4>
                      <span>{item.detail}</span>
                    </div>

                    <ArrowUpRight
                      className="contact-arrow"
                      size={20}
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Send Us a Message */}

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Send Us a Message</h3>

            <p>
              Tell us about your project. We'd love to hear
              what you're planning.
            </p>

            <form onSubmit={handleSubmit} className="contact-form">

              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="Enter subject"
                    required
                  />
                </div>
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <Send size={18} />
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;