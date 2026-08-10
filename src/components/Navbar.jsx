import { Download, Moon, Sun } from 'lucide-react';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Coding', 'Contact'];

function Navbar({ data, theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <nav className="nav-wrapper container">
        <a className="brand" href="#home" aria-label="Vasanthraj S home">
          <span className="brand-icon">VS</span>
          <span>VASANTHRAJ S</span>
        </a>

        <ul className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a className="btn btn-ghost resume-button" href={data.resumeUrl} download>
            <Download size={14} /> Resume
          </a>
          <button className="icon-button theme-button" aria-label="Toggle theme" aria-pressed={theme === 'light'} onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
