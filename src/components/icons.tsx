/** Small inline icons and doodles shared across the design. All decorative (aria-hidden). */

type P = { className?: string; size?: number };

export function HeartIcon({ size = 18, className, fill = "none", stroke = "#2B2A2E", strokeWidth = 1.7 }: P & { fill?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 20.5 C6 16.5 3 13 3.2 9 C3.4 6 5.6 4 8.2 4.1 C10 4.2 11.3 5.3 12 6.8 C12.7 5.3 14.1 4.1 15.9 4.1 C18.6 4.1 20.8 6.1 20.8 9 C20.9 13 18 16.5 12 20.5 Z" />
    </svg>
  );
}

export function SearchIcon({ size = 22, stroke = "#1F1E22", className }: P & { stroke?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 L20.5 20.5" />
    </svg>
  );
}

export function CartIcon({ width = 38, height = 32, strokeWidth = 2 }: { width?: number; height?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={width} height={height} viewBox="0 0 38 32" fill="none" stroke="#FAF6EE" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4 H7 L11 22 H30 L34 9 H9" />
      <circle cx="13.5" cy="28" r="2" />
      <circle cx="27.5" cy="28" r="2" />
    </svg>
  );
}

export function MenuIcon({ size = 24 }: P) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FAF6EE" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7 H20 M4 12 H20 M4 17 H20" />
    </svg>
  );
}

export function PenIcon({ size = 13, stroke = "#8A6A1F", strokeWidth = 1.8 }: P & { stroke?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 L5 15 L16 4 C17 3 18.6 3 19.6 4 C20.6 5 20.6 6.6 19.6 7.6 L8.6 18.6 Z" />
      <path d="M14 6 L18 10" />
    </svg>
  );
}

export function LockIcon({ size = 14, stroke = "#6B6760", strokeWidth = 2 }: P & { stroke?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round">
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5 V7.5 C8 5.3 9.8 3.5 12 3.5 C14.2 3.5 16 5.3 16 7.5 V10.5" />
    </svg>
  );
}

export function EnvelopeIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2B2A2E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.2 6.2 L20.6 5.8 L20.9 18.2 L3 18.6 Z" />
      <path d="M3.2 6.2 L12 13 L20.6 5.8" />
    </svg>
  );
}

/** Wavy gold underline that sits under headings */
export function Underline({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className={`pointer-events-none ${className}`} style={style}>
      <path d="M2 6 C20 3 38 7.5 56 4.6 C72 2.4 86 6 98 4" fill="none" stroke="#C9A24B" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Thinner gold flourish (under poems and cover words) */
export function Flourish({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className={className} style={style}>
      <path d="M3 6 C20 3 34 8 52 5 C68 2.5 82 6.5 97 4" fill="none" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Hand-drawn circle outline around bubbles and portraits */
export function InkCircle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <path d="M50 3 C76 2 97 22 97 49 C98 76 77 97 50 97 C23 98 3 77 3.5 50 C3 24 23 3.6 50 3 C58 2.8 64 4 69 6" fill="none" stroke="#2B2A2E" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn gold ring around a word or button */
export function GoldScribbleRing({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 70" preserveAspectRatio="none" className={`pointer-events-none ${className}`} style={style}>
      <path d="M18 40 C10 22 42 8 84 8 C126 8 152 20 148 38 C144 56 110 63 74 62 C38 61 12 54 16 34 C18 26 26 20 38 16" fill="none" stroke="#C9A24B" strokeWidth="1.8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Hand-drawn rectangle frame (Custom Poem promo tile) */
export function InkFrame({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <path d="M1.2 1.8 C25 0.9 75 1.6 98.6 1.1 C99.2 25 98.5 75 98.9 98.4 C75 99.2 25 98.6 1.5 99 C0.8 75 1.6 25 1.2 1.8 Z" fill="none" stroke="#2B2A2E" strokeWidth="1.2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
