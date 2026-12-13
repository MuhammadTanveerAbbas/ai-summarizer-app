import { useState } from "react";
import { Globe } from "lucide-react";
import { faviconUrl } from "../lib/url";

/**
 * The site icon for a URL, with a neutral glyph when the icon
 * cannot be loaded. No layout shift: the box is fixed by width and height.
 */
const SiteIcon = ({ url, size = 16 }) => {
  const [failedFor, setFailedFor] = useState(null);
  const source = faviconUrl(url);

  if (!source || failedFor === url) {
    return (
      <Globe size={size} aria-hidden="true" className="shrink-0 text-ink-3" />
    );
  }

  return (
    <img
      src={source}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailedFor(url)}
      className="shrink-0 rounded-[3px]"
    />
  );
};

export default SiteIcon;
