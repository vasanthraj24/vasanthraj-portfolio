function Footer({ data }) {
  return (
    <footer className="footer">
      <div className="container footer-layout">
        <div>
          <span className="footer-brand">{data.name}</span>
          <span className="footer-subtitle">Embedded Systems • IoT • Full-Stack</span>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-copy">© 2026 Vasanthraj S. All rights reserved.</div>
      </div>
    </footer>
  );
}

export default Footer;
