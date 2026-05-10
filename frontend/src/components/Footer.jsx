import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import './Footer.css';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/kabhishek54866-star', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/abhishek-kumar-8746a1321/', label: 'LinkedIn' },
  { icon: <HiMail />, href: 'mailto:kabhishek54866@gmail.com', label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#hero" className="footer__logo" onClick={(e) => handleClick(e, '#hero')}>
              <span className="navbar__logo-bracket">&lt;</span>
              <span className="navbar__logo-text">Portfolio</span>
              <span className="navbar__logo-bracket">/&gt;</span>
            </a>
            <p className="footer__tagline">
              Building modern web experiences with clean code and creative design.
            </p>
          </div>

          <div className="footer__links">
            <h4 className="footer__links-title">Quick Links</h4>
            <ul>
              {quickLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleClick(e, link.href)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__social">
            <h4 className="footer__links-title">Connect</h4>
            <div className="footer__social-icons">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="footer__social-icon"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p>
            © {year} Portfolio. Made with <FaHeart className="footer__heart" /> using React & Express
          </p>
          <p className="footer__tech">
            React · Express · MongoDB · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
