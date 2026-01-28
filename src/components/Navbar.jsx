import { NavLink } from "react-router-dom";

const resumeLink =
  "https://drive.google.com/file/d/1ddesn7X8ANRKrgBKdxNHvNs2PA7tg_qN/view";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-logo">Sri Lakshmi</div>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>

          <a
            href={resumeLink}
            target="_blank"
            rel="noreferrer"
            className="resume-btn"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
