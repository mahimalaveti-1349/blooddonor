import React from 'react';

const Header = ({ page, setPage }) => {
  return (
    <header>
      <div className="nav-container">
        <button onClick={() => setPage('home')} className="logo" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          🩸 Blood Donor Finder
        </button>
        <nav>
          <ul className="nav-menu">
            <li>
              <button
                onClick={() => setPage('home')}
                className={`nav-link ${page === 'home' ? 'active' : ''}`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => setPage('search')}
                className={`nav-link ${page === 'search' ? 'active' : ''}`}
              >
                Find Donors
              </button>
            </li>
            <li>
              <button
                onClick={() => setPage('register')}
                className={`nav-link ${page === 'register' ? 'active' : ''}`}
              >
                Register as Donor
              </button>
            </li>
            <li>
              <button
                onClick={() => setPage('feed')}
                className={`nav-link ${page === 'feed' ? 'active' : ''}`}
              >
                Emergency Feed
              </button>
            </li>
            <li>
              <button
                onClick={() => setPage('new-request')}
                className={`nav-link ${page === 'new-request' ? 'active' : ''}`}
                style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}
              >
                Request Blood
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
