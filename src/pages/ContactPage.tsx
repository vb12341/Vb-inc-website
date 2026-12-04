import { useState, type FormEvent } from 'react';
import { BRAND } from '../config/brand';
import { VERTICALS } from '../data/portfolio';

export function ContactPage() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [vertical, setVertical] = useState('General Correspondence');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please include your name and a brief note before sending correspondence.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="micro">Private Correspondence</span>
            <h1 className="section-title" style={{ marginTop: 12 }}>
              Inquiries &amp; Introductions
            </h1>
            <p className="section-subtitle">{BRAND.inquiriesNotice}</p>

            <div className="office-list">
              <div className="office-row">
                <span className="office-label">Direct Desk</span>
                <span className="office-value">{BRAND.email}</span>
              </div>
              <div className="office-row">
                <span className="office-label">Americas</span>
                <span className="office-value">New York</span>
              </div>
              <div className="office-row">
                <span className="office-label">Europe</span>
                <span className="office-value">London · Geneva</span>
              </div>
            </div>
          </div>

          <div className="correspondence-card">
            {submitted ? (
              <div className="receipt-box">
                <span className="micro">Correspondence Logged</span>
                <h2 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Thank you, {name.trim()}.
                </h2>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>
                  Your note regarding <strong>{vertical}</strong> has been prepared for
                  the {BRAND.name} desk. Once connected to your preferred email endpoint,
                  inquiries will route directly to your office.
                </p>
                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setName('');
                      setOrganization('');
                      setMessage('');
                      setSubmitted(false);
                    }}
                  >
                    New Note
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-stack" onSubmit={handleSubmit} noValidate>
                <div>
                  <span className="micro">Direct Note</span>
                  <h2 className="serif" style={{ margin: '6px 0 0', fontSize: 28 }}>
                    Write to the Office
                  </h2>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Claire Laurent"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-org" className="field-label">
                    Firm or Affiliation
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    className="field-input"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Optional"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-vertical" className="field-label">
                    Subject Area
                  </label>
                  <select
                    id="contact-vertical"
                    className="field-select"
                    value={vertical}
                    onChange={(e) => setVertical(e.target.value)}
                  >
                    <option value="General Correspondence">General Correspondence</option>
                    {VERTICALS.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    Correspondence
                  </label>
                  <textarea
                    id="contact-message"
                    className="field-textarea"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Share context on your company, co-investment, or introduction."
                  />
                </div>

                {error && <span className="field-error">{error}</span>}

                <div>
                  <button type="submit" className="btn-primary">
                    Send Correspondence
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
