import { Linkedin } from "lucide-react";
import { SOCIAL_PROFILES } from "@/lib/social";

// X has no lucide glyph (the bird is the old brand), so it is inlined.
// Exported for the site footer, which renders the same profiles in its own markup.
export function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/**
 * Official profile links on /contact, called the same as in the footer. The same
 * URLs are emitted as Organization `sameAs` so the brand entity resolves.
 */
export function SocialLinks() {
  return (
    <ul className="pg-social" role="list">
      {SOCIAL_PROFILES.map((p) => (
        <li key={p.url}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`NashOS on ${p.name} (opens in a new tab)`}
            title={`NashOS on ${p.name}`}
          >
            {p.icon === "linkedin" ? <Linkedin aria-hidden="true" /> : <XMark />}
          </a>
        </li>
      ))}
    </ul>
  );
}
