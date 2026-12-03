/**
 * Small arrow for links. It is drawn as an SVG so it never depends on the
 * visitor's fonts (a text arrow can show up as an empty box), and it points
 * left, which is "forward" in right-to-left text.
 */
export default function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block h-[1em] w-[1em] align-[-0.1em] ${className}`}
    >
      <path d="M13.5 8h-11M6.5 4 2.5 8l4 4" />
    </svg>
  );
}
