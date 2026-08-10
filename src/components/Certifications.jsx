import { Award, ExternalLink } from 'lucide-react';

function Certifications({ data }) {
  return (
    <section className="section certifications-section" id="certifications">
      <div className="container">
        <div className="section-head centered reveal">
          <span className="section-kicker">Certifications</span>
          <h2>Continuous Learning Track</h2>
        </div>

        <div className="cert-grid">
          {data.map((cert, index) => (
            <article className="cert-card reveal" key={cert.title}>
              <div className="cert-top">
                <span className="cert-icon">{cert.icon}</span>
                <span className="cert-year">{cert.year}</span>
              </div>
              <h3>{cert.title}</h3>
              <div className="cert-meta">
                <span>{cert.platform}</span>
              </div>
              <a className="btn btn-ghost btn-small cert-button" href="#">
                <ExternalLink size={14} /> View Certificate
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
