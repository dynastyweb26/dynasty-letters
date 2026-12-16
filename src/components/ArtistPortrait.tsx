/**
 * Ink portrait of an artist (design/screens/Portrait.dc.html). Six variants, 0-5.
 * Size it with the parent's width; it stays square.
 */
type Props = { variant: number; bg?: string; who: string; className?: string };

export function ArtistPortrait({ variant, bg = "#F1E4C2", who, className = "" }: Props) {
  const clipId = `pc-${variant}-${who.replace(/\W+/g, "")}`;
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <svg role="img" aria-label={`Ink portrait of ${who}`} viewBox="0 0 100 100" className="block h-full w-full">
        <defs>
          <clipPath id={clipId}>
            <circle cx="50" cy="50" r="47" />
          </clipPath>
        </defs>
        <circle cx="50" cy="50" r="47" fill={bg} />
        <g clipPath={`url(#${clipId})`} fill="none" stroke="#2B2A2E" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 104 C17 80 32 70 50 70 C68 70 83 80 86 104" fill="#FFFDF8" />
          <path d="M42 70 C46 76 54 76 58 70" stroke="#C9A24B" strokeWidth="1.6" />
          <path d="M44 60 L44.5 70 M56 60 L55.5 70" />
          <ellipse cx="50" cy="45" rx="15" ry="18" fill="#FFFDF8" />
          <path d="M43.5 45 H47 M53 45 H56.5" strokeWidth="1.5" />
          <path d="M46.5 54 C48.5 56 51.5 56 53.5 54" />
          <path d="M50 46 C49.4 49 49.4 50.5 51 51" strokeWidth="0.9" />
          {variant === 0 && <path d="M35 39 C30 31 36 23 42 25 C44 17 55 16 58 23 C65 21 71 29 65 39 C60 33 42 32 35 39 Z" fill="#2B2A2E" />}
          {variant === 1 && <path d="M35 44 C33 27 41 21 50 21 C61 21 67 28 65 44 L67 68 C61 66 60 57 62 47 C57 35 44 33 36 46 C39 56 38 64 33 68 Z" fill="#2B2A2E" />}
          {variant === 2 && (
            <>
              <path d="M35 41 C34 29 42 23 50 23 C59 23 66 29 65 41 C60 32 42 31 35 41 Z" fill="#2B2A2E" />
              <circle cx="50" cy="17" r="7" fill="#2B2A2E" />
              <path d="M44 21 C48 23 52 23 56 21" stroke="#C9A24B" strokeWidth="1.6" />
            </>
          )}
          {variant === 3 && <path d="M35 41 C33 27 44 21 54 23 C62 24 67 31 65 41 C58 31 48 29 35 41 Z" fill="#2B2A2E" />}
          {variant === 4 && (
            <>
              <path d="M33 40 C32 23 44 14 52 15 C64 16 70 26 67 40 C58 34 42 34 33 40 Z" fill="#C9A24B" fillOpacity="0.85" />
              <path d="M60 18 C66 12 72 14 72 20 C70 24 64 22 62 20" fill="#C9A24B" fillOpacity="0.85" />
              <path d="M38 30 C46 26 56 26 64 30" strokeWidth="0.8" />
            </>
          )}
          {variant === 5 && (
            <>
              <path d="M35 40 C33 27 44 22 53 23 C62 24 67 31 65 40 C58 32 46 31 35 40 Z" fill="#2B2A2E" />
              <path d="M35.5 48 C37 61 45 66 50 66 C55 66 63 61 64.5 48 C60 55 56 57 50 57 C44 57 40 55 35.5 48 Z" fill="#2B2A2E" />
              <path d="M46.5 59 C48.5 60.5 51.5 60.5 53.5 59" stroke="#FFFDF8" />
            </>
          )}
        </g>
        <path
          d="M50 3 C76 2 97 22 97 49 C98 76 77 97 50 97 C23 98 3 77 3.5 50 C3 24 23 3.6 50 3 C58 2.8 64 4 69 6"
          fill="none"
          stroke="#2B2A2E"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
