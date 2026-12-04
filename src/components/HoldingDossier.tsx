import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { Holding } from '../data/portfolio';
import { ArchitecturalPlate } from './ArchitecturalPlate';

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

  const currentIdx = allHoldings.findIndex((h) => h.id === holding.id);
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="drawer-panel">
        <div className="drawer-header">
          <span className="micro">{holding.vertical} · Dossier</span>
          <button type="button" className="drawer-close-btn" onClick={onClose}>
            <span>Close</span>
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-plate">
          <ArchitecturalPlate variant={holding.plate} />
        </div>

        <div className="drawer-body">
          <div>
            <span className="micro">{holding.structure}</span>
            <h2 id="dossier-heading" className="drawer-title">
              {holding.name}
            </h2>
          </div>

          <p className="drawer-thesis">{holding.thesis}</p>

          <div className="drawer-meta-grid">
            <div className="drawer-meta-cell">
              <span className="micro">Vertical</span>
              <span className="drawer-meta-val">{holding.vertical}</span>
            </div>
            <div className="drawer-meta-cell">
              <span className="micro">Structure</span>
              <span className="drawer-meta-val">{holding.structure}</span>
            </div>
            <div className="drawer-meta-cell">
              <span className="micro">Geography</span>
              <span className="drawer-meta-val">{holding.region}</span>
            </div>
            <div className="drawer-meta-cell">
              <span className="micro">Horizon</span>
              <span className="drawer-meta-val">{holding.horizon}</span>
            </div>
          </div>

          <div>
            <span className="micro">Stewardship Notes</span>
            <ul className="drawer-highlights" style={{ marginTop: 12 }}>
              {holding.highlights.map((note, idx) => (
                <li key={note}>
                  <span className="drawer-bullet">0{idx + 1}</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="drawer-footer">
          {prevHolding ? (
            <button
              type="button"
              className="btn-link"
              onClick={() => onSelectHolding(prevHolding)}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>{prevHolding.name}</span>
            </button>
          ) : (
            <span />
          )}

          {nextHolding && (
            <button
              type="button"
              className="btn-link"
              onClick={() => onSelectHolding(nextHolding)}
            >
              <span>{nextHolding.name}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
