// The AppAddress mark: a nested "AA" monogram — a large white A with a smaller
// periwinkle A set inside it. Geometry is lifted from the brand favicon so it
// stays crisp at any size; the square background is dropped so the mark blends
// into the page, and the indigo glow becomes an optional drop-shadow.
export function Monogram({
  className,
  glow = false,
}: {
  className?: string;
  glow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="AppAddress"
      style={
        glow
          ? { filter: "drop-shadow(0 22px 70px rgb(var(--glow-indigo) / 0.55))" }
          : undefined
      }
    >
      <path
        fill="#F7F7FC"
        fillRule="evenodd"
        d="M288.6 102.4 L223.4 102.4 L53.8 409.6 L111.1 409.6 L253.0 152.6 L259.0 152.6 L400.9 409.6 L458.2 409.6 L288.6 102.4Z"
      />
      <path
        fill="#8B85F5"
        fillRule="evenodd"
        d="M330.3 348.2 L282.4 256.0 L229.6 256.0 L149.8 409.6 L193.9 409.6 L208.6 381.4 L303.4 381.4 L318.1 409.6 L362.2 409.6 L347.5 381.4 L330.3 348.2ZM258.6 295.1 L286.2 348.2 L225.8 348.2 L253.4 295.1 L258.6 295.1Z"
      />
    </svg>
  );
}
