const About = () => {
  return (
    <section>
      <h2>Meet Sri Lakshmi Kamakshi</h2>

      <p className="about-text">
        I’m a Computer Science Engineering student with practical experience in
        web development through multiple internships. I have worked as a Web
        Intern using WordPress, developed responsive user interfaces as a
        Frontend Developer, and gained backend experience by working with SQL
        databases and RESTful APIs.
      </p>

      <p className="about-text">
        I enjoy building clean and maintainable web applications, understanding
        how frontend and backend systems work together, and improving application
        usability. My internship experience helped me understand real-world
        development workflows and strengthened my problem-solving and
        collaboration skills.
      </p>

      <h2>Internship Experience</h2>

      <div className="internships">
        <div className="intern-card">
          <h3>PharmaIT</h3>
          <span>Backend & Data Analysis Intern</span>
          <ul>
            <li>Worked with SQL databases and data analysis</li>
            <li>Understood backend workflows and data handling</li>
            <li>Improved analytical and logical thinking skills</li>
          </ul>
        </div>

        <div className="intern-card">
          <h3>Arora Tech Solutions</h3>
          <span>Web Developer Intern</span>
          <ul>
            <li>Developed websites using WordPress</li>
            <li>Worked with HTML, CSS, and JavaScript</li>
            <li>Focused on responsive design and UI improvements</li>
          </ul>
        </div>

        <div className="intern-card">
          <h3>Bytexl @ Omnibus</h3>
          <span>Frontend & Backend Developer Intern</span>
          <ul>
            <li>Built frontend interfaces using modern frameworks</li>
            <li>Worked with REST APIs for data integration</li>
            <li>Collaborated in a team-based development environment</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
