import type { Holding } from '../data/portfolio';

export function ArchitecturalPlate({ variant }: { variant: Holding['plate'] }) {
  switch (variant) {
    case 'arch':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <path
            d="M24 78V40C24 23 37 12 54 12C71 12 84 23 84 40V78"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M90 78V40C90 23 103 12 120 12C137 12 150 23 150 40V78"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M156 78V40C156 23 169 12 186 12C203 12 216 23 216 40V78"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line x1="12" y1="78" x2="228" y2="78" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'lens':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <rect x="24" y="14" width="192" height="56" stroke="currentColor" strokeWidth="1" />
          <line x1="54" y1="14" x2="54" y2="70" stroke="currentColor" strokeWidth="1" />
          <line x1="186" y1="14" x2="186" y2="70" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="42" r="20" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="42" r="9" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="42" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <line x1="22" y1="24" x2="218" y2="24" stroke="currentColor" strokeWidth="1" />
          <line x1="22" y1="42" x2="218" y2="42" stroke="currentColor" strokeWidth="1" />
          <line x1="22" y1="60" x2="218" y2="60" stroke="currentColor" strokeWidth="1" />
          <line x1="72" y1="10" x2="72" y2="74" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="10" x2="120" y2="74" stroke="currentColor" strokeWidth="1" />
          <line x1="168" y1="10" x2="168" y2="74" stroke="currentColor" strokeWidth="1" />
          <rect x="113" y="35" width="14" height="14" fill="currentColor" />
        </svg>
      );
    case 'columns':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <rect x="42" y="18" width="28" height="50" stroke="currentColor" strokeWidth="1" />
          <rect x="84" y="18" width="28" height="50" stroke="currentColor" strokeWidth="1" />
          <rect x="128" y="18" width="28" height="50" stroke="currentColor" strokeWidth="1" />
          <rect x="170" y="18" width="28" height="50" stroke="currentColor" strokeWidth="1" />
          <line x1="26" y1="18" x2="214" y2="18" stroke="currentColor" strokeWidth="1" />
          <line x1="26" y1="68" x2="214" y2="68" stroke="currentColor" strokeWidth="1" />
          <line x1="34" y1="12" x2="206" y2="12" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <circle cx="120" cy="42" r="28" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="120" cy="42" rx="74" ry="18" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="14" r="3.5" fill="currentColor" />
          <circle cx="194" cy="42" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'dial':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <circle cx="120" cy="42" r="28" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="42" r="21" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="42" x2="120" y2="25" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="42" x2="134" y2="49" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="8" x2="120" y2="14" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="70" x2="120" y2="76" stroke="currentColor" strokeWidth="1" />
          <line x1="86" y1="42" x2="92" y2="42" stroke="currentColor" strokeWidth="1" />
          <line x1="148" y1="42" x2="154" y2="42" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'pitch':
      return (
        <svg viewBox="0 0 240 84" fill="none" aria-hidden="true">
          <rect x="28" y="14" width="184" height="56" rx="28" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="14" x2="120" y2="70" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="42" r="14" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="42" r="2.5" fill="currentColor" />
        </svg>
      );
  }
}

export function HeroCrest({ monogram }: { monogram: string }) {
  return (
    <svg viewBox="0 0 180 180" width="144" height="144" fill="none" aria-hidden="true">
      <circle cx="90" cy="90" r="82" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
      <circle cx="90" cy="90" r="68" stroke="currentColor" strokeWidth="1" />
      <rect
        x="42"
        y="42"
        width="96"
        height="96"
        transform="rotate(45 90 90)"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.55"
      />
      <line x1="90" y1="4" x2="90" y2="20" stroke="currentColor" strokeWidth="1" />
      <line x1="90" y1="160" x2="90" y2="176" stroke="currentColor" strokeWidth="1" />
      <line x1="4" y1="90" x2="20" y2="90" stroke="currentColor" strokeWidth="1" />
      <line x1="160" y1="90" x2="176" y2="90" stroke="currentColor" strokeWidth="1" />
      <text
        x="90"
        y="99"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '32px',
          letterSpacing: '0.14em',
        }}
      >
        {monogram}
      </text>
    </svg>
  );
}
