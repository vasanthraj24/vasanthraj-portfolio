import { ExternalLink, Code2, Layers3 } from 'lucide-react';

function Projects({ data }) {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Projects</span>
          <h2>Engineering Systems & Intelligent Solutions</h2>
          <p className="section-subtitle">Selected work spanning embedded hardware, IoT intelligence, and connected software platforms.</p>
        </div>

        <div className="projects-grid">
          {data.map((project, index) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-media">
                <div className="project-art">
                  <div className="project-art-bg">
                    <span className="project-icon">
                      {index === 0 ? <Layers3 size={34} /> : <ExternalLink size={34} />}
                    </span>
                    <span className="project-status">{index === 0 ? 'ENERGY SYSTEM' : 'SMART CITY IOT'}</span>
                    <div className="mini-circuit">
                      <span></span><span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <span className="project-index">Project {index + 1}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-stack-row">
                  {project.technologies.map((tech) => (
                    <span className="small-chip" key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="feature-list">
                  {project.features.map((feature) => (
                    <span className="feature-line" key={feature}>• {feature}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a className="btn btn-secondary btn-small" href={project.githubUrl} aria-label={`GitHub for ${project.title}`}> 
                    <Code2 size={14} /> GitHub
                  </a>
                  <a className="btn btn-ghost btn-small" href={project.demoUrl}>Live Demo</a>
                  <a className="btn btn-link btn-small" href="#contact">View Details</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
