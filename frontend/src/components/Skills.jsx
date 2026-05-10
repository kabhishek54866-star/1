import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiFramer,
  SiNodedotjs, SiExpress, SiSpringboot, SiOpenjdk, SiPostman,
  SiMongodb, SiMysql,
  SiGit, SiVercel, SiNpm
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { fetchSkills } from '../api';
import './Skills.css';

const iconMap = {
  SiReact: <SiReact />,
  SiJavascript: <SiJavascript />,
  SiHtml5: <SiHtml5 />,
  SiCss: <SiCss />,
  SiFramer: <SiFramer />,
  SiNodedotjs: <SiNodedotjs />,
  SiExpress: <SiExpress />,
  SiSpringboot: <SiSpringboot />,
  SiOpenjdk: <SiOpenjdk />,
  SiPostman: <SiPostman />,
  SiMongodb: <SiMongodb />,
  SiMysql: <SiMysql />,
  SiGit: <SiGit />,
  VscCode: <VscCode />,
  SiVercel: <SiVercel />,
  SiNpm: <SiNpm />,
};

const categoryOrder = ['Frontend', 'Backend', 'Database', 'Tools & Platforms'];

// fallback skills if API is unavailable
const fallbackSkills = [
  { name: 'React.js', category: 'Frontend', icon: 'SiReact' },
  { name: 'JavaScript (ES6+)', category: 'Frontend', icon: 'SiJavascript' },
  { name: 'HTML5 & CSS3', category: 'Frontend', icon: 'SiHtml5' },
  { name: 'Responsive Design', category: 'Frontend', icon: 'SiCss' },
  { name: 'Framer Motion', category: 'Frontend', icon: 'SiFramer' },
  { name: 'Node.js', category: 'Backend', icon: 'SiNodedotjs' },
  { name: 'Express.js', category: 'Backend', icon: 'SiExpress' },
  { name: 'Spring Boot', category: 'Backend', icon: 'SiSpringboot' },
  { name: 'Java', category: 'Backend', icon: 'SiOpenjdk' },
  { name: 'REST APIs', category: 'Backend', icon: 'SiPostman' },
  { name: 'MongoDB', category: 'Database', icon: 'SiMongodb' },
  { name: 'MySQL', category: 'Database', icon: 'SiMysql' },
  { name: 'Mongoose ODM', category: 'Database', icon: 'SiMongodb' },
  { name: 'Git & GitHub', category: 'Tools & Platforms', icon: 'SiGit' },
  { name: 'VS Code', category: 'Tools & Platforms', icon: 'VscCode' },
  { name: 'Vercel', category: 'Tools & Platforms', icon: 'SiVercel' },
  { name: 'Postman', category: 'Tools & Platforms', icon: 'SiPostman' },
  { name: 'npm', category: 'Tools & Platforms', icon: 'SiNpm' }
];

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    fetchSkills()
      .then(setSkills)
      .catch(() => setSkills(fallbackSkills));
  }, []);

  const grouped = categoryOrder.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {});

  const filteredCategories = activeCategory === 'all'
    ? categoryOrder
    : [activeCategory];

  return (
    <section className="skills section" id="skills" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section__title">Skills & Technologies</h2>
        <p className="section__subtitle">
          The tools and technologies I use to bring ideas to life.
        </p>
      </motion.div>

      <motion.div
        className="skills__filters"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <button
          className={`skills__filter ${activeCategory === 'all' ? 'skills__filter--active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          All
        </button>
        {categoryOrder.map(cat => (
          <button
            key={cat}
            className={`skills__filter ${activeCategory === cat ? 'skills__filter--active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      <div className="skills__categories">
        {filteredCategories.map((cat, catIdx) => (
          <motion.div
            key={cat}
            className="skills__category"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + catIdx * 0.1 }}
          >
            <h3 className="skills__category-title">{cat}</h3>
            <div className="skills__grid">
              {grouped[cat]?.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  className="skill-card glass-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="skill-card__icon">
                    {iconMap[skill.icon] || <SiReact />}
                  </div>
                  <span className="skill-card__name">{skill.name}</span>
                  <div className="skill-card__bar">
                    <motion.div
                      className="skill-card__bar-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.proficiency}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 + i * 0.05, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="skill-card__pct">{skill.proficiency}%</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
