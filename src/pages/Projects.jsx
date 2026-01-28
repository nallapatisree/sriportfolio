const Projects = () => {
  return (
    <section>
      <h2>My Projects</h2>

      <p className="projects-intro">
        Here are some of the projects I’ve worked on, focusing on clean UI,
        real-world functionality, and practical development experience.
      </p>

      <div className="projects-grid">

        {/* PROJECT 1 */}
        <div className="project-card">
          <div className="project-header">
            <h3>Travel Website</h3>
            <span>Full Stack Web Application</span>
          </div>

          <p className="project-desc">
            A full-stack travel website showcasing tourist destinations with
            structured navigation, responsive design, and dynamic content.
          </p>

          <div className="tech-stack">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>Backend</span>
          </div>
        </div>

        {/* PROJECT 2 */}
        <div className="project-card">
          <div className="project-header">
            <h3>Yoga Website</h3>
            <span>WordPress Website</span>
          </div>

          <p className="project-desc">
            A responsive WordPress-based yoga and wellness website focused on
            clean layout, content presentation, and user engagement.
          </p>

          <div className="tech-stack">
            <span>WordPress</span>
            <span>UI Design</span>
            <span>SEO</span>
          </div>
        </div>

        {/* PROJECT 3 */}
        <div className="project-card">
          <div className="project-header">
            <h3>Upcoming Project</h3>
            <span>In Progress</span>
          </div>

          <p className="project-desc">
            Currently working on a new project focusing on modern web
            technologies and backend integration.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>REST APIs</span>
            <span>SQL</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
