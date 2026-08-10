import { Award, GraduationCap, TrendingUp } from 'lucide-react';

function About({ data }) {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">About Me</span>
          <h2>Engineering Intelligence, Built for the Real World</h2>
        </div>

        <div className="about-grid">
          <article className="about-card reveal">
            <div className="about-card-header">
              <span className="icon-wrap"><GraduationCap size={24} /></span>
              <div>
                <div className="meta-label">Education</div>
                <h3>{data.degree}</h3>
              </div>
            </div>
            <div className="college-line">
              <span>{data.college}</span>
              <span className="divider-dot"></span>
              <span>{data.duration}</span>
            </div>
            <div className="cgpa-panel">
              <span className="cgpa-label">CGPA</span>
              <span className="cgpa-number">{data.cgpa}</span>
              <span className="cgpa-detail">{data.cgpaPeriod}</span>
            </div>
            <div className="interest-list">
              {data.interests.map((interest) => (
                <span className="tag" key={interest}>{interest}</span>
              ))}
            </div>
          </article>

          <aside className="stats-panel reveal">
            <div className="stats-header">
              <span><TrendingUp size={22} /> Portfolio Snapshot</span>
            </div>
            <div className="stats-grid">
              {data.stats.map((stat, index) => (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-card-inner">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                    <span className="stat-detail">{stat.detail}</span>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default About;
