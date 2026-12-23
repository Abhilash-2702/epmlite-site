import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

// NashOS marketing site — TanStack Start + Vercel.
// Deployment target is set via NITRO_PRESET=vercel env var in vercel.json,
// which Nitro picks up to emit Vercel's Build Output API v3 at .vercel/output/.
// (Cloudflare adapter and Lovable wrapper removed; see git history pre-rebuild for the prior config.)
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    // Every page is written to a file at build time. Vercel answers with it from the place nearest to the
    // visitor, instead of starting a function in Washington. An unknown address still reaches the function
    // and gets the real 404 page. A page that nothing links to is not found by the crawler: link it.
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true, failOnError: true, concurrency: 4 },
    }),
    viteReact(),
  ],
  build: {
    // A font stays a file of its own, however small: inside the stylesheet it would hold up the first paint of
    // every page, also of those that never print one of its characters.
    assetsInlineLimit: (file) => (file.endsWith(".woff2") ? false : undefined),
  },
});
