import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/**
 * The call to action within thumb reach on long pages, phones only. From 640px
 * up the fixed header always shows "Try with your data", so a second floating
 * button there would only cover the text.
 *
 * It appears once the reader is past the hero and leaves again when the footer
 * is on screen: the footer carries its own closing block, and two competing
 * calls to action on top of each other are worse than one.
 */
export function StickyCta({
  label = "Book a demo",
  to = "/demo",
}: {
  label?: string;
  to?: string;
}) {
  const [past, setPast] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -10% 0px",
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const show = past && !footerVisible;

  return (
    <div aria-hidden={!show} className={`hp-home hp-navy pg-sticky${show ? " pg-sticky-on" : ""}`}>
      <Link to={to} tabIndex={show ? undefined : -1} className="hp-btn hp-btn-primary">
        {label}
        <ArrowRight className="hp-ic" aria-hidden="true" />
      </Link>
    </div>
  );
}
