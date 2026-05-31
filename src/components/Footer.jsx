import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    'Personal Training',
    'Cardio Sessions',
    'Yoga Classes',
    'Bodybuilding',
    'Nutrition Plans',
  ];

  const legal = [
    'General Info',
    'Privacy Policy',
    'Terms of Service',
    'Consultations',
    'How it Works',
  ];

  const socials = [
    { icon: 'fab fa-facebook-f',  href: '#', label: 'Facebook'  },
    { icon: 'fab fa-instagram',   href: '#', label: 'Instagram' },
    { icon: 'fab fa-twitter',     href: '#', label: 'Twitter'   },
    { icon: 'fab fa-linkedin-in', href: '#', label: 'LinkedIn'  },
  ];

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-grid">

          {/* ── Column 1: Brand ── */}
          <div>
            <p className="footer-brand-title">
              <span className="text-accent">POWER </span>
              <span>GYM</span>
            </p>
            <p className="footer-desc">
              Join our professional gym family and get expert advice,
              personalized training plans, and premium facilities to help
              you reach your peak performance.
            </p>
            <div className="footer-socials">
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="social-icon"
                  aria-label={label}
                >
                  <i className={icon} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Services ── */}
          <div>
            <h6 className="footer-heading">Services</h6>
            <ul className="footer-links">
              {services.map((s) => (
                <li key={s}>
                  <a href="#">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Legal ── */}
          <div>
            <h6 className="footer-heading">Legal</h6>
            <ul className="footer-links">
              {legal.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Contact ── */}
          <div className="footer-contact">
            <h6 className="footer-heading">Talk To Us</h6>
            <p>support@powergym.com</p>
            <p>appointment@powergym.com</p>
            <p className="phone">+01 237 359 268</p>
            <p className="phone">+01 592 435 270</p>
          </div>

        </div>

        <div className="footer-bottom">
          <small>
            &copy; {currentYear} Power Gym. All rights reserved. Built with
            ❤️ using React.
          </small>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
