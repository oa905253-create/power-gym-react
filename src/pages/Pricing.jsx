import React, { useState } from 'react';

const plans = [
  {
    name:     'Basic',
    price:    '19',
    cents:    '.99',
    popular:  false,
    features: [
      'Single Personalized Plan',
      'Tailored to Fitness Goals',
      'Basic Workouts',
      'Meal Suggestions',
      'Email Support',
    ],
  },
  {
    name:     'Pro',
    price:    '39',
    cents:    '.99',
    popular:  true,
    features: [
      'Personal Training & Meals',
      'Weight Tracking',
      'Progress Monitoring',
      'Exclusive Content',
      'Customizable Routines',
      'Email & Chat Support',
    ],
  },
  {
    name:     'Elite',
    price:    '79',
    cents:    '.99',
    popular:  false,
    features: [
      'All Pro Plan Features',
      'One-on-One Coaching',
      'Weekly Check-ins',
      'Priority Support',
      'Expert Guidance',
    ],
  },
];

const faqs = [
  {
    q: 'Can I cancel my membership at any time?',
    a: 'Yes. All plans are month-to-month. You may cancel from your account dashboard or by contacting our support team with no cancellation fees.',
  },
  {
    q: 'Is there a free trial available?',
    a: 'We offer a 7-day free trial for the Pro Plan so you can experience our premium features before committing.',
  },
  {
    q: 'Can I switch plans later?',
    a: 'Absolutely. You can upgrade or downgrade your plan at any time from your account settings; changes take effect at your next billing cycle.',
  },
  {
    q: 'Do you offer student or group discounts?',
    a: 'Yes! We offer a 20% student discount with a valid student ID, and custom pricing for group memberships of 5 or more.',
  },
];

/* ─────────────────────────────────────────────
   FAQ ACCORDION ITEM
───────────────────────────────────────────── */

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        border: `1px solid ${open ? 'var(--accent)' : 'var(--border-dark)'}`,
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      <button
        onClick={() => setOpen((p) => !p)}
        style={{
          width: '100%',
          background: 'var(--bg-card)',
          border: 'none',
          padding: '18px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          color: 'var(--text-white)',
          fontWeight: 600,
          fontSize: '0.95rem',
          textAlign: 'left',
          gap: '12px',
        }}
      >
        <span>{q}</span>
        <i
          className={`fas fa-chevron-${open ? 'up' : 'down'}`}
          style={{ color: 'var(--accent)', flexShrink: 0, transition: 'transform 0.3s' }}
        />
      </button>

      {open && (
        <div
          style={{
            background: 'var(--bg-card)',
            borderTop: '1px solid var(--border-dark)',
            padding: '16px 22px 20px',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            lineHeight: 1.7,
            animation: 'slideDown 0.25s ease',
          }}
        >
          {a}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PRICING COMPONENT
───────────────────────────────────────────── */

/**
 * Pricing
 * -------
 * Displays three membership tiers (Basic / Pro / Elite),
 * a feature-comparison hint strip, and an FAQ accordion.
 */
function Pricing() {
  return (
    <>
      {/* ══════════════════════════════════════
          PAGE HERO
      ══════════════════════════════════════ */}
      <section className="pricing-hero">
        <div className="container">
          <h1 className="section-title text-center">
            Perfect Plan For Your{' '}
            <span className="text-accent">Fitness</span>
          </h1>
          <p className="section-subtitle text-center">
            Choose the perfect plan to match your fitness goals and start
            your journey today.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PRICING CARDS
      ══════════════════════════════════════ */}
      <section style={{ paddingBottom: '80px' }}>
        <div className="container">
          <div className="pricing-grid">
            {plans.map(({ name, price, cents, popular, features }) => (
              <article
                key={name}
                className={`pricing-card${popular ? ' popular' : ''}`}
              >
                {popular && <span className="popular-badge">POPULAR</span>}

                <h2 className="pricing-plan-name">{name} Plan</h2>

                <div className="price-value">
                  ${price}
                  <span>{cents}</span>
                  <div className="price-period">/ month</div>
                </div>

                <ul className="pricing-features">
                  {features.map((feat) => (
                    <li key={feat}>
                      <i className="fas fa-check-circle" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <button
                  className={`btn w-100 ${
                    popular ? 'btn-warning' : 'btn-outline-warning'
                  }`}
                  style={{ width: '100%' }}
                >
                  Join Now
                </button>
              </article>
            ))}
          </div>

          {/* ── Money-back note ── */}
          <p
            style={{
              textAlign: 'center',
              color: 'var(--text-muted)',
              fontSize: '0.85rem',
              marginTop: '-20px',
            }}
          >
            <i
              className="fas fa-shield-alt"
              style={{ color: 'var(--accent)', marginRight: '6px' }}
            />
            30-day money-back guarantee. No questions asked.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ SECTION
      ══════════════════════════════════════ */}
      <section
        style={{
          background: 'var(--bg-dark2)',
          padding: '80px 0',
          borderTop: '1px solid var(--border-dark)',
        }}
      >
        <div className="container">
          <h2 className="section-title text-center">
            Frequently Asked{' '}
            <span className="text-accent">Questions</span>
          </h2>
          <p className="section-subtitle text-center">
            Have more questions? Reach out at support@powergym.com
          </p>

          <div
            style={{
              maxWidth: '720px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {faqs.map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Pricing;
