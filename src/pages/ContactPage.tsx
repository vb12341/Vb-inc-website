import { useState, type FormEvent } from 'react';
import { BRAND } from '../config/brand';
import { VERTICALS } from '../data/portfolio';

export function ContactPage() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [vertical, setVertical] = useState('General correspondence');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Include your name and a brief note before sending correspondence.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="page-offset">
      <section className="page-section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h1 className="section-heading">Private inquiries</h1>
              <p className="body-copy" style={{ marginTop: 18 }}>
                {BRAND.inquiriesNotice}
              </p>

              <div className="office-directory">
                <div className="office-row">
                  <span className="meta-accent">Direct desk</span>
                  <span className="subhead">{BRAND.email}</span>
                </div>
                <div className="office-row">
                  <span className="meta-accent">Americas</span>
                  <span className="subhead">New York</span>
                </div>
                <div className="office-row">
                  <span className="meta-accent">Europe</span>
                  <span className="subhead">London and Geneva</span>
                </div>
              </div>
            </div>

            <div>
              {submitted ? (
                <div className="receipt-panel">
                  <h2 className="section-heading">Thank you, {name.trim()}.</h2>
                  <p className="body-copy">
                    Your note regarding {vertical} has been prepared for the {BRAND.name}{' '}
                    desk. Once wired to your preferred inbox, inquiries will route directly
                    to your office.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setName('');
                      setOrganization('');
                      setMessage('');
                      setSubmitted(false);
                    }}
                  >
                    Write another note
                  </button>
                </div>
              ) : (
                <form className="correspondence-form" onSubmit={handleSubmit} noValidate>
                  <h2 className="section-heading">Write to the office</h2>

                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="field-input"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Claire Laurent"
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-org" className="field-label">
                      Firm or affiliation
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      className="field-input"
                      value={organization}
                      onChange={(event) => setOrganization(event.target.value)}
                      placeholder="Optional"
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-vertical" className="field-label">
                      Subject area
                    </label>
                    <select
                      id="contact-vertical"
                      className="field-select"
                      value={vertical}
                      onChange={(event) => setVertical(event.target.value)}
                    >
                      <option value="General correspondence">General correspondence</option>
                      {VERTICALS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.id}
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
                      onChange={(event) => {
                        setMessage(event.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Share context on your company, co-investment, or introduction."
                    />
                  </div>

                  {error && <span className="field-error">{error}</span>}

                  <div>
                    <button type="submit" className="btn-primary">
                      Send correspondence
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
