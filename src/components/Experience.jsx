import { BriefcaseBusiness, Database, Code2 } from 'lucide-react';

function Experience({ data }) {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Experience</span>
          <h2>Professional Build Experience</h2>
        </div>

        <article className="timeline-card reveal">
          <div className="timeline-row">
            <span className="timeline-icon"><BriefcaseBusiness size={26} /></span>
            <div className="timeline-content">
              <span className="timeline-year">{data.year}</span>
              <h3>{data.title}</h3>
              <div className="company-line">
                <span className="company-name">{data.company}</span>
              </div>
              <p>{data.description}</p>
              <div className="stack-row">
                {data.stack.map((stackItem) => (
                  <span className="stack-badge" key={stackItem}>{stackItem}</span>
                ))}
              </div>
              <div className="timeline-actions">
                <a className="btn btn-ghost btn-small" href={data.certificateUrl}>Certificate / Project</a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
