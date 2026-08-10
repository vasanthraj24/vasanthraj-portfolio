import { ArrowRight, Code2, Cpu, Radio, Download, BriefcaseBusiness, Layers } from 'lucide-react';

function Hero({ data }) {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <article className="hero-copy reveal">
          <div className="eyebrow">
            <span className="pulse-dot"></span>
            Embedded • IoT • Full-Stack
          </div>
          <h1>{data.name}</h1>
          <h2 className="hero-subtitle">{data.title}</h2>
          <p className="hero-text">{data.intro}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View My Projects <ArrowRight size={16} />
            </a>
            <a className="btn btn-secondary" href={data.resumeUrl} download>
              <Download size={15} /> Download Resume
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </div>

          <div className="social-row">
            <a className="social-link" href={data.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={16} /> LinkedIn
            </a>
            <a className="social-link" href={data.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <Code2 size={16} /> GitHub
            </a>
            <a className="social-link" href={data.leetcode} aria-label="LeetCode" target="_blank" rel="noreferrer">
              <Layers size={16} /> LeetCode
            </a>
            <a className="social-link" href={data.skillrack} aria-label="SkillRack" target="_blank" rel="noreferrer">
              <Radio size={16} /> SkillRack
            </a>
          </div>
        </article>

        <aside className="hero-visual reveal">
          <div className="tech-frame">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="visual-card main-card">
              <div className="visual-header">
                <span className="chip">SYSTEM // ACTIVE</span>
                <span className="status">
                  <span></span> Online
                </span>
              </div>
              <div className="system-map">
                <div className="map-row">
                  <span className="mini-icon"><Cpu size={22} /></span>
                  <div>
                    <div className="label text-muted">Embedded Core</div>
                    <div className="value">ESP32 / MCU / IoT</div>
                  </div>
                  <span className="metric-badge">21°</span>
                </div>
                <div className="map-row">
                  <span className="mini-icon"><Code2 size={22} /></span>
                  <div>
                    <div className="label text-muted">Full-Stack Stack</div>
                    <div className="value">Node • React • API</div>
                  </div>
                  <span className="metric-badge success">LIVE</span>
                </div>

                <div className="signal-area">
                  <div className="signal-header">
                    <span>Hardware + Software Pipeline</span>
                    <span className="signal-percentage">84%</span>
                  </div>
                  <div className="bar-stack">
                    <div className="bar-line">
                      <span style={{ width: '84%' }}></span>
                    </div>
                    <div className="grid-lines">
                      <span></span><span></span><span></span><span></span>
                    </div>
                  </div>
                </div>

                <div className="hero-dashboard">
                  <div>
                    <span className="kpi-title">Signal Integrity</span>
                    <span className="kpi-value">96%</span>
                  </div>
                  <div>
                    <span className="kpi-title">Systems</span>
                    <span className="kpi-value">03</span>
                  </div>
                  <div>
                    <span className="kpi-title">Build Mode</span>
                    <span className="kpi-value">ON</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-tile tile-1">
              <Cpu size={24} /> IoT
            </div>
            <div className="floating-tile tile-2">
              <Radio size={24} /> Sensors
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
