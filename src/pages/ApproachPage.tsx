import { ArrowRight } from 'lucide-react';
import { VERTICALS, type VerticalId } from '../data/portfolio';

interface ApproachPageProps {
  onSelectVertical: (vertical: VerticalId) => void;
  onNavigate: (page: 'home' | 'approach' | 'portfolio' | 'contact') => void;
}

export function ApproachPage({ onSelectVertical, onNavigate }: ApproachPageProps) {
  return (
    <>
      <section className="approach-hero">
        <div className="container">
          <span className="micro">Investment Mandate</span>
          <h1 className="hero-headline" style={{ maxWidth: '18ch', marginTop: 14 }}>
            Disciplined capital, held with patience and taste.
          </h1>
          <p className="hero-subcopy" style={{ marginBottom: 0 }}>
            Our mandate bridges two complementary worlds: compounding cash-flowing
            enterprises and frontier technology alongside scarce cultural, hospitality,
            and sporting assets that deepen in relevance with every generation.
          </p>
        </div>
      </section>

      <section className="page-section-tight">
        <div className="container">
          <div className="approach-tracks">
            <div className="track-card">
              <span className="micro">Track I</span>
              <h2 className="track-title">Institutional Capital</h2>
              <p className="track-body">
                Concentrated positions in durable operating companies, founder-owned
                private equity platforms, specialist venture managers, and high-conviction
                technology companies solving mission-critical problems.
              </p>
              <div className="track-pills">
                <span className="track-pill">Private Equity</span>
                <span className="track-pill">Venture Capital</span>
                <span className="track-pill">Tech</span>
              </div>
            </div>

            <div className="track-card track-card-dark">
              <span className="micro-light">Track II</span>
              <h2 className="track-title">Cultural &amp; Experiential Assets</h2>
              <p className="track-body">
                Direct stewardship across irreplaceable hospitality venues, independent
                media and IP libraries, global sports franchises, and museum-grade
                collectibles where scarcity and patronage reinforce long-term value.
              </p>
              <div className="track-pills">
                <span className="track-pill">Media</span>
                <span className="track-pill">Hospitality</span>
                <span className="track-pill">Collectibles</span>
                <span className="track-pill">Sports</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="micro">Mandate Breakdown</span>
              <h2 className="section-title">The Seven Verticals</h2>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('contact')}
            >
              <span>Private Inquiries</span>
            </button>
          </div>

          <div className="mandate-list">
            {VERTICALS.map((vertical) => (
              <div key={vertical.id} className="mandate-row">
                <span className="micro">{vertical.index}</span>
                <div>
                  <h3 className="mandate-name">{vertical.id}</h3>
                  <span className="mandate-group">{vertical.pillarGroup}</span>
                </div>
                <div>
                  <p className="mandate-copy">{vertical.mandateThesis}</p>
                  <span className="mandate-struct">{vertical.typicalStructures}</span>
                </div>
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => onSelectVertical(vertical.id)}
                >
                  <span>Holdings</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
