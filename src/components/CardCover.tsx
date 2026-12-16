import Image from "next/image";
import type { Motif } from "@/lib/mock";

/**
 * Card art on a 5:7 front (design/screens/Cover.dc.html).
 *
 * - Placeholder cards render the drawn cover: motif + word + tint, with the
 *   hand-drawn gold double border.
 * - Real cards pass `photo` and render the product photo until flat cover art exists.
 *
 * Size it with the parent's width. Text scales with container units (cqw).
 */
type Props = {
  motif: Motif;
  word: string;
  tint?: string;
  photo?: string;
  alt?: string;
  /** Hint for next/image so small thumbnails don't download the full photo */
  sizes?: string;
  className?: string;
};

export function CardCover({ motif, word, tint = "#FBF6EA", photo, alt = "", sizes = "300px", className = "" }: Props) {
  if (photo) {
    return (
      <div className={`relative w-full overflow-hidden rounded-[2px] bg-card ${className}`} style={{ aspectRatio: "5 / 7" }}>
        <Image src={photo} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }

  const wordSize = word.length > 11 ? "10cqw" : word.length > 7 ? "12.5cqw" : "15cqw";

  return (
    <div
      className={`paper-dots relative w-full overflow-hidden rounded-[2px] font-serif text-charcoal ${className}`}
      style={{ aspectRatio: "5 / 7", containerType: "inline-size", backgroundColor: tint }}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
    >
      <svg aria-hidden="true" viewBox="0 0 100 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M7 8.5 C30 7.6 70 8.4 93.2 7.8 C93.8 45 92.7 95 93.4 132 C70 132.8 30 131.9 6.8 132.4 C6.2 95 7.4 45 7 8.5 Z"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <path
          d="M9.8 11.2 C35 10.6 66 11.3 90.4 10.8 C90.9 46 90.1 96 90.6 129.4 C66 130 34 129.3 9.6 129.7 C9.2 96 10 46 9.8 11.2 Z"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="0.6"
          strokeOpacity="0.7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="absolute left-[17%] right-[17%] top-[13%]">
        <MotifArt motif={motif} />
      </div>
      {word.trim() ? (
        <div className="absolute bottom-[13%] left-[10%] right-[10%] text-center">
          <div className="font-semibold italic" style={{ fontSize: wordSize, lineHeight: 1.02, letterSpacing: "-0.01em" }}>
            {word}
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="mx-auto block w-[52%]"
            style={{ height: "3.5cqw", marginTop: "2.5cqw" }}
          >
            <path d="M3 6 C20 3 34 8 52 5 C68 2.5 82 6.5 97 4" fill="none" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      ) : null}
    </div>
  );
}

function MotifArt({ motif }: { motif: Motif }) {
  const g = { fill: "none", stroke: "#2B2A2E", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 100 90" className="block w-full">
      {motif === "heart" && (
        <g {...g} strokeWidth={1.4}>
          <path d="M50 78 C24 60 12 42 20 27 C27 14 44 15 50 30 C56 15 73 13 80 26 C88 42 76 60 50 78 Z" fill="#C9A24B" fillOpacity="0.38" />
          <path d="M51.5 75.5 C27 59 15.5 42 22 28.5 C28.5 17 43 18 49.6 31.5" strokeWidth="0.7" />
          <path d="M29 31 C32 25 37 22.5 42 24" stroke="#C9A24B" strokeWidth="1.8" />
          <path d="M86 10 V19 M81.5 14.5 H90.5" stroke="#C9A24B" />
          <path d="M13 64 V71 M9.5 67.5 H16.5" />
          <circle cx="78" cy="70" r="1" fill="#2B2A2E" />
          <circle cx="18" cy="14" r="1" fill="#2B2A2E" />
        </g>
      )}
      {motif === "branch" && (
        <g {...g}>
          <path d="M12 84 C30 68 52 46 88 10" />
          <ellipse cx="27" cy="62" rx="10" ry="3.8" transform="rotate(-70 27 62)" fill="#C9A24B" fillOpacity="0.4" />
          <ellipse cx="36" cy="66" rx="10" ry="3.8" transform="rotate(-10 36 66)" />
          <ellipse cx="44" cy="44" rx="10" ry="3.8" transform="rotate(-75 44 44)" />
          <ellipse cx="54" cy="50" rx="10" ry="3.8" transform="rotate(-15 54 50)" fill="#C9A24B" fillOpacity="0.4" />
          <ellipse cx="62" cy="27" rx="9" ry="3.4" transform="rotate(-78 62 27)" fill="#C9A24B" fillOpacity="0.4" />
          <ellipse cx="71" cy="33" rx="9" ry="3.4" transform="rotate(-20 71 33)" />
          <circle cx="47" cy="58" r="2.4" fill="#C9A24B" />
          <circle cx="65" cy="40" r="2.2" fill="#C9A24B" />
          <path d="M84 22 C88 24 92 23 94 20" strokeWidth="0.8" />
        </g>
      )}
      {motif === "moon" && (
        <g {...g}>
          <path d="M56 8 C34 10 22 30 26 50 C30 70 52 82 72 72 C54 70 42 56 42 40 C42 26 48 14 56 8 Z" fill="#C9A24B" fillOpacity="0.42" />
          <path d="M54.5 10.5 C37 13 26.5 31 29.5 49" strokeWidth="0.7" />
          <path d="M76 18 L78 25 L85 27 L78 29 L76 36 L74 29 L67 27 L74 25 Z" fill="#C9A24B" />
          <path d="M86 48 L87 52 L91 53 L87 54 L86 58 L85 54 L81 53 L85 52 Z" />
          <path d="M14 20 L15 23 L18 24 L15 25 L14 28 L13 25 L10 24 L13 23 Z" />
          <path d="M60 84 C68 82 78 84 88 80" strokeDasharray="1 3" />
        </g>
      )}
      {motif === "lily" && (
        <g {...g}>
          <path d="M50 88 C49 72 51 58 50 44" />
          <path d="M50 72 C40 68 32 60 30 52 C40 54 47 62 50 72 Z" fill="#C9A24B" fillOpacity="0.3" />
          <path d="M50 64 C60 60 68 52 70 44 C60 46 53 54 50 64 Z" />
          <path d="M50 44 C42 34 42 20 50 8 C58 20 58 34 50 44 Z" fill="#C9A24B" fillOpacity="0.35" />
          <path d="M49 44 C38 42 28 34 23 23 C34 23 44 31 49 44 Z" />
          <path d="M51 44 C62 42 72 34 77 23 C66 23 56 31 51 44 Z" />
          <path d="M50 40 L45 27 M50 40 L55 27" strokeWidth="0.8" />
          <circle cx="45" cy="26" r="1.3" fill="#C9A24B" stroke="none" />
          <circle cx="55" cy="26" r="1.3" fill="#C9A24B" stroke="none" />
        </g>
      )}
      {motif === "balloons" && (
        <g {...g}>
          <ellipse cx="36" cy="26" rx="13" ry="16" fill="#C9A24B" fillOpacity="0.38" />
          <ellipse cx="63" cy="22" rx="12" ry="15" />
          <ellipse cx="51" cy="42" rx="11" ry="13" fill="#C9A24B" fillOpacity="0.22" />
          <path d="M31 18 C32 14 35 12 38 12" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M36 42 C39 56 46 68 50 86" />
          <path d="M63 37 C59 54 52 68 50 86" />
          <path d="M51 55 C49 66 51 76 50 86" />
          <path d="M45 86 L50 83 L55 86" />
          <path d="M84 12 V20 M80 16 H88" stroke="#C9A24B" />
        </g>
      )}
      {motif === "seal" && (
        <g {...g}>
          <path d="M12 28 L87 27 L88 78 L11 79 Z" fill="#FFFFFF" fillOpacity="0.5" />
          <path d="M12 28 L50 56 L87 27" />
          <path d="M11 79 L40 52 M88 78 L60 52" strokeWidth="0.7" />
          <circle cx="50" cy="56" r="10" fill="#C9A24B" fillOpacity="0.85" stroke="#8A6A1F" />
          <path d="M50 61 C46 58 45 55 47 53.5 C48.5 52.5 50 53.5 50 55 C50 53.5 51.5 52.5 53 53.5 C55 55 54 58 50 61 Z" strokeWidth="0.9" />
          <path d="M70 12 C76 8 84 10 88 16" stroke="#C9A24B" />
        </g>
      )}
      {motif === "birds" && (
        <g {...g}>
          <path d="M6 66 C35 60 65 60 94 67" />
          <path d="M34 60 C30 52 34 44 42 44 C48 44 50 50 48 56 C46 60 40 62 34 60 Z" fill="#C9A24B" fillOpacity="0.38" />
          <path d="M48 48 L53 49 L48 51" />
          <path d="M34 59 L26 62 L33 63" />
          <circle cx="44" cy="48" r="0.9" fill="#2B2A2E" />
          <path d="M66 60 C70 52 66 44 58 44 C52 44 50 50 52 56 C54 60 60 62 66 60 Z" />
          <path d="M52 48 L47 49 L52 51" />
          <path d="M66 59 L74 62 L67 63" />
          <circle cx="56" cy="48" r="0.9" fill="#2B2A2E" />
          <path d="M50 32 C45.5 28.5 44.5 25 46.8 23.3 C48.5 22.2 50 23.4 50 25 C50 23.4 51.5 22.2 53.2 23.3 C55.5 25 54.5 28.5 50 32 Z" fill="#C9A24B" stroke="#8A6A1F" />
          <path d="M44 18 C46 14 50 13 52 14" strokeWidth="0.7" />
        </g>
      )}
      {motif === "sun" && (
        <g {...g}>
          <path d="M30 64 C30 48 40 38 50 38 C60 38 70 48 70 64" fill="#C9A24B" fillOpacity="0.42" />
          <path d="M8 64 C35 62 65 63 92 64" />
          <path d="M50 30 L50 20 M32 40 L25 33 M68 40 L75 33 M22 54 L12 51 M78 54 L88 51" stroke="#C9A24B" strokeWidth="1.6" />
          <path d="M10 76 C25 71 36 71 50 76 C64 81 76 81 90 75" />
          <path d="M24 84 C34 81 44 81 54 84" strokeWidth="0.8" />
        </g>
      )}
    </svg>
  );
}

/** Convenience: render a catalog card's cover */
export function CoverFor({
  card,
  sizes,
  className,
}: {
  card: { motif: Motif; word: string; tint: string; photo?: string; title: string };
  sizes?: string;
  className?: string;
}) {
  return (
    <CardCover
      motif={card.motif}
      word={card.word}
      tint={card.tint}
      photo={card.photo}
      alt={card.photo ? `${card.title} card` : ""}
      sizes={sizes}
      className={className}
    />
  );
}
