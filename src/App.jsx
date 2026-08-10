import { useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import CodingProfiles from './components/CodingProfiles.jsx';
import Certifications from './components/Certifications.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('vasanthraj-theme');
    return savedTheme || 'dark';
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('vasanthraj-theme', nextTheme);
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <Navbar data={portfolioData.personal} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero data={portfolioData.personal} />
        <About data={portfolioData.about} />
        <Skills data={portfolioData.skills} />
        <Projects data={portfolioData.projects} />
        <Experience data={portfolioData.experience} />
        <CodingProfiles data={portfolioData.codingProfiles} />
        <Certifications data={portfolioData.certifications} />
        <Education data={portfolioData.education} />
        <Contact data={portfolioData.personal} />
      </main>
      <Footer data={portfolioData.personal} />
    </div>
  );
}

export default App;
