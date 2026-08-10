import { ExternalLink, Trophy } from 'lucide-react';

function CodingProfiles({ data }) {
  return (
    <section className="section coding-section" id="coding">
      <div className="container">
        <div className="section-head centered reveal">
          <span className="section-kicker">Coding Arena</span>
          <h2>Problem Solving & Platform Activity</h2>
        </div>

        <div className="coding-grid">
          {data.map((profile) => (
            <article className="coding-card reveal" key={profile.platform}>
              <div className="coding-top">
                <span className="icon-wrap"><Trophy size={24} /></span>
                <span className="platform-name">{profile.platform}</span>
              </div>
              <div className="coding-details">
                <div className="coding-stat">{profile.solved}</div>
                <div className="coding-achievement">{profile.achievements}</div>
              </div>
              <div className="project-actions center">
                <a className="btn btn-secondary btn-small" href={profile.url}>
                  <ExternalLink size={14} /> {profile.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CodingProfiles;
