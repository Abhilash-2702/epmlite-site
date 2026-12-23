import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FrontPage } from "@/components/front/page";
import { HOME_FAQ } from "@/components/home/faq-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Finance Automation Software | AI Forecasting & Finance Agents",
      description:
        "Discover finance automation software with AI forecasting and AI agents for finance. Automate planning, forecasting and decisions with NashOS.",
      path: "/",
      faq: import.meta.env.SSR ? HOME_FAQ : undefined,
    }),
  component: Index,
});

function Index() {
  return (
    <div className="hp-home fr">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <FrontPage />
      </main>
      <SiteFooter />
    </div>
  );
}
