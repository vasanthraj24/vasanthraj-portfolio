import { Code2, CircuitBoard, Database, Layers, MonitorCog } from 'lucide-react';

const icons = {
  'Programming': Code2,
  'Web Development': Layers,
  'Core Concepts': CircuitBoard,
  'Development Tools / IDE': MonitorCog,
  'Simulation & Engineering Tools': Database
};

function Skills({ data }) {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-head centered reveal">
          <span className="section-kicker">Skill Stack</span>
          <h2>Technology & Engineering Capabilities</h2>
        </div>

        <div className="skills-grid">
          {data.map((category) => {
            const Icon = icons[category.category] || Code2;
            return (
              <article className="skill-category reveal" key={category.category}>
                <div className="skill-category-head">
                  <span className="icon-wrap"><Icon size={20} /></span>
                  <h3>{category.category}</h3>
                </div>
                <div className="skill-list">
                  {category.items.map((skill) => (
                    <span className="skill-badge" key={skill.name}>{skill.name}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
