/**
 * Hand-drawn wobble for decoration only (promo tiles, headings, bubbles, empty states).
 * Rendered once in the root layout. Use it through the `.rough-border` utility,
 * which applies the filter to a ::before border so the content inside stays crisp.
 *
 * Never apply it to text, prices, buttons or form fields (CLAUDE.md rule 7).
 */
export const ROUGH_FILTER_ID = "dl-rough";

export function RoughFilter() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <filter id={ROUGH_FILTER_ID} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
