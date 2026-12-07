import type { PlateVariant } from '../data/portfolio';

interface EditorialPlateProps {
  variant: PlateVariant;
  tone?: 'stone' | 'forest';
}

export function EditorialPlate({ variant, tone = 'stone' }: EditorialPlateProps) {
  const fillBg = tone === 'forest' ? '#13221C' : '#EAE4D7';
  const fillMid = tone === 'forest' ? '#1B3027' : '#DFD7C6';
  const strokeMain = tone === 'forest' ? '#D4B47B' : '#7D5E2F';
  const strokeSoft =
    tone === 'forest' ? 'rgba(245, 242, 235, 0.2)' : 'rgba(23, 22, 20, 0.16)';

  return (
    <svg
      viewBox="0 0 480 300"
      fill="none"
      className="editorial-plate-svg"
      aria-hidden="true"
    >
      <rect width="480" height="300" fill={fillBg} />
      <rect
        x="24"
        y="24"
        width="432"
        height="252"
        stroke={strokeSoft}
        strokeWidth="1"
      />

      {variant === 'arch' && (
        <g>
          <path
            d="M84 252V148C84 106 116 76 154 76C192 76 224 106 224 148V252H84Z"
            fill={fillMid}
          />
          <path
            d="M256 252V148C256 106 288 76 326 76C364 76 396 106 396 148V252H256Z"
            fill={fillMid}
          />
          <path
            d="M148 252V132C148 82 189 48 240 48C291 48 332 82 332 132V252"
            stroke={strokeMain}
            strokeWidth="1.4"
          />
          <path
            d="M84 252V148C84 106 116 76 154 76C192 76 224 106 224 148V252"
            stroke={strokeSoft}
            strokeWidth="1"
          />
          <path
            d="M256 252V148C256 106 288 76 326 76C364 76 396 106 396 148V252"
            stroke={strokeSoft}
            strokeWidth="1"
          />
          <line x1="48" y1="252" x2="432" y2="252" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="240" cy="118" r="18" stroke={strokeMain} strokeWidth="1.1" />
        </g>
      )}

      {variant === 'lens' && (
        <g>
          <rect x="72" y="64" width="336" height="172" fill={fillMid} />
          <rect x="72" y="64" width="336" height="172" stroke={strokeMain} strokeWidth="1.2" />
          <line x1="126" y1="64" x2="126" y2="236" stroke={strokeSoft} strokeWidth="1" />
          <line x1="354" y1="64" x2="354" y2="236" stroke={strokeSoft} strokeWidth="1" />
          <circle cx="240" cy="150" r="64" stroke={strokeMain} strokeWidth="1.3" />
          <circle cx="240" cy="150" r="42" stroke={strokeSoft} strokeWidth="1" />
          <circle cx="240" cy="150" r="18" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="240" cy="150" r="4" fill={strokeMain} />
        </g>
      )}

      {variant === 'grid' && (
        <g>
          <rect x="96" y="54" width="288" height="192" fill={fillMid} />
          <line x1="96" y1="102" x2="384" y2="102" stroke={strokeSoft} strokeWidth="1" />
          <line x1="96" y1="150" x2="384" y2="150" stroke={strokeMain} strokeWidth="1.1" />
          <line x1="96" y1="198" x2="384" y2="198" stroke={strokeSoft} strokeWidth="1" />
          <line x1="168" y1="54" x2="168" y2="246" stroke={strokeSoft} strokeWidth="1" />
          <line x1="240" y1="54" x2="240" y2="246" stroke={strokeMain} strokeWidth="1.1" />
          <line x1="312" y1="54" x2="312" y2="246" stroke={strokeSoft} strokeWidth="1" />
          <rect x="220" y="130" width="40" height="40" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="234" y="144" width="12" height="12" fill={strokeMain} />
        </g>
      )}

      {variant === 'columns' && (
        <g>
          <rect x="96" y="84" width="44" height="156" fill={fillMid} stroke={strokeSoft} strokeWidth="1" />
          <rect x="164" y="84" width="44" height="156" fill={fillMid} stroke={strokeMain} strokeWidth="1.2" />
          <rect x="272" y="84" width="44" height="156" fill={fillMid} stroke={strokeMain} strokeWidth="1.2" />
          <rect x="340" y="84" width="44" height="156" fill={fillMid} stroke={strokeSoft} strokeWidth="1" />
          <line x1="72" y1="84" x2="408" y2="84" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="84" y1="68" x2="396" y2="68" stroke={strokeSoft} strokeWidth="1" />
          <line x1="72" y1="240" x2="408" y2="240" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="240" y1="84" x2="240" y2="240" stroke={strokeSoft} strokeWidth="1" />
        </g>
      )}

      {variant === 'orbit' && (
        <g>
          <circle cx="240" cy="150" r="82" fill={fillMid} />
          <circle cx="240" cy="150" r="82" stroke={strokeSoft} strokeWidth="1" />
          <ellipse cx="240" cy="150" rx="156" ry="44" stroke={strokeMain} strokeWidth="1.2" />
          <ellipse
            cx="240"
            cy="150"
            rx="156"
            ry="44"
            transform="rotate(-24 240 150)"
            stroke={strokeSoft}
            strokeWidth="1"
          />
          <circle cx="240" cy="150" r="24" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="382" cy="132" r="5" fill={strokeMain} />
          <circle cx="152" cy="108" r="4" fill={strokeMain} />
        </g>
      )}

      {variant === 'dial' && (
        <g>
          <circle cx="240" cy="150" r="94" fill={fillMid} />
          <circle cx="240" cy="150" r="94" stroke={strokeMain} strokeWidth="1.3" />
          <circle cx="240" cy="150" r="76" stroke={strokeSoft} strokeWidth="1" />
          <circle cx="240" cy="150" r="32" stroke={strokeSoft} strokeWidth="1" />
          <line x1="240" y1="56" x2="240" y2="74" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="240" y1="226" x2="240" y2="244" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="146" y1="150" x2="164" y2="150" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="316" y1="150" x2="334" y2="150" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="240" y1="150" x2="240" y2="96" stroke={strokeMain} strokeWidth="1.6" />
          <line x1="240" y1="150" x2="286" y2="176" stroke={strokeMain} strokeWidth="1.6" />
          <circle cx="240" cy="150" r="4.5" fill={strokeMain} />
        </g>
      )}

      {variant === 'pitch' && (
        <g>
          <rect
            x="66"
            y="62"
            width="348"
            height="176"
            rx="88"
            fill={fillMid}
            stroke={strokeMain}
            strokeWidth="1.3"
          />
          <rect
            x="88"
            y="82"
            width="304"
            height="136"
            rx="68"
            stroke={strokeSoft}
            strokeWidth="1"
          />
          <line x1="240" y1="62" x2="240" y2="238" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="240" cy="150" r="36" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="240" cy="150" r="4" fill={strokeMain} />
        </g>
      )}
    </svg>
  );
}
