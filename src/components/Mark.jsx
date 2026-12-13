/**
 * Brand mark: three lines getting shorter, the last one in the accent.
 * Reads as the product: long text compressed into a short one.
 */
const Mark = ({ size = 28, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="6" className="fill-ink" />
    <rect x="5.5" y="7.5" width="13" height="2" rx="1" className="fill-paper" />
    <rect x="5.5" y="11" width="9.5" height="2" rx="1" className="fill-paper" />
    <rect
      x="5.5"
      y="14.5"
      width="5.5"
      height="2"
      rx="1"
      className="fill-accent-bright"
    />
  </svg>
);

export default Mark;
