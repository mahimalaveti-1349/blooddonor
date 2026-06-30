import React, { useState, useEffect } from 'react';

const RequestFeed = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/requests');
      const data = await response.json();

      if (response.ok) {
        setRequests(data);
      } else {
        setError(data.message || 'Failed to load requests.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please check your backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleFulfill = async (id) => {
    if (!window.confirm('Are you sure you want to mark this request as fulfilled/resolved?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/requests/${id}/fulfill`, {
        method: 'PUT',
      });

      if (response.ok) {
        // Remove from list or update local state
        setRequests(requests.filter((req) => req._id !== id));
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to update request.');
      }
    } catch (err) {
      alert('Error updating request. Please try again.');
    }
  };

  const getUrgencyBadgeClass = (urgency) => {
    if (urgency === 'Immediate') return 'badge-urgency-immediate';
    if (urgency === 'Within 24 Hours') return 'badge-urgency-24h';
    return 'badge-urgency-week';
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>🚨 Emergency Blood Requests</h2>
          <p style={{ margin: 0 }}>These patients require urgent blood donation. Please share or reach out if you can help.</p>
        </div>
        <button onClick={fetchRequests} className="btn btn-secondary btn-sm">
          🔄 Refresh
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading active emergency requests...</div>
      ) : requests.length === 0 ? (
        <div className="card empty-state">
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No active emergency blood requests!</p>
          <p>This is great news. It means all requested needs are currently fulfilled.</p>
        </div>
      ) : (
        <div className="feed-grid">
          {requests.map((req) => (
            <div key={req._id} className="request-card">
              <div>
                <div className="card-header">
                  <div className="card-title">Patient: {req.patientName}</div>
                  <span className="badge badge-blood">{req.bloodGroup}</span>
                </div>
                
                <div style={{ marginBottom: '0.75rem' }}>
                  <span className={`badge ${getUrgencyBadgeClass(req.urgency)}`}>
                    Urgency: {req.urgency}
                  </span>
                </div>

                <div className="card-detail">
                  📍 <strong>Location (City):</strong> {req.city}
                </div>
                <div className="card-detail">
                  🏥 <strong>Hospital:</strong> {req.hospital}
                </div>
                <div className="card-detail" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  🕒 <strong>Posted:</strong> {new Date(req.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="card-actions">
                <div className="card-detail" style={{ margin: 0 }}>
                  📞 <strong>Contact:</strong> {req.contactPhone}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a href={`tel:${req.contactPhone}`} className="btn btn-primary btn-sm">
                    Call
                  </a>
                  <button
                    onClick={() => handleFulfill(req._id)}
                    className="btn btn-secondary btn-sm"
                    title="Mark as Fulfilled"
                  >
                    ✓ Resolved
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestFeed;
