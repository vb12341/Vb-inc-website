import { useState } from 'react';
import { ArrowRight, LayoutGrid, List } from 'lucide-react';
import {
  HOLDINGS,
  SAMPLE_PORTFOLIO_NOTE,
  VERTICALS,
  type Holding,
  type VerticalId,
} from '../data/portfolio';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

interface PortfolioPageProps {
  activeVertical: VerticalId | 'All';
  onChangeVertical: (vertical: VerticalId | 'All') => void;
  selectedHoldingId: string | null;
  onSelectHolding: (holding: Holding) => void;
}

export function PortfolioPage({
  activeVertical,
  onChangeVertical,
  selectedHoldingId,
  onSelectHolding,
}: PortfolioPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'ledger'>('grid');

  const visibleHoldings =
    activeVertical === 'All'
      ? HOLDINGS
      : HOLDINGS.filter((item) => item.vertical === activeVertical);

  const countFor = (vertical: VerticalId | 'All') =>
    vertical === 'All'
      ? HOLDINGS.length
      : HOLDINGS.filter((item) => item.vertical === vertical).length;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 32 }}>
          <div>
            <span className="micro">Portfolio Ledger</span>
            <h1 className="section-title">Selected Holdings</h1>
            <p className="section-subtitle">
              Filter across our seven core verticals and switch between the editorial
              gallery and the private index ledger. Select any holding to inspect its
              dossier.
            </p>
          </div>

          <div className="view-switcher" role="group" aria-label="Portfolio layout">
            <button
              type="button"
              className="view-btn"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>Editorial Grid</span>
            </button>
            <button
              type="button"
              className="view-btn"
              aria-pressed={viewMode === 'ledger'}
              onClick={() => setViewMode('ledger')}
            >
              <List size={14} aria-hidden="true" />
              <span>Index Ledger</span>
            </button>
          </div>
        </div>

        <div className="portfolio-toolbar">
          <div className="filter-strip" role="group" aria-label="Filter by vertical">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={activeVertical === 'All'}
              onClick={() => onChangeVertical('All')}
            >
              <span>All</span>
              <span className="filter-count">{countFor('All')}</span>
            </button>

            {VERTICALS.map((vertical) => (
              <button
                key={vertical.id}
                type="button"
                className="filter-pill"
                aria-pressed={activeVertical === vertical.id}
                onClick={() => onChangeVertical(vertical.id)}
              >
                <span>{vertical.id}</span>
                <span className="filter-count">{countFor(vertical.id)}</span>
              </button>
            ))}
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="portfolio-grid">
            {visibleHoldings.map((holding) => (
              <article
                key={holding.id}
                className={`holding-card${
                  selectedHoldingId === holding.id ? ' is-selected' : ''
                }`}
              >
                <div className="plate-stage">
                  <ArchitecturalPlate variant={holding.plate} />
                </div>
                <div className="holding-card-body">
                  <div className="holding-meta-line">
                    <span className="micro">{holding.vertical}</span>
                    <span className="holding-tag">{holding.structure}</span>
                  </div>
                  <h2 className="holding-title">{holding.name}</h2>
                  <p className="holding-summary">{holding.summary}</p>
                  <div className="holding-card-foot">
                    <span className="holding-region">{holding.region}</span>
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => onSelectHolding(holding)}
                    >
                      <span>Open dossier</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="ledger-container">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th scope="col">Holding</th>
                  <th scope="col">Vertical</th>
                  <th scope="col">Structure</th>
                  <th scope="col">Region</th>
                  <th scope="col">Horizon</th>
                  <th scope="col" className="ledger-end">
                    Dossier
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleHoldings.map((holding) => (
                  <tr
                    key={holding.id}
                    className={selectedHoldingId === holding.id ? 'is-selected' : ''}
                    onClick={() => onSelectHolding(holding)}
                  >
                    <td className="ledger-holding-name">{holding.name}</td>
                    <td>
                      <span className="ledger-vertical-tag">{holding.vertical}</span>
                    </td>
                    <td>{holding.structure}</td>
                    <td>{holding.region}</td>
                    <td>{holding.horizon}</td>
                    <td className="ledger-end">
                      <button
                        type="button"
                        className="ledger-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectHolding(holding);
                        }}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="sample-caption">
          <span>{SAMPLE_PORTFOLIO_NOTE}</span>
          <span>
            Showing {visibleHoldings.length} of {HOLDINGS.length} illustrative holdings
          </span>
        </div>
      </div>
    </section>
  );
}
