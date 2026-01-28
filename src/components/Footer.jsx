import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Sri Lakshmi Kamakshi</h3>
        <p>© 2025 All rights reserved</p>
        <FaLinkedin /> <FaGithub /> <FaInstagram />
      </div>

      <div>
        <h4>Contact</h4>
        <p>Email: nslk2005@gmail.com</p>
        <p>Phone: 6281016423</p>
        <p>Guntur, India</p>
      </div>

      <div>
        <h4>Quick Links</h4>
        <p>Download Resume</p>
        <p>Projects</p>
        <p>Hire Me</p>
      </div>
    </footer>
  );
}

export default Footer;
