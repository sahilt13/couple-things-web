// Weave — brand mark and lockup
//
// Inline SVG rather than an <img>, so the mark stays crisp at any size, needs
// no network round trip before the header paints, and can be recoloured for the
// reversed treatment without shipping a second file.
//
// Geometry and proportions are lifted from `weave-lockup.html` in the brand
// kit: mark 72px, 16px gap, wordmark 56px Pacifico in Ink. The ratios between
// those three numbers are the lockup — scale them together via `size`, never
// individually.
import React from 'react';

const BLUE = '#1378D6';
const SKY = '#C5D9EC';
const INK = '#141414';

// On the blue background the strands invert to white over a paler blue, and the
// wordmark goes white. Straight from the brand kit — do not substitute plain
// Sky here, it disappears against the blue.
const REVERSED_OVER = '#FFFFFF';
const REVERSED_UNDER = '#BBD6F2';

const UNDER_PATH = 'M60,24 C44,29 44,43 60,48 C76,53 76,67 60,72 C44,77 44,91 60,96';
const OVER_PATH = 'M60,24 C76,29 76,43 60,48 C44,53 44,67 60,72 C76,77 76,91 60,96';

let clipSeq = 0;

type MarkProps = { size?: number; reversed?: boolean };

/**
 * The mark on its own.
 *
 * The three-layer structure creates the over-under weave and is not redundant:
 * the pale strand is drawn, the blue strand covers it at both crossings, then
 * the pale strand is drawn AGAIN clipped to a circle at the lower crossing so
 * it resurfaces there. Remove the third and the logo reads as one strand
 * passing behind another rather than as two woven together.
 */
export const WeaveMark: React.FC<MarkProps> = ({ size = 72, reversed = false }) => {
  // Unique per instance. SVG clip-path ids are document-global, so two marks on
  // one page with the same id make the second one clip against the first.
  const clipId = React.useMemo(() => `weaveClip${clipSeq++}`, []);
  const over = reversed ? REVERSED_OVER : BLUE;
  const under = reversed ? REVERSED_UNDER : SKY;

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} fill="none" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="60" cy="72" r="15" />
        </clipPath>
      </defs>
      <path d={UNDER_PATH} stroke={under} strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d={OVER_PATH} stroke={over} strokeWidth="13" fill="none" strokeLinecap="round" />
      <g clipPath={`url(#${clipId})`}>
        <path d={UNDER_PATH} stroke={under} strokeWidth="13" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

type LockupProps = {
  /** Mark height in px. The wordmark scales with it at the kit's 56:72 ratio. */
  size?: number;
  reversed?: boolean;
  stacked?: boolean;
};

export const WeaveLockup: React.FC<LockupProps> = ({
  size = 72,
  reversed = false,
  stacked = false,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: stacked ? 'column' : 'row',
      alignItems: 'center',
      // The kit's own gaps: generous beside the mark, tight beneath it.
      gap: stacked ? size * 0.08 : size * 0.22,
    }}
  >
    <WeaveMark size={stacked ? size * 1.14 : size} reversed={reversed} />
    <span
      style={{
        fontFamily: "'Pacifico', cursive",
        // 56/72 horizontally, 44/82 stacked — both from the lockup file.
        fontSize: stacked ? size * 0.61 : size * 0.78,
        // Pacifico's ascenders and descenders need room; at line-height 1 the
        // loops clip. Same reason `scriptHeading` exists in the app theme.
        lineHeight: 1.35,
        color: reversed ? '#FFFFFF' : INK,
      }}
    >
      weave
    </span>
  </div>
);

export default WeaveLockup;
