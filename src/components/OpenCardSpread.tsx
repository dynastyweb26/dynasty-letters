/**
 * The inside of an opened card (design/screens/Spread.dc.html).
 * Left: inside of the cover with the handwritten line. Right: the poem page with
 * To / From. The poem is always real text, never an image.
 *
 * Panels size themselves with container units relative to their own width, so the
 * same panels are used flat here and animated inside CardStage.
 */

const PAPER_DOTS = "radial-gradient(rgba(43,42,46,0.05) 0.6px, transparent 0.9px)";

export function InsideCoverPanel({ line, artistName, className = "", style }: { line: string; artistName: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`relative aspect-[5/7] w-full bg-card ${className}`}
      style={{ containerType: "inline-size", backgroundImage: PAPER_DOTS, backgroundSize: "4px 4px", ...style }}
    >
      {/* Padding lives on this inner box: cqw on the container itself would resolve against its parent */}
      <div className="absolute inset-0 box-border flex flex-col items-center justify-center" style={{ padding: "13cqw 10.9cqw", gap: "4.35cqw" }}>
      <svg aria-hidden="true" viewBox="0 0 120 70" className="w-[36%]">
        <g fill="none" stroke="#C9A24B" strokeWidth="1.3" strokeLinecap="round">
          <path d="M10 40 C30 20 46 20 60 36 C74 20 90 20 110 40" />
          <path d="M60 36 C56 48 50 56 40 60 M60 36 C64 48 70 56 80 60" />
          <circle cx="60" cy="18" r="4" fill="#C9A24B" />
        </g>
      </svg>
      <div className="whitespace-pre-line text-center font-hand leading-[1.2] text-charcoal" style={{ fontSize: "7.4cqw" }}>
        {line}
      </div>
      </div>
      <div className="absolute inset-x-0 text-center leading-normal text-muted" style={{ bottom: "7.8cqw", fontSize: "max(10px, 3cqw)" }}>
        Illustration by {artistName}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0"
        style={{ width: "7.8cqw", background: "linear-gradient(90deg, rgba(43,42,46,0) 0%, rgba(43,42,46,0.12) 100%)" }}
      />
    </div>
  );
}

export function PoemPanel({ lines, to, from, className = "", style }: { lines: string[]; to: string; from: string; className?: string; style?: React.CSSProperties }) {
  const n = lines.length;
  const poemSize = n > 10 ? "4.46cqw" : n > 8 ? "4.9cqw" : "5.33cqw";
  return (
    <div
      className={`relative aspect-[5/7] w-full bg-paper text-center ${className}`}
      style={{ containerType: "inline-size", ...style }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0"
        style={{ width: "6.5cqw", background: "linear-gradient(90deg, rgba(43,42,46,0.14) 0%, rgba(43,42,46,0) 100%)" }}
      />
      <div className="absolute inset-0 box-border flex flex-col justify-center" style={{ padding: "10.9cqw 7.8cqw 9.6cqw" }}>
      <div className="min-h-[1em] text-left font-hand text-charcoal" style={{ fontSize: "7.4cqw", marginBottom: "4.35cqw" }}>
        {to ? `${to},` : ""}
      </div>
      <div className="font-serif italic leading-[1.55] text-ink" style={{ fontSize: poemSize }}>
        {lines.map((l, i) => (
          <div key={i} className="min-h-[1.55em]">
            {l}
          </div>
        ))}
      </div>
      <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className="mx-auto w-[40%]" style={{ height: "2.4cqw", marginTop: "4.8cqw" }}>
        <path d="M3 6 C20 3 34 8 52 5 C68 2.5 82 6.5 97 4" fill="none" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="min-h-[1em] text-right font-hand text-charcoal" style={{ fontSize: "7.4cqw", marginTop: "3.5cqw" }}>
        {from}
      </div>
      </div>
    </div>
  );
}

export function OpenCardSpread({
  lines,
  to = "",
  from = "",
  insideLine,
  artistName,
  single = false,
}: {
  lines: string[];
  to?: string;
  from?: string;
  insideLine: string;
  artistName: string;
  /** Mobile: only the right-hand poem page, 78% wide (Spread `single`) */
  single?: boolean;
}) {
  return (
    <div className="w-full font-sans text-ink" style={{ containerType: "inline-size" }}>
      {/* cqw here resolves against this outer container */}
      <div className="flex justify-center" style={{ perspective: "220cqw", padding: "2cqw 0 4cqw" }}>
        {!single ? (
          <div className="w-[46%]" style={{ transform: "rotateY(18deg)", transformOrigin: "right center", boxShadow: "-2.6cqw 3.6cqw 5.6cqw rgba(43,42,46,0.2)" }}>
            <InsideCoverPanel line={insideLine} artistName={artistName} />
          </div>
        ) : null}
        <div className={single ? "w-[78%]" : "w-[46%]"} style={{ boxShadow: "2cqw 3.6cqw 5.6cqw rgba(43,42,46,0.18)" }}>
          <PoemPanel lines={lines} to={to} from={from} />
        </div>
      </div>
    </div>
  );
}
