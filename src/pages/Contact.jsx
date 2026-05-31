import React, { useState } from 'react';


const stats = [
  { number: '5,000+', label: 'Active Members' },
  { number: '50+',    label: 'Expert Trainers' },
  { number: '15+',    label: 'Years of Excellence' },
  { number: '30+',    label: 'Classes Per Week' },
];

const contactInfo = [
  { icon: 'fas fa-map-marker-alt', label: 'Location',   value: '123 Power Street, Beirut, Lebanon' },
  { icon: 'fas fa-phone',          label: 'Phone',       value: '+01 237 359 268' },
  { icon: 'fas fa-envelope',       label: 'Email',       value: 'support@powergym.com' },
  { icon: 'fas fa-clock',          label: 'Hours',       value: 'Open 24 / 7' },
];



function ContactForm() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setDone]  = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app this would call an API endpoint
    setDone(true);
  };

  if (submitted) {
    return (
      <div
        style={{
          background: 'rgba(255,193,7,0.08)',
          border: '2px solid var(--accent)',
          borderRadius: 'var(--radius-md)',
          padding: '48px',
          textAlign: 'center',
        }}
      >
        <i
          className="fas fa-check-circle"
          style={{ fontSize: '3rem', color: 'var(--accent)', marginBottom: '16px', display: 'block' }}
        />
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '10px' }}>
          Message Sent!
        </h3>
        <p style={{ color: 'var(--text-muted)' }}>
          Thank you for reaching out. Our team will get back to you within 24 hours.
        </p>
        <button
          onClick={() => { setDone(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
          className="btn btn-outline-warning"
          style={{ marginTop: '24px' }}
        >
          Send Another
        </button>
      </div>
    );
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--border-dark)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-white)',
    padding: '12px 16px',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.3s',
    fontFamily: 'inherit',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.82rem',
    fontWeight: 600,
    color: 'var(--text-light)',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Name + Email row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <label htmlFor="name" style={labelStyle}>Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e)  => (e.target.style.borderColor = 'var(--accent)')}
            onBlur={(e)   => (e.target.style.borderColor = 'var(--border-dark)')}
          />
        </div>
        <div>
          <label htmlFor="email" style={labelStyle}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e)  => (e.target.style.borderColor = 'var(--accent)')}
            onBlur={(e)   => (e.target.style.borderColor = 'var(--border-dark)')}
          />
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" style={labelStyle}>Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="What is this about?"
          value={form.subject}
          onChange={handleChange}
          style={inputStyle}
          onFocus={(e)  => (e.target.style.borderColor = 'var(--accent)')}
          onBlur={(e)   => (e.target.style.borderColor = 'var(--border-dark)')}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" style={labelStyle}>Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Write your message here..."
          value={form.message}
          onChange={handleChange}
          style={{ ...inputStyle, resize: 'vertical', minHeight: '130px' }}
          onFocus={(e)  => (e.target.style.borderColor = 'var(--accent)')}
          onBlur={(e)   => (e.target.style.borderColor = 'var(--border-dark)')}
        />
      </div>

      <button type="submit" className="btn btn-warning btn-lg" style={{ alignSelf: 'flex-start' }}>
        <i className="fas fa-paper-plane" style={{ marginRight: '8px' }} />
        Send Message
      </button>

    </form>
  );
}

/* ─────────────────────────────────────────────
   CONTACT (ABOUT US) COMPONENT
───────────────────────────────────────────── */

/**
 * Contact
 * -------
 * Page sections:
 *  1. About Us — story text + stats row
 *  2. CTA Banner — "Join the Gym Family" with background image
 *  3. Contact section — info cards + contact form
 */
function Contact() {
  return (
    <>
      {/* ══════════════════════════════════════
          ABOUT US SECTION
      ══════════════════════════════════════ */}
      <section className="about-page-hero">
        <div className="container">
          <div className="about-page-text">
            <h1 className="about-page-title">
              About <span className="text-accent">Us</span>
            </h1>
            <p className="about-page-desc">
              Lift House was founded with the intention of providing a motivating
              environment for athletes of all levels, but we encourage anyone who
              is pursuing their health and wellness goals to join our supportive
              community. We wanted to bring something to the table that commercial
              gyms don't — a blend of modern amenities with the old-school feel.
            </p>
            <a href="#contact-form" className="learn-more-link">
              Get in touch <span>→</span>
            </a>
          </div>

          {/* Stats Row */}
          <div className="stats-row">
            {stats.map(({ number, label }) => (
              <div className="stat-item" key={label}>
                <div className="stat-number">{number}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA BANNER — JOIN THE FAMILY
      ══════════════════════════════════════ */}
      <section className="cta-banner">
        <div className="cta-banner-bg" />
        <div className="cta-banner-overlay" />
        <div className="cta-banner-content">
          <h2 className="cta-title">
            Join the Gymnastic<br />Family
          </h2>
          <p className="cta-desc">
            Start your transformation today with our expert trainers and
            world-class equipment. The best time to start was yesterday —
            the second best time is now.
          </p>
          <a href="#contact-form" className="btn btn-warning btn-lg">
            Be A Member
          </a>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT INFO + FORM
      ══════════════════════════════════════ */}
      <section id="contact-form" className="section">
        <div className="container">

          <h2 className="section-title text-center">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="section-subtitle text-center">
            Have questions? Fill out the form or use any of the details below.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.6fr',
              gap: '48px',
              alignItems: 'start',
            }}
          >
            {/* ── Left: Contact info cards ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {contactInfo.map(({ icon, label, value }) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-dark)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '20px',
                    transition: 'border-color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-dark)')}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'rgba(255,193,7,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--accent)',
                      fontSize: '1rem',
                    }}
                  >
                    <i className={icon} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>
                      {label}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Right: Contact form ── */}
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-dark)',
                borderRadius: 'var(--radius-md)',
                padding: '40px',
              }}
            >
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '24px' }}>
                Send Us a Message
              </h3>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
