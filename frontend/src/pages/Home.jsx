import React, { useState, useEffect } from 'react';

const Home = ({ setPage }) => {
  const [stats, setStats] = useState({ donors: 0, requests: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const backendUrl = 'http://localhost:5000/api';
        
        const [donorsRes, requestsRes] = await Promise.all([
          fetch(`${backendUrl}/donors`),
          fetch(`${backendUrl}/requests`)
        ]);

        const donors = await donorsRes.json();
        const requests = await requestsRes.json();

        setStats({
          donors: donors.length,
          requests: requests.length
        });
      } catch (error) {
        console.error('Error fetching statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <div className="hero">
        <h1>Save Lives, Donate Blood</h1>
        <p>
          Blood Donor Finder connects individuals requiring emergency blood with local donors nearby.
          Search for matching blood groups in your city or register yourself as a life-saving donor today.
        </p>
        <div className="btn-group">
          <button onClick={() => setPage('search')} className="btn btn-primary">
            🔍 Find Donors
          </button>
          <button onClick={() => setPage('new-request')} className="btn btn-danger btn">
            🚨 Request Blood
          </button>
        </div>
      </div>

      <div className="grid-2">
        <div className="card text-center" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
            {loading ? '...' : stats.donors}
          </h2>
          <h3>Registered Donors</h3>
          <p>Generous heroes ready to help in case of emergency requirements.</p>
          <button onClick={() => setPage('register')} className="btn btn-secondary btn-sm" style={{ marginTop: '0.5rem' }}>
            Become a Donor
          </button>
        </div>

        <div className="card text-center" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
            {loading ? '...' : stats.requests}
          </h2>
          <h3>Active Requests</h3>
          <p>Emergency cases requiring immediate blood transfusion assistance.</p>
          <button onClick={() => setPage('feed')} className="btn btn-secondary btn-sm" style={{ marginTop: '0.5rem' }}>
            View Requests
          </button>
        </div>
      </div>

      <div className="card">
        <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>How it Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          <div>
            <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>1. Register or Request</h4>
            <p>Sign up as a donor with your blood type and city, or submit an emergency request detailing patient requirements.</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>2. Search & Match</h4>
            <p>Filter active donors instantly by blood group and city to find matching candidates in close proximity.</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>3. Direct Contact</h4>
            <p>Get contact numbers to coordinate directly with donors or request posters. Time saved is a life saved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
