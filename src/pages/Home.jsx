import React from 'react';
import { Link } from 'react-router-dom';

const offers = [
  {
    icon: 'fas fa-dumbbell',
    title: 'Expert Coaching',
    desc: 'Our certified trainers provide personalized guidance to help you master lifting techniques and optimize your performance.',
  },
  {
    icon: 'fas fa-award',
    title: 'High-Quality Equipment',
    desc: 'We offer top-of-the-line powerlifting equipment to ensure a safe and effective workout experience for every member.',
  },
  {
    icon: 'fas fa-users',
    title: 'Supportive Community',
    desc: 'Join a community of like-minded individuals who are committed to their fitness goals and lift each other up.',
  },
];

const trainers = [
  {
    name:  'Ahmad Khan',
    role:  'Certified Powerlifting Coach',
    img:   '/icons/ahmad.png',
  },
  {
    name:  'Michael Johnson',
    role:  'Strength Training Specialist',
    img:   '/icons/michael.png',
  },
  {
    name:  'Elie Smith',
    role:  'Powerlifting Coach',
    img:   '/icons/elie.png',
  },
];

const testimonials = [
  {
    text:   '"Joining Power Gym was the best decision I\'ve made for my health. The atmosphere is incredibly motivating, and the expert coaching helped me reach my weightlifting goals faster than I ever expected!"',
    name:   'Mark Wilson',
    role:   'Apple Manager',
    avatar: '/icons/client.png',
  },
  {
    text:   '"I love the 24/7 access and the high-quality equipment. It doesn\'t matter how busy my schedule is, I can always squeeze in a world-class workout. The community here is truly supportive."',
    name:   'Bob Smith',
    role:   'Doctor',
    avatar: '/icons/client2.png',
  },
];

const aboutFeatures = [
  'Open to members 24/7',
  'Expert Training & Coaching',
  'Indoor & Outdoor Spaces',
  'Easy Check-in',
  'High-Quality Equipment',
  'Air Conditioning',
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to{' '}
            <span className="word-power">Power</span>{' '}
            GYM
          </h1>

          <p className="hero-subtitle">
            Unlock your potential and build your body with the best trainers
            in the world.
          </p>

          <div className="hero-cta">
            <a href="#" className="btn btn-warning btn-lg">
              Login
            </a>
            <Link to="/programs" className="btn btn-outline btn-lg">
              Our Classes
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          ABOUT / ELEVATE SECTION
      ══════════════════════════════════════ */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">

            {/* Left — image */}
            <div>
              <img
                src="/icons/man.png"
                alt="Athlete lifting weights at Power Gym"
                className="about-img"
              />
            </div>

            {/* Right — text */}
            <div>
              <h2 className="about-title">Elevate Your Journey</h2>
              <p className="about-desc">
                Everything from the layout to the equipment was chosen so
                that you can have the best workouts possible. We believe in
                creating an environment where every rep counts.
              </p>

              <ul className="about-features">
                {aboutFeatures.map((feat) => (
                  <li key={feat}>
                    <span>●</span> {feat}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHAT WE OFFER
      ══════════════════════════════════════ */}
      <section className="offers-section">
        <div className="container">
          <h2 className="section-title text-center">What We Offer</h2>
          <p className="section-subtitle text-center">
            Everything you need to crush your fitness goals under one roof.
          </p>

          <div className="offers-grid">
            {offers.map(({ icon, title, desc }) => (
              <div className="offer-item" key={title}>
                <div className="offer-icon">
                  <i className={icon} />
                </div>
                <h3 className="offer-title">{title}</h3>
                <p className="offer-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROFESSIONAL COACHING / TRAINERS
      ══════════════════════════════════════ */}
      <section className="trainers-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '8px' }}>
            <span
              style={{
                color: 'var(--accent)',
                fontWeight: 700,
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '2px',
              }}
            >
              Meet the Team
            </span>
          </div>
          <h2 className="section-title text-center">
            Professional{' '}
            <span className="text-accent">Coaching</span>
          </h2>
          <p className="section-subtitle text-center">
            Our certified trainers provide personalized guidance to help you
            master lifting techniques and optimize your performance.
          </p>

          <div className="trainers-grid">
            {trainers.map(({ name, role, img }) => (
              <article className="trainer-card" key={name}>
                <div className="trainer-img-wrap">
                  <img src={img} alt={name} />
                </div>
                <div className="trainer-body">
                  <h3 className="trainer-name">{name}</h3>
                  <p className="trainer-role">{role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="testimonials-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '8px' }}>
            <span
              style={{
                color: 'var(--accent)',
                fontWeight: 700,
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '2px',
              }}
            >
              Reviews
            </span>
          </div>
          <h2 className="section-title text-center">What Clients Say</h2>

          <div className="testimonials-grid">
            {testimonials.map(({ text, name, role, avatar }) => (
              <div className="testimonial-card" key={name}>
                <p className="testimonial-text">{text}</p>
                <div className="testimonial-author">
                  <img src={avatar} alt={name} />
                  <div>
                    <p className="author-name">{name}</p>
                    <p className="author-title">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
