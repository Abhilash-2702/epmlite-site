import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // The page a visitor lands on is left where it stands. Otherwise the router
  // scrolls it to the top when it comes alive: away from someone who has begun to
  // read, or from the sentence a search result points at (#:~:text=). After a
  // reload it still puts the page back exactly where it was.
  let landing =
    typeof document !== "undefined" &&
    (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)
      ?.type === "navigate";

  const router = createRouter({
    routeTree,
    // "Back" returns to where the visitor was. The router has to do it: the
    // browser's own way does not survive a page transition.
    scrollRestoration: () => {
      const restore = !landing;
      landing = false;
      return restore;
    },
    // A page's code is fetched when the pointer rests on its link (on a phone, at
    // the touch), so the page is there at the click.
    defaultPreload: "intent",
    // One page fades into the next, where the browser can do it. Not for a jump
    // within a page. The timing is in styles/pages.css.
    defaultViewTransition: { types: ({ pathChanged }) => (pathChanged ? ["page"] : false) },
  });

  return router;
};
