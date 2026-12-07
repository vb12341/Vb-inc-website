import { ArrowRight } from 'lucide-react';
import { VERTICALS, type VerticalId } from '../data/portfolio';

interface ApproachPageProps {
  onSelectVertical: (vertical: VerticalId) => void;
  onNavigate: (page: 'home' | 'approach' | 'portfolio' | 'contact') => void;
}

export function ApproachPage({ onSelectVertical, onNavigate }: ApproachPageProps) {
  return (
    <div className="page-offset">
      <section className="page-section">
        <div className="container">
          <h1 className="section-heading" style={{ fontSize: 'var(--text-hero)', maxWidth: '15ch' }}>
            Disciplined capital held with patience.
          </h1>
          <p className="body-copy" style={{ marginTop: 24 }}>
            Our mandate bridges two complementary portfolios: compounding operating
            businesses and technology alongside scarce cultural, hospitality, and
            sporting assets that deepen in value across generations.
          </p>
        </div>
      </section>

      <section className="page-section-stone">
        <div className="container">
          <div className="approach-tracks">
            <div className="track-pane">
              <h2 className="section-heading">Institutional capital</h2>
              <p className="body-copy">
                Concentrated positions in durable operating companies, founder-owned
                private equity platforms, specialist venture managers, and technology
                teams solving mission-critical problems.
              </p>
              <p className="track-sectors">Private Equity, Venture Capital, Tech</p>
            </div>

            <div className="track-pane track-pane-forest">
              <h2 className="section-heading">Cultural and experiential assets</h2>
              <p className="body-copy-light">
                Direct stewardship across irreplaceable hospitality venues, independent
                media and rights libraries, global sports franchises, and museum-grade
                collectibles where scarcity and provenance reinforce long-term value.
              </p>
              <p className="track-sectors">Media, Hospitality, Collectibles, Sports</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="portfolio-header-row">
            <h2 className="section-heading">Mandate across seven verticals</h2>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate('contact')}
            >
              <span>Write to the office</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="mandate-list">
            {VERTICALS.map((vertical) => (
              <div key={vertical.id} className="mandate-row">
                <div>
                  <h3 className="section-heading">{vertical.id}</h3>
                  <p className="meta-small" style={{ marginTop: 6 }}>
                    {vertical.pillarGroup}
                  </p>
                </div>
                <div>
                  <p className="body-copy">{vertical.mandateThesis}</p>
                  <p className="meta-accent" style={{ marginTop: 10 }}>
                    {vertical.typicalStructures}
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-action"
                  onClick={() => onSelectVertical(vertical.id)}
                >
                  <span>View holdings</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
