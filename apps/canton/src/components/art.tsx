/**
 * Cherry-blossom artwork shared by the page, drawn as inline SVG to match the printed invitation.
 * `ArtDefs` renders the reusable shapes once; the other pieces reference them with <use>.
 */
export function ArtDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <g id="art-petal">
          <path
            d="M0,0 C-6,-3 -8,-10 -5,-14 C-3,-16 -1,-15 0,-13 C1,-15 3,-16 5,-14 C8,-10 6,-3 0,0Z"
            fill="#FDF3F5"
            stroke="#D48F9A"
            strokeWidth="0.9"
          />
        </g>
        <g id="art-blossom">
          <use href="#art-petal" />
          <use href="#art-petal" transform="rotate(72)" />
          <use href="#art-petal" transform="rotate(144)" />
          <use href="#art-petal" transform="rotate(216)" />
          <use href="#art-petal" transform="rotate(288)" />
          <circle r="4.5" fill="#FBE5E9" />
          <path
            d="M0,0 L6,0 M0,0 L1.9,5.7 M0,0 L-4.9,3.5 M0,0 L-4.9,-3.5 M0,0 L1.9,-5.7"
            stroke="#D48F9A"
            strokeWidth="0.7"
          />
          <circle cx="6.6" r="0.9" fill="#D48F9A" />
          <circle cx="2" cy="6.3" r="0.9" fill="#D48F9A" />
          <circle cx="-5.4" cy="3.9" r="0.9" fill="#D48F9A" />
          <circle cx="-5.4" cy="-3.9" r="0.9" fill="#D48F9A" />
          <circle cx="2" cy="-6.3" r="0.9" fill="#D48F9A" />
          <circle r="1.6" fill="#E7AEB8" />
        </g>
        <g id="art-bud">
          <path d="M0,0 C-5,-4 -5,-11 0,-14 C5,-11 5,-4 0,0Z" fill="#FBE5E9" stroke="#D48F9A" strokeWidth="0.9" />
          <path
            d="M0,1 C-3,0 -4,-3 -4,-5 C-2,-3 2,-3 4,-5 C4,-3 3,0 0,1Z"
            fill="#F1F6EC"
            stroke="#92AD86"
            strokeWidth="1"
          />
        </g>
        <g id="art-leaf">
          <path d="M0,0 C8,-10 26,-12 42,-1 C28,9 10,9 0,0Z" fill="#EEF4E8" stroke="#92AD86" strokeWidth="1.1" />
          <path d="M2,0 C14,-2 28,-2 40,-1" stroke="#92AD86" strokeWidth="0.8" fill="none" />
        </g>
        <g id="art-sprig">
          <path
            d="M0,0 C30,10 62,30 92,64 M38,16 C46,30 50,40 50,52 M68,38 C80,40 92,38 104,30"
            fill="none"
            stroke="#C9A3A6"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <use href="#art-leaf" transform="translate(20 6) rotate(30) scale(0.6)" />
          <use href="#art-blossom" transform="translate(40 18) scale(1.15)" />
          <use href="#art-blossom" transform="translate(50 54) rotate(20) scale(0.9)" />
          <use href="#art-blossom" transform="translate(92 64) rotate(40) scale(1.05)" />
          <use href="#art-bud" transform="translate(104 30) rotate(70) scale(0.8)" />
          <use href="#art-bud" transform="translate(66 36) rotate(-20) scale(0.7)" />
        </g>
      </defs>
    </svg>
  );
}

type SprigProps = { className?: string; flip?: boolean };

/** A cherry-blossom branch for the corners of a section. */
export function Sprig({ className = "", flip = false }: SprigProps) {
  return (
    <svg
      width="150"
      height="110"
      viewBox="0 0 150 110"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <use href="#art-sprig" transform="translate(4 6) scale(1.15)" />
    </svg>
  );
}

/** A single small blossom used above section headings. */
export function Blossom({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="-14 -14 28 28" className={className} aria-hidden="true" focusable="false">
      <use href="#art-blossom" transform="scale(0.9)" />
    </svg>
  );
}

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function CalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className={className} {...iconProps}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function CalendarAddIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className={className} {...iconProps}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
    </svg>
  );
}

export function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function GlobeIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className={className} {...iconProps} strokeWidth={1.8}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function EnvelopeIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" className={className} {...iconProps}>
      <rect x="5" y="10" width="30" height="21" rx="2.5" />
      <path d="M5.5 11.5 20 22l14.5-10.5" />
      <use href="#art-blossom" transform="translate(20 22) scale(0.42)" />
    </svg>
  );
}

export function BoxIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" className={className} {...iconProps}>
      <rect x="3.5" y="8" width="17" height="12" rx="1.5" />
      <path d="M3.5 8l2-4h13l2 4M9 12h6" />
    </svg>
  );
}

export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z" />
    </svg>
  );
}

export function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" className={className} {...iconProps} strokeWidth={1.8}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
