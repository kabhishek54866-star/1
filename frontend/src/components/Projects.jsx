import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { fetchProjects } from '../api';
import './Projects.css';

// fallback projects if API is unavailable
const fallbackProjects = [
  {
    _id: '1',
    title: 'General Store Management System',
    bullets: [
      'Built a web app to help a local store sell products online and manage their offline stock.',
      'Created an admin dashboard using Spring Boot and MySQL to safely store data.',
      'Added a checkout system with UPI payments and Cash on Delivery.',
      'Built an automatic order tracking system, saving 70% of manual tracking work.'
    ],
    tags: ['Spring Boot', 'MySQL', 'UPI', 'React'],
    link: '#', github: '#', featured: true
  },
  {
    _id: '2',
    title: 'ExamGuard AI',
    bullets: [
      'Created a secure online testing platform to prevent cheating during remote exams.',
      'Engineered a Node.js platform using TensorFlow.js and face-api.js for real-time AI proctoring.',
      'Designed the system to watch students in real-time and grade tests automatically.'
    ],
    tags: ['AI', 'Node.js', 'TensorFlow.js'],
    link: '#', github: '#', featured: true
  },
  {
    _id: '3',
    title: 'Nexus Board (Agent-First Workspace)',
    bullets: [
      'Architected a web app with autonomous AI agents using the Gemini API.',
      'Built interactive task card components for workflow automation.'
    ],
    tags: ['Gemini API', 'Agentic UI', 'Vanilla JS'],
    link: '#', github: '#', featured: false
  },
  {
    _id: '4',
    title: 'TutorHub Dashboard',
    bullets: [
      'Developed a React and Express dashboard for educator operations.',
      'Utilized Recharts for dynamic data visualization.'
    ],
    tags: ['React', 'Express', 'Recharts'],
    link: '#', github: '#', featured: false
  },
  {
    _id: '5',
    title: 'NexTrack | Indian Railways',
    bullets: [
      'Created a live-tracking dashboard using Vanilla JS and glassmorphism UI.',
      'Designed a dynamic mock data generator for realistic train data.'
    ],
    tags: ['Vanilla JS', 'DOM', 'UI/UX'],
    link: '#', github: '#', featured: false
  },
  {
    _id: '6',
    title: 'Attendance Nexus',
    bullets: [
      'Built a web app for calculating required attendance percentages.',
      'Designed a responsive interface that updates in real-time.'
    ],
    tags: ['Web App', 'Responsive UI'],
    link: '#', github: '#', featured: true
  },
  {
    _id: '7',
    title: 'Oxford Public School',
    bullets: [
      'Built a premium, SEO-optimized landing page with HTML5 Canvas particle systems and magnetic button physics.'
    ],
    tags: ['HTML5 Canvas', 'Animations', 'SEO'],
    link: '#', github: '#', featured: true
  }
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch(() => setProjects(fallbackProjects));
  }, []);

  const filtered = filter === 'all'
    ? projects
    : filter === 'featured'
      ? projects.filter(p => p.featured)
      : projects.filter(p => p.tags?.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  // collect all unique tags
  const allTags = [...new Set(projects.flatMap(p => p.tags || []))];

  return (
    <section className="projects section" id="projects" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section__title">Featured Projects</h2>
        <p className="section__subtitle">
          A selection of projects I've built — each solving a unique problem.
        </p>
      </motion.div>

      <motion.div
        className="projects__filters"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <button
          className={`skills__filter ${filter === 'all' ? 'skills__filter--active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`skills__filter ${filter === 'featured' ? 'skills__filter--active' : ''}`}
          onClick={() => setFilter('featured')}
        >
          ⭐ Featured
        </button>
        {allTags.slice(0, 6).map(tag => (
          <button
            key={tag}
            className={`skills__filter ${filter === tag ? 'skills__filter--active' : ''}`}
            onClick={() => setFilter(filter === tag ? 'all' : tag)}
          >
            {tag}
          </button>
        ))}
      </motion.div>

      <div className="projects__grid">
        {filtered.map((project, i) => (
          <motion.article
            key={project._id || i}
            className={`project-card glass-card ${project.featured ? 'project-card--featured' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <div className="project-card__header">
              <HiCode className="project-card__icon" />
              <div className="project-card__links">
                {project.github && project.github !== '#' && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="project-card__link">
                    <FaGithub />
                  </a>
                )}
                {project.link && project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label="Live Demo" className="project-card__link">
                    <HiExternalLink />
                  </a>
                )}
              </div>
            </div>

            <h3 className="project-card__title">{project.title}</h3>

            <ul className="project-card__bullets">
              {project.bullets?.map((bullet, bi) => (
                <li key={bi}>{bullet}</li>
              ))}
            </ul>

            <div className="project-card__tags">
              {project.tags?.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>

            {project.featured && (
              <div className="project-card__featured-badge">Featured</div>
            )}
          </motion.article>
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.p
          className="projects__empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No projects match this filter. Try another category!
        </motion.p>
      )}
    </section>
  );
}
