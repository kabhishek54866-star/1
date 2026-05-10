import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { submitContact } from '../api';
import './Contact.css';

const socials = [
  { icon: <FaGithub />, label: 'GitHub', href: 'https://github.com/kabhishek54866-star' },
  { icon: <FaLinkedin />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhishek-kumar-8746a1321/' },
  { icon: <HiMail />, label: 'Email', href: 'mailto:kabhishek54866@gmail.com' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [sending, setSending] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', msg: '' });

    try {
      const res = await submitContact(form);
      setStatus({ type: 'success', msg: res.msg || 'Message sent! I\'ll get back to you soon.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', msg: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact section" id="contact" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section__title">Get In Touch</h2>
        <p className="section__subtitle">
          Have a question or want to work together? Drop me a message!
        </p>
      </motion.div>

      <div className="contact__grid">
        {/* contact info */}
        <motion.div
          className="contact__info"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="contact__info-card glass-card">
            <h3 className="contact__info-title">Let's Connect</h3>
            <p className="contact__info-text">
              I'm currently open to internship opportunities and collaborative projects.
              Feel free to reach out through the form or any of my social links.
            </p>

            <div className="contact__details">
              <div className="contact__detail">
                <HiMail className="contact__detail-icon" />
                <span>kabhishek54866@gmail.com</span>
              </div>
              <div className="contact__detail">
                <HiLocationMarker className="contact__detail-icon" />
                <span>India</span>
              </div>
            </div>

            <div className="contact__socials">
              {socials.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social"
                  aria-label={social.label}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* contact form */}
        <motion.form
          className="contact__form glass-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <div className="contact__field">
            <label htmlFor="contact-name" className="contact__label">Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              className="contact__input"
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-email" className="contact__label">Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              required
              className="contact__input"
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-message" className="contact__label">Message</label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity..."
              required
              rows={5}
              className="contact__input contact__textarea"
            />
          </div>

          {status.msg && (
            <div className={`contact__status contact__status--${status.type}`}>
              {status.msg}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary contact__submit"
            disabled={sending}
          >
            {sending ? (
              <>
                <span className="contact__spinner" />
                Sending...
              </>
            ) : (
              'Send Message'
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
