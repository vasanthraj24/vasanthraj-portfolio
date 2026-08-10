import { GraduationCap } from 'lucide-react';

function Education({ data }) {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Education</span>
          <h2>Academic Foundation</h2>
        </div>

        <div className="education-timeline">
          {data.map((edu, index) => (
            <article className="education-row reveal" key={edu.program}>
              <span className="education-icon"><GraduationCap size={24} /></span>
              <div className="education-content">
                <div className="education-top">
                  <span className="education-program">{edu.program}</span>
                  <span className="education-period">{edu.period}</span>
                </div>
                <div className="education-institution">{edu.institution}</div>
                <div className="education-detail">{edu.detail}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
