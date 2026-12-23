import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // "Back" returns to where the visitor was. The router has to do it: the
    // browser's own way does not survive a page transition.
    scrollRestoration: true,
    // A page's code is fetched when the pointer rests on its link (on a phone, at
    // the touch), so the page is there at the click.
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    // One page fades into the next, where the browser can do it. Not for a jump
    // within a page. The timing is in styles/pages.css.
    defaultViewTransition: { types: ({ pathChanged }) => (pathChanged ? ["page"] : false) },
  });

  return router;
};
