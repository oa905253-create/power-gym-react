import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [searchTerm, setSearch]   = useState('');
  const [scrolled, setScrolled]   = useState(false);
  const navigate                  = useNavigate();

  /* Close mobile menu on route change */
  const handleNavClick = () => setMenuOpen(false);

  /* Add shadow enhancement when user scrolls */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /** Handle search form submission */
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Navigate to programs as a demo search target
      navigate(`/programs?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearch('');
      setMenuOpen(false);
    }
  };

  const navItems = [
    { to: '/',          label: 'Home'       },
    { to: '/programs',  label: 'Programs'   },
    { to: '/pricing',   label: 'Pricing'    },
    { to: '/contact',   label: 'Contact Us' },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar-inner">

          {/* ── Brand ── */}
          <NavLink to="/" className="navbar-brand" onClick={handleNavClick}>
            <img src="/icons/gym.png" alt="Power Gym Logo" />
            <span>
              <span className="brand-power">POWER</span>{' '}
              <span className="brand-gym">GYM</span>
            </span>
          </NavLink>

          {/* ── Desktop Links ── */}
          <ul className="nav-links">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    'nav-link' + (isActive ? ' active' : '')
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* ── Desktop Search ── */}
          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search"
            />
            <button type="submit" className="btn-search">Search</button>
          </form>

          {/* ── Hamburger (mobile) ── */}
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

        </div>
      </nav>

      {/* ── Mobile Dropdown Menu ── */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              'nav-link' + (isActive ? ' active' : '')
            }
            onClick={handleNavClick}
          >
            {label}
          </NavLink>
        ))}

        <form className="mobile-search" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </>
  );
}

export default Navbar;
