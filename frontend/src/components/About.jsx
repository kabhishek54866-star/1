import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiLightningBolt, HiAcademicCap, HiCode } from 'react-icons/hi';
import './About.css';

const highlights = [
  {
    icon: <HiCode />,
    title: 'Clean Code',
    desc: 'Writing maintainable, well-structured code with modern best practices.'
  },
  {
    icon: <HiLightningBolt />,
    title: 'Fast Learner',
    desc: 'Quickly adapting to new technologies and frameworks as needed.'
  },
  {
    icon: <HiAcademicCap />,
    title: 'CS Student',
    desc: 'Currently pursuing my degree with a focus on software engineering.'
  }
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="about section" id="about" ref={ref}>
      <motion.div
        className="about__header"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section__title">About Me</h2>
        <p className="section__subtitle">
          A little background about who I am and what drives me.
        </p>
      </motion.div>

      <div className="about__grid">
        <motion.div
          className="about__text"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="about__text-content glass-card">
            <p>
              I'm a passionate <strong>full-stack developer</strong> who loves building
              web applications that solve real-world problems. With a strong foundation
              in both frontend and backend technologies, I create end-to-end solutions
              that are performant, scalable, and user-friendly.
            </p>
            <p>
              My journey in programming started with curiosity about how websites work,
              and it has evolved into a deep passion for software engineering. I enjoy
              working with <strong>React, Node.js, Express, and MongoDB</strong> to
              build modern web applications.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies,
              contributing to projects, or diving deep into system design concepts.
              I'm always eager to learn and grow as a developer.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="about__highlights"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              className="about__highlight glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
            >
              <div className="about__highlight-icon">{item.icon}</div>
              <div>
                <h4 className="about__highlight-title">{item.title}</h4>
                <p className="about__highlight-desc">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
