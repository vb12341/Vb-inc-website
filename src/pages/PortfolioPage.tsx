import { useState } from 'react';
import { ArrowRight, LayoutGrid, List } from 'lucide-react';
import {
  HOLDINGS,
  SAMPLE_PORTFOLIO_NOTE,
  VERTICALS,
  type Holding,
  type VerticalId,
} from '../data/portfolio';
import { EditorialPlate } from '../components/EditorialPlate';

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
    <div className="page-offset">
      <section className="portfolio-header">
        <div className="container">
          <div className="portfolio-header-row">
            <div>
              <h1 className="section-heading">Selected portfolio</h1>
              <p className="body-copy" style={{ marginTop: 12 }}>
                Filter across our seven investment disciplines and inspect any holding
                dossier in editorial grid or private ledger view.
              </p>
            </div>

            <fieldset className="segmented-control">
              <legend>Portfolio layout</legend>
              <label className="segmented-option">
                <input
                  type="radio"
                  name="portfolio-view"
                  value="grid"
                  checked={viewMode === 'grid'}
                  onChange={() => setViewMode('grid')}
                />
                <LayoutGrid size={15} aria-hidden="true" />
                <span>Editorial grid</span>
              </label>
              <label className="segmented-option">
                <input
                  type="radio"
                  name="portfolio-view"
                  value="ledger"
                  checked={viewMode === 'ledger'}
                  onChange={() => setViewMode('ledger')}
                />
                <List size={15} aria-hidden="true" />
                <span>Index ledger</span>
              </label>
            </fieldset>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="filter-tablist" role="tablist" aria-label="Filter by vertical">
            <button
              type="button"
              role="tab"
              aria-selected={activeVertical === 'All'}
              className="filter-tab"
              onClick={() => onChangeVertical('All')}
            >
              <span>All</span>
              <span className="meta-small">{countFor('All')}</span>
            </button>

            {VERTICALS.map((vertical) => (
              <button
                key={vertical.id}
                type="button"
                role="tab"
                aria-selected={activeVertical === vertical.id}
                className="filter-tab"
                onClick={() => onChangeVertical(vertical.id)}
              >
                <span>{vertical.id}</span>
                <span className="meta-small">{countFor(vertical.id)}</span>
              </button>
            ))}
          </div>

          {viewMode === 'grid' ? (
            <div className="portfolio-gallery">
              {visibleHoldings.map((holding) => (
                <article
                  key={holding.id}
                  className={`gallery-entry${
                    selectedHoldingId === holding.id ? ' is-selected' : ''
                  }`}
                  onClick={() => onSelectHolding(holding)}
                >
                  <div className="gallery-plate">
                    <EditorialPlate variant={holding.plate} tone="stone" />
                  </div>
                  <h2 className="section-heading">{holding.name}</h2>
                  <div className="gallery-meta-row">
                    <span className="meta-accent">{holding.vertical}</span>
                    <span className="meta-small">{holding.structure}</span>
                  </div>
                  <p className="body-copy">{holding.summary}</p>
                  <div className="gallery-meta-row">
                    <span className="meta-small">{holding.region}</span>
                    <button
                      type="button"
                      className="inline-action"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelectHolding(holding);
                      }}
                    >
                      <span>Open dossier</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ledger-table-wrap">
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
                      <td className="ledger-name">{holding.name}</td>
                      <td>
                        <span className="meta-accent">{holding.vertical}</span>
                      </td>
                      <td>{holding.structure}</td>
                      <td>{holding.region}</td>
                      <td>{holding.horizon}</td>
                      <td className="ledger-end">
                        <button
                          type="button"
                          className="inline-action"
                          onClick={(event) => {
                            event.stopPropagation();
                            onSelectHolding(holding);
                          }}
                        >
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="sample-footnote">
            <span className="meta-small">{SAMPLE_PORTFOLIO_NOTE}</span>
            <span className="meta-small">
              Showing {visibleHoldings.length} of {HOLDINGS.length} holdings
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
