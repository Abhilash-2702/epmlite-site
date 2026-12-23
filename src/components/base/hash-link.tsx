import type { ReactNode } from "react";
import { scrollToHash } from "@/lib/scroll-to-hash";

/**
 * A link to another section of the same page. Scrolls smoothly, and jumps under
 * reduced motion. If the target is missing it behaves as a plain link.
 */
export function HashLink({
  hash,
  className,
  children,
}: {
  hash: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`#${hash}`}
      className={className}
      onClick={(e) => {
        if (scrollToHash(hash)) e.preventDefault();
      }}
    >
      {children}
    </a>
  );
}
