import React from 'react';

const programs = [
  {
    title:    'Bodybuilding',
    desc:     'Build muscle mass and strength with professional guidance. Our bodybuilding program is tailored to maximize hypertrophy and help you sculpt the physique you\'ve always wanted.',
    img:      '/icons/body.png',
    alt:      'Bodybuilding program',
    tag:      'Strength',
  },
  {
    title:    'Yoga & Flexibility',
    desc:     'Improve your balance, flexibility, and mental health. Our yoga sessions are led by certified instructors who adapt every class to all fitness levels.',
    img:      '/icons/flexibility.png',
    alt:      'Yoga and Flexibility program',
    tag:      'Wellness',
  },
  {
    title:    'Cardio Burn',
    desc:     'High-intensity workouts designed to burn fat and boost stamina. Cardio Burn combines HIIT, circuit training, and endurance work for maximum calorie expenditure.',
    img:      '/icons/cardio.png',
    alt:      'Cardio Burn program',
    tag:      'Cardio',
  },
];

const perks = [
  { icon: 'fas fa-user-check',      text: 'Certified Instructors'        },
  { icon: 'fas fa-calendar-alt',    text: 'Flexible Schedules'           },
  { icon: 'fas fa-chart-line',      text: 'Progress Tracking'            },
  { icon: 'fas fa-apple-alt',       text: 'Nutrition Guidance'           },
  { icon: 'fas fa-headset',         text: '24/7 Support'                 },
  { icon: 'fas fa-infinity',        text: 'Unlimited Class Access'       },
];

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */

/**
 * Programs
 * --------
 * Displays the three flagship training programs:
 * Bodybuilding, Yoga & Flexibility, and Cardio Burn.
 * Each card features an image with hover zoom, description, and a CTA.
 */
function Programs() {
  return (
    <>
      {/* ══════════════════════════════════════
          PAGE HERO
      ══════════════════════════════════════ */}
      <section className="programs-hero">
        <div className="container">
          <h1 className="section-title text-center">
            Our Training{' '}
            <span className="text-accent">Programs</span>
          </h1>
          <p className="section-subtitle text-center">
            Choose the perfect program to reach your fitness goals and start
            transforming your body today.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROGRAM CARDS
      ══════════════════════════════════════ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="programs-grid">
            {programs.map(({ title, desc, img, alt, tag }) => (
              <article className="program-card" key={title}>

                {/* Image with overlay gradient */}
                <div className="program-img-wrap">
                  <img src={img} alt={alt} />
                  <div className="program-img-overlay" />

                  {/* Tag badge */}
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      background: 'var(--accent)',
                      color: '#000',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      padding: '4px 12px',
                      borderRadius: '20px',
                    }}
                  >
                    {tag}
                  </span>
                </div>

                {/* Body */}
                <div className="program-body">
                  <h2 className="program-title">{title}</h2>
                  <p className="program-desc">{desc}</p>
                  <a href="#" className="btn btn-outline-warning" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>
                    Join Now
                  </a>
                </div>

              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROGRAM PERKS STRIP
      ══════════════════════════════════════ */}
      <section
        style={{
          background: 'var(--bg-dark2)',
          padding: '70px 0',
          borderTop: '1px solid var(--border-dark)',
        }}
      >
        <div className="container">
          <h2 className="section-title text-center">
            Why Train With{' '}
            <span className="text-accent">Us?</span>
          </h2>
          <p className="section-subtitle text-center">
            Every program comes loaded with benefits designed to maximise your
            results.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '24px',
              marginTop: '40px',
            }}
          >
            {perks.map(({ icon, text }) => (
              <div
                key={text}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '28px 16px',
                  border: '1px solid var(--border-dark)',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.transform   = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-dark)';
                  e.currentTarget.style.transform   = 'translateY(0)';
                }}
              >
                <i
                  className={icon}
                  style={{ fontSize: '1.6rem', color: 'var(--accent)' }}
                />
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Programs;
