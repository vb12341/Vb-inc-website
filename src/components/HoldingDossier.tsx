import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { Holding } from '../data/portfolio';
import { EditorialPlate } from './EditorialPlate';

interface HoldingDossierProps {
  holding: Holding | null;
  allHoldings: Holding[];
  onClose: () => void;
  onSelectHolding: (holding: Holding) => void;
}

export function HoldingDossier({
  holding,
  allHoldings,
  onClose,
  onSelectHolding,
}: HoldingDossierProps) {
  useEffect(() => {
    if (!holding) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [holding, onClose]);

  if (!holding) return null;

  const currentIdx = allHoldings.findIndex((item) => item.id === holding.id);
  const prevHolding =
    allHoldings.length > 1
      ? allHoldings[(currentIdx - 1 + allHoldings.length) % allHoldings.length]
      : null;
  const nextHolding =
    allHoldings.length > 1
      ? allHoldings[(currentIdx + 1) % allHoldings.length]
      : null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-heading"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside className="drawer-panel">
        <div className="drawer-header">
          <span className="meta-small">{holding.vertical}</span>
          <button type="button" className="drawer-close-btn" onClick={onClose}>
            <span>Close</span>
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-plate-wrap">
          <EditorialPlate variant={holding.plate} tone="stone" />
        </div>

        <div className="drawer-body">
          <div>
            <h2 id="dossier-heading" className="section-heading">
              {holding.name}
            </h2>
            <p className="meta-small" style={{ marginTop: 8 }}>
              {holding.structure}, {holding.region}
            </p>
          </div>

          <p className="body-copy">{holding.thesis}</p>

          <dl className="drawer-meta-grid">
            <div className="drawer-meta-cell">
              <dt className="meta-small">Vertical</dt>
              <dd className="drawer-meta-val">{holding.vertical}</dd>
            </div>
            <div className="drawer-meta-cell">
              <dt className="meta-small">Structure</dt>
              <dd className="drawer-meta-val">{holding.structure}</dd>
            </div>
            <div className="drawer-meta-cell">
              <dt className="meta-small">Status</dt>
              <dd className="drawer-meta-val">{holding.status}</dd>
            </div>
            <div className="drawer-meta-cell">
              <dt className="meta-small">Horizon</dt>
              <dd className="drawer-meta-val">{holding.horizon}</dd>
            </div>
          </dl>

          <div>
            <h3 className="subhead">Stewardship notes</h3>
            <ul className="drawer-highlights">
              {holding.highlights.map((note) => (
                <li key={note} className="body-copy">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="drawer-footer">
          {prevHolding ? (
            <button
              type="button"
              className="inline-action"
              onClick={() => onSelectHolding(prevHolding)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{prevHolding.name}</span>
            </button>
          ) : (
            <span />
          )}

          {nextHolding && (
            <button
              type="button"
              className="inline-action"
              onClick={() => onSelectHolding(nextHolding)}
            >
              <span>{nextHolding.name}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
