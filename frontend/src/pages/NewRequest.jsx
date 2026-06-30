import React, { useState } from 'react';

const NewRequest = ({ setPage }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    city: '',
    hospital: '',
    contactPhone: '',
    urgency: '',
  });

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const urgencyLevels = ['Immediate', 'Within 24 Hours', 'Within a week'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    // Basic validation
    if (!formData.patientName || !formData.bloodGroup || !formData.city || !formData.hospital || !formData.contactPhone || !formData.urgency) {
      setError('Please fill in all fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Emergency blood request posted successfully. Keep your phone reachable.');
        setFormData({
          patientName: '',
          bloodGroup: '',
          city: '',
          hospital: '',
          contactPhone: '',
          urgency: '',
        });
        
        // Wait 2 seconds then navigate to requests feed
        setTimeout(() => {
          setPage('feed');
        }, 2000);
      } else {
        setError(data.message || 'Failed to post blood request. Please try again.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please check your backend connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card">
        <h2 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>🚨 Post Emergency Blood Request</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          Submit patient requirements. Your request will be published on the active requests feed, notifying potential donors.
        </p>

        {message && <div className="alert-success">{message}</div>}
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Patient Name <span style={{ color: 'red' }}>*</span></label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="e.g. Robert Smith"
              className="form-control"
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Required Blood Group <span style={{ color: 'red' }}>*</span></label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Select Group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Urgency Level <span style={{ color: 'red' }}>*</span></label>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Select Urgency</option>
                {urgencyLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">City / Location <span style={{ color: 'red' }}>*</span></label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Chicago"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Hospital Name & Branch <span style={{ color: 'red' }}>*</span></label>
            <input
              type="text"
              name="hospital"
              value={formData.hospital}
              onChange={handleChange}
              placeholder="e.g. City General Hospital, Ward 4B"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Requester Contact Phone <span style={{ color: 'red' }}>*</span></label>
            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              placeholder="e.g. +1 987 654 3210"
              className="form-control"
              required
            />
          </div>

          <div className="btn-group" style={{ justifyContent: 'flex-start', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary btn-danger" disabled={submitting}>
              {submitting ? 'Posting...' : 'Submit Request'}
            </button>
            <button type="button" onClick={() => setPage('home')} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewRequest;
