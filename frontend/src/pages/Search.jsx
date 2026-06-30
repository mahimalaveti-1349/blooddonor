import React, { useState, useEffect } from 'react';

const Search = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Fetch all available donors by default on mount
  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async (bg = '', ct = '') => {
    setLoading(true);
    setError(null);
    try {
      let url = 'http://localhost:5000/api/donors';
      const params = [];
      if (bg) params.push(`bloodGroup=${encodeURIComponent(bg)}`);
      if (ct) params.push(`city=${encodeURIComponent(ct)}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setDonors(data);
      } else {
        setError(data.message || 'Failed to retrieve donors.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please check your backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
    fetchDonors(bloodGroup, city);
  };

  const handleReset = () => {
    setBloodGroup('');
    setCity('');
    setSearched(false);
    fetchDonors('', '');
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Search Blood Donors</h2>
        <form onSubmit={handleSearch} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: '1', minWidth: '150px', marginBottom: '0' }}>
            <label className="form-label">Blood Group</label>
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              className="form-control"
            >
              <option value="">Any Group</option>
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ flex: '2', minWidth: '200px', marginBottom: '0' }}>
            <label className="form-label">City / Location</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. New York"
              className="form-control"
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem' }}>
              Search
            </button>
            {(bloodGroup || city || searched) && (
              <button type="button" onClick={handleReset} className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
                Reset
              </button>
            )}
          </div>
        </form>
      </div>

      <h3 style={{ marginBottom: '1rem' }}>
        {searched ? 'Search Results' : 'Available Donors'}{' '}
        <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>
          ({donors.length} found)
        </span>
      </h3>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading donors list...</div>
      ) : donors.length === 0 ? (
        <div className="card empty-state">
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No donors found matching your criteria.</p>
          <p>Try searching for a different city or blood group, or check back later.</p>
        </div>
      ) : (
        <div className="feed-grid">
          {donors.map((donor) => (
            <div key={donor._id} className="donor-card">
              <div>
                <div className="card-header">
                  <div className="card-title">{donor.name}</div>
                  <span className="badge badge-blood">{donor.bloodGroup}</span>
                </div>
                <div className="card-detail">
                  📍 <strong>City:</strong> {donor.city}
                </div>
                {donor.email && (
                  <div className="card-detail">
                    ✉️ <strong>Email:</strong> {donor.email}
                  </div>
                )}
              </div>
              <div className="card-actions">
                <div className="card-detail" style={{ margin: 0 }}>
                  📞 <strong>Phone:</strong> {donor.phone}
                </div>
                <a href={`tel:${donor.phone}`} className="btn btn-primary btn-sm">
                  Call Now
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
