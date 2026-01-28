import profile from "../assets/profile.jpeg";

const Home = () => {
  return (
    <section className="hero">
      <div className="hero-inner">

        {/* LEFT CONTENT */}
        <div className="hero-left">
          <h1>
            Hello, I’m <span>Sri Lakshmi Kamakshi</span>
          </h1>

          <h2>Web Developer | Frontend & Backend Developer</h2>

          <p>
            I build responsive, user-focused web applications with hands-on
            experience in WordPress development, frontend technologies, and
            backend systems. I enjoy working across the full development
            lifecycle and turning ideas into functional, real-world solutions.
          </p>

          <ul>
            <li>✅ WordPress Website Development</li>
            <li>✅ HTML, CSS, JavaScript, Angular</li>
            <li>✅ SQL Databases & REST APIs</li>
            <li>✅ Frontend–Backend Integration</li>
          </ul>

          <div className="hero-actions">
            <a href="/projects" className="btn primary">View Projects</a>
            <a href="/contact" className="btn outline">Contact Me</a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-right">
          <img src={profile} alt="Sri Lakshmi Kamakshi" />
        </div>

      </div>
    </section>
  );
};

export default Home;
