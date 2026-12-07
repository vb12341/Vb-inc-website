import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import {
  HOLDINGS,
  VERTICALS,
  type Holding,
  type VerticalId,
} from '../data/portfolio';
import { HeroCanvas } from '../components/HeroCanvas';
import { EditorialPlate } from '../components/EditorialPlate';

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
  const [focusedVerticalId, setFocusedVerticalId] = useState<VerticalId>('Hospitality');
  const activeVertical =
    VERTICALS.find((item) => item.id === focusedVerticalId) ?? VERTICALS[0];

  const featured = HOLDINGS.filter((item) => item.featured);
  const leadHolding = featured[0];
  const companionHoldings = featured.slice(1, 3);

  return (
    <>
      <section className="hero-stage">
        <HeroCanvas />
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-headline">{BRAND.heroHeadline}</h1>
            <p className="hero-subcopy">{BRAND.heroSubcopy}</p>
            <button
              type="button"
              className="btn-brass"
              onClick={() => onNavigate('portfolio')}
            >
              <span>Explore portfolio</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="editorial-split">
            <h2 className="section-heading">{BRAND.ethosHeading}</h2>
            <div>
              <p className="body-copy">{BRAND.ethosSummary}</p>
              <div className="conviction-list">
                <div className="conviction-item">
                  <h3 className="subhead">Permanent horizon</h3>
                  <p className="body-copy">
                    Free from fixed fund maturities, we support operators and assets built
                    to compound quietly over decades.
                  </p>
                </div>
                <div className="conviction-item">
                  <h3 className="subhead">Flexible alignment</h3>
                  <p className="body-copy">
                    Whether leading control buyouts, anchoring specialist managers, or
                    stewarding physical collections, structure follows conviction.
                  </p>
                </div>
                <div className="conviction-item">
                  <h3 className="subhead">Cultural durability</h3>
                  <p className="body-copy">
                    Craft, scarcity, and audience loyalty create lasting economic moats
                    across hospitality, media, sports, and fine art.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section-stone">
        <div className="container">
          <h2 className="section-heading">Seven disciplines of investment</h2>
          <div className="verticals-stage">
            <div
              className="vertical-index-list"
              role="tablist"
              aria-label="Investment verticals"
            >
              {VERTICALS.map((vertical) => {
                const selected = vertical.id === activeVertical.id;
                return (
                  <button
                    key={vertical.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className="vertical-tab"
                    onMouseEnter={() => setFocusedVerticalId(vertical.id)}
                    onFocus={() => setFocusedVerticalId(vertical.id)}
                    onClick={() => setFocusedVerticalId(vertical.id)}
                  >
                    <span className="vertical-tab-name">{vertical.id}</span>
                    <span className="meta-small">{vertical.pillarGroup}</span>
                  </button>
                );
              })}
            </div>

            <div className="vertical-preview-panel" role="tabpanel">
              <EditorialPlate variant={activeVertical.plate} tone="forest" />
              <div className="vertical-preview-body">
                <h3 className="section-heading">{activeVertical.headline}</h3>
                <p className="body-copy">{activeVertical.mandateThesis}</p>
                <p className="meta-accent">{activeVertical.typicalStructures}</p>
                <div>
                  <button
                    type="button"
                    className="inline-action"
                    onClick={() => onSelectVertical(activeVertical.id)}
                  >
                    <span>View {activeVertical.id} holdings</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="section-heading">Representative holdings</h2>

          {leadHolding && (
            <div className="spotlight-lead">
              <div
                className="spotlight-lead-plate"
                onClick={() => onSelectHolding(leadHolding)}
              >
                <EditorialPlate variant={leadHolding.plate} tone="stone" />
              </div>
              <div className="spotlight-lead-body">
                <h3 className="section-heading">{leadHolding.name}</h3>
                <p className="meta-accent">
                  {leadHolding.vertical}, {leadHolding.structure}
                </p>
                <p className="body-copy">{leadHolding.summary}</p>
                <p className="meta-small">{leadHolding.region}</p>
                <button
                  type="button"
                  className="inline-action"
                  onClick={() => onSelectHolding(leadHolding)}
                >
                  <span>Inspect holding dossier</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          <div className="spotlight-pair">
            {companionHoldings.map((holding) => (
              <article key={holding.id} className="spotlight-item">
                <div
                  className="spotlight-item-plate"
                  onClick={() => onSelectHolding(holding)}
                >
                  <EditorialPlate variant={holding.plate} tone="stone" />
                </div>
                <h3 className="section-heading">{holding.name}</h3>
                <p className="meta-accent">
                  {holding.vertical}, {holding.structure}
                </p>
                <p className="body-copy">{holding.summary}</p>
                <button
                  type="button"
                  className="inline-action"
                  onClick={() => onSelectHolding(holding)}
                >
                  <span>Inspect holding dossier</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section-forest">
        <div className="container">
          <div className="closing-band">
            <div>
              <h2 className="section-heading">Private introductions welcomed</h2>
              <p className="body-copy-light" style={{ marginTop: 18 }}>
                {BRAND.inquiriesNotice}
              </p>
            </div>
            <button
              type="button"
              className="btn-brass"
              onClick={() => onNavigate('contact')}
            >
              <span>Contact the office</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
