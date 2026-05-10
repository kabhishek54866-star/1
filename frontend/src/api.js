const API_BASE = import.meta.env.VITE_API_URL || 'https://portfolio-backend-xxxx.onrender.com';

const fallbackProjects = [
  {
    title: 'General Store Management System',
    bullets: [
      'Built a web app to help a local store sell products online and manage their offline stock.',
      'Created an admin dashboard using Spring Boot and MySQL to safely store data and manage the app\'s backend.',
      'Added a checkout system that easily accepts UPI payments and Cash on Delivery (COD).',
      'Built an automatic order tracking system, saving the store owner about 70% of their manual tracking work.'
    ],
    tags: ['Spring Boot', 'MySQL', 'UPI', 'React'],
    link: '#',
    github: '#',
    featured: true
  },
  {
    title: 'ExamGuard AI',
    bullets: [
      'Created a secure online testing platform designed to prevent cheating during remote exams.',
      'Engineered a secure Node.js platform utilizing TensorFlow.js and face-api.js for real-time AI webcam proctoring.',
      'Designed the system architecture to watch students in real-time and grade their tests automatically.'
    ],
    tags: ['AI', 'Node.js', 'TensorFlow.js'],
    link: '#',
    github: '#',
    featured: true
  },
  {
    title: 'Nexus Board (Agent-First Workspace)',
    bullets: [
      'Architected a web application featuring autonomous AI agents that scan backlogs and stream reasoning logs via the Gemini API.',
      'Built and integrated interactive task card components, optimizing the user experience for workflow automation.'
    ],
    tags: ['Gemini API', 'Agentic UI', 'Vanilla JS'],
    link: '#',
    github: '#',
    featured: false
  },
  {
    title: 'TutorHub Dashboard',
    bullets: [
      'Developed a React and Express dashboard to streamline educator operations and manage student/parent data.',
      'Utilized Recharts for dynamic progress data visualization and Helmet for secure API routing.'
    ],
    tags: ['React', 'Express', 'Recharts'],
    link: '#',
    github: '#',
    featured: false
  },
  {
    title: 'NexTrack | Indian Railways',
    bullets: [
      'Created a live-tracking dashboard using Vanilla JS, DOM manipulation, and a glassmorphism UI.',
      'Designed a dynamic mock data generator to render realistic train routes, schedules, and coach positions.'
    ],
    tags: ['Vanilla JS', 'DOM', 'UI/UX'],
    link: '#',
    github: '#',
    featured: false
  },
  {
    title: 'Attendance Nexus',
    bullets: [
      'Made a web app that helps students figure out exactly how many classes they need to attend to reach their target attendance percentage.',
      'Designed a clean, easy to use interface that works on mobile and updates instantly as you type.'
    ],
    tags: ['Web App', 'Responsive UI'],
    link: '#',
    github: '#',
    featured: true
  },
  {
    title: 'Oxford Public School',
    bullets: [
      'Built a premium, SEO-optimized landing page featuring custom HTML5 Canvas particle systems and magnetic button physics.'
    ],
    tags: ['HTML5 Canvas', 'Animations', 'SEO'],
    link: '#',
    github: '#',
    featured: true
  }
];

const fallbackSkills = [
  { name: 'React.js', category: 'Frontend', proficiency: 85, icon: 'SiReact' },
  { name: 'JavaScript (ES6+)', category: 'Frontend', proficiency: 90, icon: 'SiJavascript' },
  { name: 'HTML5 & CSS3', category: 'Frontend', proficiency: 95, icon: 'SiHtml5' },
  { name: 'Responsive Design', category: 'Frontend', proficiency: 90, icon: 'SiCss' },
  { name: 'Framer Motion', category: 'Frontend', proficiency: 70, icon: 'SiFramer' },
  { name: 'Node.js', category: 'Backend', proficiency: 85, icon: 'SiNodedotjs' },
  { name: 'Express.js', category: 'Backend', proficiency: 85, icon: 'SiExpress' },
  { name: 'Spring Boot', category: 'Backend', proficiency: 75, icon: 'SiSpringboot' },
  { name: 'Java', category: 'Backend', proficiency: 80, icon: 'SiOpenjdk' },
  { name: 'REST APIs', category: 'Backend', proficiency: 85, icon: 'SiPostman' },
  { name: 'MongoDB', category: 'Database', proficiency: 85, icon: 'SiMongodb' },
  { name: 'MySQL', category: 'Database', proficiency: 80, icon: 'SiMysql' },
  { name: 'Mongoose ODM', category: 'Database', proficiency: 80, icon: 'SiMongodb' },
  { name: 'Git & GitHub', category: 'Tools & Platforms', proficiency: 85, icon: 'SiGit' },
  { name: 'VS Code', category: 'Tools & Platforms', proficiency: 90, icon: 'VscCode' },
  { name: 'Vercel', category: 'Tools & Platforms', proficiency: 75, icon: 'SiVercel' },
  { name: 'Postman', category: 'Tools & Platforms', proficiency: 80, icon: 'SiPostman' },
  { name: 'npm', category: 'Tools & Platforms', proficiency: 85, icon: 'SiNpm' }
];

export async function fetchProjects() {
  try {
    const res = await fetch(`${API_BASE}/api/projects`);
    if (!res.ok) throw new Error('failed to fetch projects');
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, using fallback projects data.');
    return fallbackProjects;
  }
}

export async function fetchSkills() {
  try {
    const res = await fetch(`${API_BASE}/api/skills`);
    if (!res.ok) throw new Error('failed to fetch skills');
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, using fallback skills data.');
    return fallbackSkills;
  }
}

export async function submitContact(data) {
  try {
    const res = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.msg || 'failed to send message');
    return json;
  } catch (err) {
    console.warn('Backend unavailable, mocking successful contact submission.');
    // Mock a successful submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { msg: 'Message sent successfully! (Fallback Mode)' };
  }
}
