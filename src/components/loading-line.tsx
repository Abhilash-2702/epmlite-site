import { useRouterState } from "@tanstack/react-router";

/* The next page is on its way. On a slow phone line that takes a second or two, and without a sign the tap
   seems to have been lost. The site's own line runs along the top edge meanwhile. It waits a fifth of a
   second, so a page that is there at once never shows it (styles in pages.css). */
export function LoadingLine() {
  const waiting = useRouterState({
    select: ({ isLoading, location, resolvedLocation }) =>
      isLoading && !!resolvedLocation && resolvedLocation.pathname !== location.pathname,
  });
  return waiting ? (
    <div className="pg-loading" role="progressbar" aria-label="Loading" data-waiting="" />
  ) : null;
}
