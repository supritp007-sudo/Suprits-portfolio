import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toast, PlaceholderModal } from './components/FeedbackOverlay';
import { navItems } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [placeholderInfo, setPlaceholderInfo] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(''), 3400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleSocialClick = (linkObj) => {
    if (linkObj?.url) {
      window.open(linkObj.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setPlaceholderInfo({
      title: `${linkObj.label} Profile`,
      kind: `${linkObj.label} profile`,
      placeholder: linkObj.placeholder,
      configPath: linkObj.configPath,
    });
  };

  const handleProjectGithubClick = (project) => {
    if (project?.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPlaceholderInfo({
      title: project.title,
      kind: 'GitHub repository',
      placeholder: project.githubPlaceholder,
      configPath: project.configPath,
    });
  };

  const handleDownloadResume = () => {
    showToast('Downloading Suprit_Patil_Resume.pdf...');
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 relative">
      {/* Subtle top reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 origin-left z-[60]"
      />

      <Navbar activeSection={activeSection} onDownloadResume={handleDownloadResume} />

      <main>
        <Hero onSocialClick={handleSocialClick} onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects
          onSelectProject={setSelectedProject}
          onProjectGithubClick={handleProjectGithubClick}
        />
        <Education />
        <Certifications />
        <Contact onSocialClick={handleSocialClick} onNotify={showToast} />
      </main>

      <Footer onSocialClick={handleSocialClick} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onProjectGithubClick={handleProjectGithubClick}
      />

      <PlaceholderModal
        info={placeholderInfo}
        onClose={() => setPlaceholderInfo(null)}
        onNotify={showToast}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}
