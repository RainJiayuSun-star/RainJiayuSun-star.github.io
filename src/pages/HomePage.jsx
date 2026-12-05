import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import experiences from '../data/myExperience.json';
import projects from '../data/myProjects.json';
import '../style/HomePageStyle.css';

const research = [
  { id: 'experience-adsl', label: 'Systems · Storage', summary: 'Benchmarking authenticated storage to understand how indexing, historical reads, and cryptographic verification shape performance.' },
  { id: 'netlab', label: 'Networking · Distributed systems', title: 'Wisconsin NetLab', duration: 'Aug 2026 - Present', url: 'https://netlab.cs.wisc.edu/', summary: 'Exploring networking and performance in distributed storage systems for my senior honors thesis with Professor Ming Liu.' },
  { id: 'experience2', label: 'Medical imaging · Machine learning', summary: 'Developing 3D brain tumor segmentation and preprocessing pipelines for medical imaging research.' },
];

function ExperienceDetails({ experience }) {
  return (
    <details className="item-details">
      <summary>Experience details</summary>
      <p className="details-meta">{experience.title} · {experience.duration} · {experience.location}</p>
      <ul>{experience.description.map((point) => <li key={point}>{point}</li>)}</ul>
      <a href={experience.companyLink} target="_blank" rel="noreferrer">Visit the lab <span aria-hidden="true">↗</span></a>
    </details>
  );
}

export default function HomePage() {
  const [emailStatus, setEmailStatus] = useState('');
  useEffect(() => {
    if (!emailStatus) return;
    const timer = setTimeout(() => setEmailStatus(''), 3000);
    return () => clearTimeout(timer);
  }, [emailStatus]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('jsun424@wisc.edu');
      setEmailStatus('Copied');
    } catch {
      setEmailStatus('Copy failed: jsun424@wisc.edu');
    }
  }
  const otherExperience = experiences.filter((item) => !research.some((entry) => entry.id === item.id));
  return (
    <main className="portfolio" id="main-content">
      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-copy">
          <h1 id="intro-title">Jiayu <span>(Rain)</span> Sun</h1>
          <p className="intro-affiliation">Computer Science &amp; Physics @ UW-Madison</p>
          <p>I’m a senior interested in how the design of storage and distributed systems shapes their performance and reliability. I also work on medical imaging AI and enjoy building data-intensive applications.</p>
          <p>Outside of research, I enjoy photography and playing tennis.</p>
          <div className="contact-links" aria-label="Contact links">
            <span className="email-control"><button type="button" className="email-copy" onClick={copyEmail}>Email</button><span className="email-status" role="status">{emailStatus}</span></span>
            <a href="https://github.com/RainJiayuSun-star">GitHub</a>
            <a href="https://www.linkedin.com/in/rain-jy-sun/">LinkedIn</a>
            <a href="https://drive.google.com/file/d/1kxYIHkvPiCGzLJ2sTMJPbZ44veXC-f1q/view?usp=sharing">CV</a>
          </div>
        </div>
        <img className="portrait" src="/rain_1.jpg" alt="Jiayu Sun standing by the water at night" />
      </section>

      <section id="research" className="content-section" aria-labelledby="research-title">
        <div className="section-heading"><div><h2 id="research-title">Research</h2></div></div>
        {research.map((entry) => {
          const experience = experiences.find((item) => item.id === entry.id);
          return <article className="work-row" key={entry.id}>
            <p className="work-label">{entry.label}<br /><span>{experience?.duration || entry.duration}</span></p>
            <div><h3><a href={experience?.companyLink || entry.url}>{entry.title || (entry.id === 'experience-adsl' ? 'Advanced Systems Laboratory' : 'IDiA Laboratory')}</a></h3><p>{entry.summary}</p>{experience && <ExperienceDetails experience={experience} />}</div>
          </article>;
        })}
      </section>

      <section id="projects" className="content-section" aria-labelledby="projects-title">
        <div className="section-heading"><div><h2 id="projects-title">Selected projects</h2></div></div>
        {projects.map((project) => <article className="work-row" key={project.title}>
          <p className="work-label">{project.category || 'Google-mentored capstone'}{project.duration && <><br /><span>{project.duration}</span></>}</p>
          <div><h3>{project.title}</h3><p className="project-subtitle">{project['sub-title']}</p><p>{project.overview}</p>
            <div className="item-links">{project['web-page'] && <a href={project['web-page']}>Visit website <span aria-hidden="true">↗</span></a>}{project['source-link'] && <a href={project['source-link']}>Source code <span aria-hidden="true">↗</span></a>}{project['slide-link'] && <a href={project['slide-link']}>Presentation <span aria-hidden="true">↗</span></a>}</div>
            {(project.description || project['slide-overview']) && <details className="item-details"><summary>More about this project</summary>{project.description && <p>{project.description}</p>}{project['slide-overview'] && <p>{project['slide-overview']}</p>}</details>}
          </div>
        </article>)}
      </section>

      <section id="experience" className="content-section" aria-labelledby="experience-title">
        <div className="section-heading"><div><h2 id="experience-title">Other experiences</h2></div></div>
        {otherExperience.map((experience) => <article className="work-row" key={experience.id}><p className="work-label">{experience.duration}<br /><span>{experience.location}</span></p><div><h3>{experience.title}</h3><p><a href={experience.companyLink}>{experience.companyName}</a></p>{experience.id === 'experience1' && <p>Built interactive features for Epistemic Network Analysis and developed data pipelines supporting research across multiple disciplines.</p>}<ExperienceDetails experience={experience} /></div></article>)}
      </section>
      <section className="personal-note" aria-labelledby="personal-title"><div><h2 id="personal-title">Photography &amp; life</h2><p>I enjoy taking photographs and exploring the world.</p></div><Link to="/photography">Photography <span aria-hidden="true">→</span></Link></section>
      <footer className="portfolio-footer"><span>Jiayu (Rain) Sun · Madison, Wisconsin</span><a href="mailto:jsun424@wisc.edu">Get in touch <span aria-hidden="true">↗</span></a></footer>
    </main>
  );
}
