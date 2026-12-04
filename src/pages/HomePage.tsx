import { ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { HOLDINGS, VERTICALS, type Holding, type VerticalId } from '../data/portfolio';
import { ArchitecturalPlate, HeroCrest } from '../components/ArchitecturalPlate';

interface HomePageProps {
  onNavigate: (page: 'home' | 'approach' | 'portfolio' | 'contact') => void;
  onSelectVertical: (vertical: VerticalId) => void;
  onSelectHolding: (holding: Holding) => void;
}

export function HomePage({
  onNavigate,
  onSelectVertical,
  onSelectHolding,
}: HomePageProps) {
  const featured = HOLDINGS.filter((item) => item.featured);

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-meta-row">
                <span className="micro">{BRAND.descriptor}</span>
                <span className="meta-rule" aria-hidden="true" />
                <span className="micro">{BRAND.citiesDisplay}</span>
              </div>
              <h1 className="hero-headline">{BRAND.heroHeadline}</h1>
              <p className="hero-subcopy">{BRAND.heroSubcopy}</p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onNavigate('portfolio')}
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onNavigate('approach')}
                >
                  <span>Our Approach</span>
                </button>
              </div>
            </div>

            <div className="hero-emblem-frame">
              <div className="hero-emblem-inner" style={{ color: 'var(--accent)' }}>
                <HeroCrest monogram={BRAND.monogram} />
                <div className="hero-emblem-caption">
                  <span className="hero-emblem-title">{BRAND.name}</span>
                  <span className="hero-emblem-sub">Permanent Private Capital</span>
                </div>
                <div className="hero-emblem-stats">
                  <div>
                    <span className="emblem-stat-val">07</span>
                    <span className="emblem-stat-label">Core Verticals</span>
                  </div>
                  <div>
                    <span className="emblem-stat-val">Direct &amp; LP</span>
                    <span className="emblem-stat-label">Flexible Mandate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="forest-band">
        <div className="container">
          <div className="forest-grid">
            <div>
              <span className="micro-light">01 / Ethos</span>
              <h2 className="forest-quote">{BRAND.ethosQuote}</h2>
              <p className="forest-lead-note">
                We invest without artificial exit calendars — pairing institutional rigor
                across private equity, venture, and technology with deep personal
                stewardship across media, hospitality, sports, and collectibles.
              </p>
            </div>

            <div className="principles-list">
              <div className="principle-row">
                <div className="principle-heading">
                  <span className="principle-num">I.</span>
                  <h3 className="principle-title">Permanent Horizon</h3>
                </div>
                <p className="principle-copy">
                  Unconstrained by short-term fund cycles, we partner with builders and
                  steward assets designed to compound quietly over decades.
                </p>
              </div>

              <div className="principle-row">
                <div className="principle-heading">
                  <span className="principle-num">II.</span>
                  <h3 className="principle-title">Flexible Capital Alignment</h3>
                </div>
                <p className="principle-copy">
                  Whether leading control buyouts, anchoring specialist managers, or
                  acquiring singular real and collectible assets, structure follows
                  conviction.
                </p>
              </div>

              <div className="principle-row">
                <div className="principle-heading">
                  <span className="principle-num">III.</span>
                  <h3 className="principle-title">Enduring Cultural Moats</h3>
                </div>
                <p className="principle-copy">
                  Taste, scarcity, and audience devotion create irreplaceable economic
                  advantages across hospitality, media, sports, and fine collections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="micro">02 / Seven Verticals</span>
              <h2 className="section-title">Areas of Conviction</h2>
              <p className="section-subtitle">
                Select any discipline to explore its holdings inside our portfolio ledger.
              </p>
            </div>
            <button
              type="button"
              className="btn-link"
              onClick={() => onNavigate('approach')}
            >
              <span>Read full mandate</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          <div className="pillars-board">
            {VERTICALS.map((vertical) => (
              <button
                key={vertical.id}
                type="button"
                className="pillar-tile"
                onClick={() => onSelectVertical(vertical.id)}
              >
                <div className="pillar-tile-top">
                  <span className="pillar-index">{vertical.index}</span>
                  <ArrowRight size={15} className="pillar-arrow" aria-hidden="true" />
                </div>
                <span className="pillar-name">{vertical.id}</span>
                <span className="pillar-desc">{vertical.shortDesc}</span>
              </button>
            ))}

            <button
              type="button"
              className="pillar-tile pillar-cta-tile"
              onClick={() => onNavigate('portfolio')}
            >
              <div className="pillar-tile-top">
                <span className="pillar-index">INDEX</span>
                <ArrowRight size={15} className="pillar-arrow" aria-hidden="true" />
              </div>
              <div>
                <span className="pillar-name" style={{ display: 'block', marginBottom: 8 }}>
                  Complete Portfolio
                </span>
                <span className="pillar-desc">
                  Inspect all holdings in editorial grid or private ledger view.
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="micro">03 / Selected Holdings</span>
              <h2 className="section-title">Representative Stewardship</h2>
              <p className="section-subtitle">
                Illustrative flagship positions spanning hospitality, media, and
                technology. Click any holding to open its full dossier.
              </p>
            </div>
            <button
              type="button"
              className="btn-link"
              onClick={() => onNavigate('portfolio')}
            >
              <span>View all holdings</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          <div className="featured-grid">
            {featured.map((holding) => (
              <article key={holding.id} className="holding-card">
                <div className="plate-stage">
                  <ArchitecturalPlate variant={holding.plate} />
                </div>
                <div className="holding-card-body">
                  <div className="holding-meta-line">
                    <span className="micro">{holding.vertical}</span>
                    <span className="holding-tag">{holding.structure}</span>
                  </div>
                  <h3 className="holding-title">{holding.name}</h3>
                  <p className="holding-summary">{holding.summary}</p>
                  <div className="holding-card-foot">
                    <span className="holding-region">{holding.region}</span>
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => onSelectHolding(holding)}
                    >
                      <span>Dossier</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
