import {
  ArrowUpRight,
  Mail,
  GitBranch,
  Phone
} from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import "./Footer.css";
import logo from "../assets/logo.png.jpeg";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">
            <img src={logo} alt="VELTRIX.VORK" />

            <p>
              Turning ideas into meaningful digital experiences
              through creativity, technology and teamwork.
            </p>

            <a href="mailto:veltrix.vork@gmail.com">
              Let's discuss your project
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#team">Our Team</a>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#technologies">Technologies</a>
            <a href="#why-us">Why Choose Us</a>
            <a href="#process">How We Work</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h3>Connect With Us</h3>

            <a href="tel:6381365388">
              <Phone size={17} /> 6381365388
            </a>

            <a href="mailto:veltrix.vork@gmail.com">
              <Mail size={17} /> Email
            </a>

            <a
              href="https://www.instagram.com/veltrix.vork/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram size={17} /> Instagram
            </a>

            <a
              href="https://github.com/veltrixvork"
              target="_blank"
              rel="noreferrer"
            >
              <GitBranch size={17} /> GitHub
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} VELTRIX.VORK.
            All rights reserved.
          </p>

          <a href="#home">Back to Top ↑</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;