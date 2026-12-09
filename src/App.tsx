import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  CircleArrowOutUpRight,
  Command,
  Github,
  Linkedin,
  Menu,
  Search,
  X,
} from 'lucide-react';

type ProjectCategory = 'ALL' | 'AI & LLM' | 'FULL-STACK' | 'MCP & CLOUD' | 'NEXT.JS';
type Project = {
  id: string;
  tag: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory[];
  description: string;
  stack: string[];
  metric: string;
  art: string;
  liveUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    id: 'adidev',
    tag: 'DEVELOPER PORTFOLIO • TYPESCRIPT',
    title: 'ADIDEV — MODERN DEVELOPER PORTFOLIO',
    shortTitle: 'ADIDEV',
    category: ['FULL-STACK'],
    description:
      'A modern, responsive developer portfolio for Aditya, built to showcase software development skills, project experience, and technical work through a polished, accessible interface.',
    stack: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'React', 'GitHub'],
    metric: 'Responsive portfolio experience',
    art: 'art-ajai',
    liveUrl: 'https://adidev-six.vercel.app',
    githubUrl: 'https://github.com/Aditya44234/ADIDEV',
  },
  {
    id: 'ajai',
    tag: 'AI & LLM • NEXT.JS',
    title: 'AJAI 2.0 — AI CHAT PLATFORM WITH INTELLIGENT WEB SEARCH',
    shortTitle: 'AJAI 2.0',
    category: ['AI & LLM', 'NEXT.JS'],
    description:
      'A scalable AI chat assistant built for thoughtful conversations and live context. AJAI combines personality-driven responses with a search pipeline that knows when information is stable, recent, or breaking.',
    stack: ['Next.js', 'TypeScript', 'Mongoose', 'Gemini', 'Groq', 'Tavily', 'JWT'],
    metric: 'Hundreds of concurrent sessions',
    art: 'art-ajai',
  },
  {
    id: 'loopin',
    tag: 'FULL-STACK • NEXT.JS 16',
    title: 'LOOPIN — FULL-STACK SOCIAL MEDIA PLATFORM',
    shortTitle: 'Loopin',
    category: ['FULL-STACK', 'NEXT.JS'],
    description:
      'A full-stack social platform designed around a fast, expressive feed. Users can share images and video, react to posts, and move through a media experience delivered through an optimized hybrid architecture.',
    stack: ['Next.js 16', 'TypeScript', 'Cloudinary', 'MongoDB', 'Tailwind CSS', 'JWT Auth'],
    metric: 'Hybrid SSR / CSR architecture',
    art: 'art-loopin',
  },
  {
    id: 'resumentor',
    tag: 'AI & LLM • REACT',
    title: 'RESUMENTOR — AI-POWERED RESUME QUIZ APP',
    shortTitle: 'ResuMentor',
    category: ['AI & LLM'],
    description:
      'An intelligent interview companion that parses a resume, extracts the signal, and turns it into a personalized quiz. Difficulty adapts in real time, ending with a clear performance report.',
    stack: ['React', 'Node.js', 'Context API', 'Google Gemini API', 'Render'],
    metric: 'Personalized interview intelligence',
    art: 'art-resume',
  },
  {
    id: 'mcp',
    tag: 'MCP & CLOUD • PRODUCTION',
    title: 'LEGAL AI SEMANTIC SEARCH MCP SERVER',
    shortTitle: 'Semantic Search MCP',
    category: ['MCP & CLOUD'],
    description:
      'A production MCP server for legal discovery. Two focused tools pair AI keyword extraction with Indian legal search and Qdrant semantic caching over HTTP transport.',
    stack: ['Express.js', 'Bun.js', 'Qdrant', 'MCP Servers', 'Docker', 'AWS Lambda'],
    metric: '60% fewer redundant API calls',
    art: 'art-mcp',
  },
];

const filters: ProjectCategory[] = ['ALL', 'AI & LLM', 'FULL-STACK', 'MCP & CLOUD', 'NEXT.JS'];

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('ALL');
  const [featuredFilter, setFeaturedFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [heroVideoIndex, setHeroVideoIndex] = useState(0);
  const cursorRef = useRef<HTMLDivElement>(null);
  const sparklesRef = useRef<HTMLDivElement>(null);

  const heroVideos = ['https://res.cloudinary.com/doizjszpw/video/upload/v1796797335/sampleBgVideo_jqidym.mp4', 'https://res.cloudinary.com/doizjszpw/video/upload/v1796797560/office_vdeo_bg_cmj6l6.mp4'];

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'ALL'
        ? projects
        : projects.filter((project) => project.category.includes(activeFilter)),
    [activeFilter],
  );

  useEffect(() => {
    const sections = ['hero', 'work', 'engineering', 'experience', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    sections.slice(1).forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        section.classList.add('scroll-reveal');
        revealObserver.observe(section);
      }
    });
    return () => {
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cursor = cursorRef.current;
    const sparkles = sparklesRef.current;
    if (!cursor || !sparkles) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastX = 0;
    let lastY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;

      const { clientX: x, clientY: y } = event;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      cursor.classList.add('is-active');

      if (reducedMotion || Math.hypot(x - lastX, y - lastY) < 12) return;
      lastX = x;
      lastY = y;

      const sparkle = document.createElement('span');
      sparkle.className = 'cursor-sparkle';
      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      sparkle.style.setProperty('--sparkle-x', `${(Math.random() - 0.5) * 56}px`);
      sparkle.style.setProperty('--sparkle-y', `${(Math.random() - 0.5) * 56}px`);
      sparkle.style.setProperty('--sparkle-color', ['#22d3ee', '#67e8f9', '#38bdf8'][Math.floor(Math.random() * 3)]);
      if (sparkles.childElementCount >= 36) sparkles.firstElementChild?.remove();
      sparkles.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 650);
    };

    const handlePointerLeave = () => cursor.classList.remove('is-active');
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      sparkles.replaceChildren();
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = drawerOpen || searchOpen || Boolean(selectedProject) ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [drawerOpen, searchOpen, selectedProject]);

  const accentClass = activeSection === 'hero' ? 'accent-white' : activeSection === 'work' ? 'accent-pink' : 'accent-yellow';

  return (
    <>
    <div className="site-shell">
      <header className={`utility-bar ${activeSection === 'hero' ? 'utility-dark' : 'utility-light'}`}>
        <button
          className={`menu-button ${accentClass}`}
          aria-label="Open navigation"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={17} strokeWidth={2.5} />
        </button>
        <a className="wordmark" href="#hero" aria-label="Aditya Joshi home">
          <span>AJ</span><i>.</i>
        </a>
        <div className="utility-actions">
          <button aria-label="Open search" className="utility-icon" onClick={() => setSearchOpen(true)}>
            <Search size={19} strokeWidth={2} />
          </button>
          <a aria-label="GitHub" className="utility-icon desktop-only" href="https://github.com/Aditya44234" target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a aria-label="LinkedIn" className="utility-icon desktop-only" href="#contact"><Linkedin size={18} /></a>
        </div>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <video
            key={heroVideos[heroVideoIndex]}
            className="hero-video"
            autoPlay
            muted
            playsInline
            aria-hidden="true"
            onEnded={() => setHeroVideoIndex((current) => (current + 1) % heroVideos.length)}
          >
            <source src={heroVideos[heroVideoIndex]} type="video/mp4" />
          </video>
          <div className="hero-video-overlay" />
          <div className="hero-content page-pad">
            <div className="hero-kicker mono">SOFTWARE DEVELOPER / PORTFOLIO</div>
            <h1>Aditya<span>.</span></h1>
            <p className="hero-subtitle mono">TYPESCRIPT <span>/</span> JAVASCRIPT <span>/</span> FRONTEND DEVELOPMENT</p>
          </div>
          <div className="hero-nav desktop-only">
            {['work', 'engineering', 'experience', 'skills', 'contact'].map((id, index) => (
              <a href={`#${id}`} key={id}><span>0{index + 1}</span>{id === 'engineering' ? 'AI & Agents' : id === 'contact' ? 'Contact' : id[0].toUpperCase() + id.slice(1)}</a>
            ))}
          </div>
          <div className="hero-bottom page-pad">
            <div className="hero-links mono">
              <span>SOFTWARE DEVELOPER</span>
              <span className="hero-divider" />
              <a href="https://github.com/Aditya44234" target="_blank" rel="noreferrer">GITHUB</a>
              <span className="hero-divider" />
              <a href="#contact">CONTACT</a>
            </div>
            <div className="hero-badge mono"><span>RESPONSIVE / SCALABLE</span><strong><i /> OPEN TO WORK</strong></div>
          </div>
          <a className="scroll-cue mono" href="#work"><ArrowDownRight size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section id="work" className="work-section page-pad section-pad">
          <SectionIntro number="01" title="Work" label="SELECTED BUILDS / 2024—26" />
          <div className="filter-row">
            {filters.map((filter) => (
              <button key={filter} className={`filter-pill ${activeFilter === filter ? 'is-active pink' : ''}`} onClick={() => setActiveFilter(filter)}>
                {filter}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <button className={`project-card project-card-${index + 1}`} key={project.id} onClick={() => setSelectedProject(project)}>
                <div className={`project-art ${project.art}`}>
                  <div className="art-label mono">0{index + 1} / {project.shortTitle}</div>
                  <ArrowUpRight className="art-arrow" size={22} />
                  {project.id === 'ajai' && <><div className="ai-line line-one" /><div className="ai-line line-two" /><div className="ai-chat mono">ASK / SEARCH / BUILD</div></>}
                  {project.id === 'loopin' && <><div className="loop-ring ring-one" /><div className="loop-ring ring-two" /><div className="loop-card" /><div className="loop-word">LOOP<br /><em>IN</em></div></>}
                  {project.id === 'resumentor' && <><div className="resume-sheet"><span>RESUMENTOR</span><b>01</b><i /><i /><i /></div><div className="resume-orb" /></>}
                  {project.id === 'mcp' && <><div className="mcp-core">MCP</div><div className="mcp-node node-one">QDRANT</div><div className="mcp-node node-two">LEGAL</div><div className="mcp-node node-three">AI</div><div className="mcp-connect connect-one" /><div className="mcp-connect connect-two" /></>}
                </div>
                <div className="project-meta"><span className="mono">{project.tag}</span><h3>{project.title}</h3><span className="project-view mono">VIEW PROJECT <ArrowUpRight size={13} /></span></div>
              </button>
            ))}
          </div>
        </section>

        <section id="engineering" className="engineering-section section-pad page-pad">
          <SectionIntro number="02" title="Engineering & AI" label="SYSTEMS / INTELLIGENCE / IMPACT" accent="yellow" />
          <p className="editorial-statement">Clean Code.<br />Responsive Experiences. <span>Thoughtful Design</span>.<br />Reliable Applications.</p>
          <div className="featured-filters filter-row">
            {['ALL', 'RAG & MCP', 'AWS SERVERLESS'].map((filter) => (
              <button key={filter} className={`filter-pill ${featuredFilter === filter ? 'is-active yellow' : ''}`} onClick={() => setFeaturedFilter(filter)}>{filter}</button>
            ))}
          </div>
          <div className="featured-layout">
            <div className="featured-art art-ajai large-art"><div className="featured-stamp mono"></div><div className="ai-line line-one" /><div className="ai-line line-two" /><div className="ai-chat mono">INTELLIGENT WEB SEARCH</div><div className="featured-code mono">01  /  02  /  03<br />CLASSIFY → SEARCH → RESPOND</div></div>
            <div className="featured-copy"><span className="mono">FEATURED:</span><h3>AJAI 2.0</h3><p className="serif-subtitle">Intelligent Web Search & Multi-LLM Chat</p><p className="featured-summary">A calm, capable interface for complex questions — grounded in the web, shaped by personality, and engineered for scale.</p><button className="text-link" onClick={() => setSelectedProject(projects[0])}>VIEW CASE STUDY <ArrowUpRight size={16} /></button></div>
          </div>
        </section>

        <section id="experience" className="experience-section page-pad section-pad">
          <SectionIntro number="03" title="Experience" label="WHERE THE WORK HAPPENS" />
          <div className="experience-list">
            <ExperienceItem number="01" role="AI Developer Intern" company="Sree Medhas Software Technologies" date="MAY 2026 — AUG 2026" location="HYDERABAD, TELANGANA" highlights={[<>Built and deployed <strong>4 microservices</strong> using Express.js, Bun.js, Docker, AWS Lambda, and API Gateway for scalable serverless AI backends.</>, <>Designed a <strong>Semantic Search MCP Server</strong> for a legal AI app, cutting redundant API calls by <strong>~60%</strong> and dropping latency from <strong>~5s to ~1s</strong>.</>, <>Delivered <strong>2 Android features</strong> and co-built a <strong>14-module Agentic AI & FDE training program</strong> alongside Next.js/Tailwind interfaces.</>]} />
            <ExperienceItem number="02" role="Full Stack Developer Intern" company="SIGMAVALUE" date="DEC 2025 — MAR 2026" location="HYDERABAD, TELANGANA" highlights={[<>Enhanced production apps using Django REST Framework, React.js, and PostgreSQL; reduced frontend static load from <strong>90MB to 30MB</strong> via CDN integration.</>, <>Improved UI rendering speed <strong>3x</strong> using React hooks and optimized <strong>50+ REST APIs</strong>, boosting application performance by <strong>40%</strong>.</>, <>Maintained <strong>15+ React.js components</strong> and Django backend services, managing PostgreSQL via pgAdmin.</>]} />
          </div>
        </section>

        <section id="skills" className="skills-section page-pad section-pad">
          <SectionIntro number="04" title="Skills & Education" label="THE TOOLKIT" accent="yellow" />
          <div className="skills-layout">
            <div className="skill-grid">
              <SkillGroup title="Languages" items={['JavaScript', 'TypeScript', 'Python', 'Java', 'HTML', 'CSS']} />
              <SkillGroup title="Frameworks & Libraries" items={['React', 'Next.js', 'Node.js', 'Express.js', 'Django', 'Redux', 'Bootstrap', 'Tailwind CSS', 'Context API']} />
              <SkillGroup title="Databases" items={['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase']} />
              <SkillGroup title="Cloud & DevOps" items={['AWS / EC2', 'Lambda', 'API Gateway', 'S3', 'Docker', 'GitHub', 'Vercel', 'CI / CD']} />
              <SkillGroup title="Tools & Practices" items={['Jira', 'Confluence', 'Claude Code', 'VS Code', 'REST APIs', 'MCP Servers', 'JWT Auth', 'Agile / Scrum']} />
            </div>
            <div className="education-card"><span className="mono">EDUCATION / 01</span><div><h3>KNRR College of Engineering & Research</h3><p>B.Tech, CSE (AI & ML)</p></div><span className="mono">TELANGANA <i /> EXPECTED JUN 2027</span></div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer-section page-pad">
        <div className="footer-top"><span className="footer-brand">ADITYA<span>.</span></span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>RETURN TO TOP <ArrowUp size={16} /></button></div>
        <div className="footer-links">
          <FooterRow label="About" links={['Summary', 'Experience', 'Skills', 'Education', 'Download Resume']} />
          <FooterRow label="Contact" links={['Email: Add your email address', 'LinkedIn: Add your profile', 'Location: Add your location']} />
          <FooterRow label="Connect" links={['GitHub', 'LinkedIn', 'Portfolio']} />
          <FooterRow label="Projects" links={projects.map((project) => project.shortTitle)} />
        </div>
        <div className="footer-bottom"><span className="footer-mark">A.DEV</span><span>© 2026 Aditya. All Rights Reserved.</span><span>SOFTWARE DEVELOPER</span></div>
      </footer>

      {drawerOpen && <div className="overlay" onClick={() => setDrawerOpen(false)} />}
      <aside className={`nav-drawer ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
        <button className="drawer-close" aria-label="Close navigation" onClick={() => setDrawerOpen(false)}><X size={19} /></button>
        <div className="drawer-main-links">
          {['work', 'engineering', 'experience', 'skills', 'contact'].map((id, index) => <a key={id} href={`#${id}`} onClick={() => setDrawerOpen(false)}><span>0{index + 1}</span>{id === 'engineering' ? 'AI & Agents' : id[0].toUpperCase() + id.slice(1)}</a>)}
        </div>
        <div className="drawer-footer mono"><span>FULL-STACK & AI ENGINEER</span><a href="#contact" onClick={() => setDrawerOpen(false)}>DOWNLOAD RESUME</a><a href="#contact" onClick={() => setDrawerOpen(false)}>CONTACT</a></div>
      </aside>

      {searchOpen && <div className="search-overlay" onClick={() => setSearchOpen(false)}><div className="command-box" onClick={(event) => event.stopPropagation()}><div className="command-top"><Command size={18} /><input autoFocus placeholder="Jump to a section or project" /><kbd>ESC</kbd></div><div className="command-list"><a href="#work" onClick={() => setSearchOpen(false)}><span>01</span>Work <ChevronRight size={15} /></a><a href="#engineering" onClick={() => setSearchOpen(false)}><span>02</span>Engineering & AI <ChevronRight size={15} /></a><a href="#experience" onClick={() => setSearchOpen(false)}><span>03</span>Experience <ChevronRight size={15} /></a><a href="#contact" onClick={() => setSearchOpen(false)}><span>04</span>Contact <ChevronRight size={15} /></a></div></div></div>}

      {selectedProject && <div className="modal-overlay" onClick={() => setSelectedProject(null)}><article className="project-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={19} /></button><div className={`modal-art project-art ${selectedProject.art}`}><div className="art-label mono">CASE STUDY / {selectedProject.shortTitle}</div><div className="ai-line line-one" /><div className="ai-line line-two" /><div className="ai-chat mono">{selectedProject.metric.toUpperCase()}</div></div><div className="modal-content"><span className="mono">{selectedProject.tag}</span><h2>{selectedProject.title}</h2><p>{selectedProject.description}</p><div className="modal-stack"><span className="mono">STACK</span><div>{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div></div><div className="modal-actions">{selectedProject.liveUrl && <a className="primary-button" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">LIVE DEMO <CircleArrowOutUpRight size={16} /></a>}{selectedProject.githubUrl && <a className="secondary-button" href={selectedProject.githubUrl} target="_blank" rel="noreferrer">GITHUB REPOSITORY <Github size={16} /></a>}</div></div></article></div>}
    </div>
    {createPortal(
      <div className="cursor-effects" aria-hidden="true">
        <div className="custom-cursor" ref={cursorRef} />
        <div className="cursor-sparkles" ref={sparklesRef} />
      </div>,
      document.body,
    )}
    </>
  );
}

function SectionIntro({ number, title, label, accent }: { number: string; title: string; label: string; accent?: 'yellow' }) {
  return <div className="section-intro"><div><span className="section-number mono">{number}</span><h2>{title}{accent === 'yellow' && <i className="title-dot" />}</h2></div><span className="section-label mono">{label}</span></div>;
}

function ExperienceItem({ number, role, company, date, location, highlights }: { number: string; role: string; company: string; date: string; location: string; highlights: JSX.Element[] }) {
  return <article className="experience-item"><div className="experience-heading"><span className="section-number mono">{number}</span><div><h3>{role}</h3><p className="serif-subtitle">{company}</p></div><div className="experience-meta mono"><span>{date}</span><span>{location}</span></div></div><ul>{highlights.map((highlight, index) => <li key={index}><span>0{index + 1}</span><p>{highlight}</p></li>)}</ul></article>;
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return <div className="skill-group"><span className="mono">{title}</span><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>;
}

function FooterRow({ label, links }: { label: string; links: string[] }) {
  return <div className="footer-row"><strong>{label}</strong><span className="footer-separator">|</span><div>{links.map((link) => {
    const href =
      link === 'GitHub' ? 'https://github.com/Aditya44234'
      : link === 'Portfolio' ? 'https://adidev-six.vercel.app'
      : link === 'LinkedIn' ? '#contact'
      : '#contact';
    return <a href={href} key={link} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{link}</a>;
  })}</div></div>;
}

export default App;
