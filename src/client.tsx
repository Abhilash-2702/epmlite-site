import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { RouterClient } from "@tanstack/react-router/ssr/client";
import { getRouter } from "./router";

// The framework's own start file also loads the code that calls server functions (16 KB compressed).
// This site has none, so it starts the router directly. If a server function is ever added, delete
// this file, and the framework goes back to its default.
const router = getRouter();

const start = () =>
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <RouterClient router={router} />
      </StrictMode>,
    );
  });

// Draw first, start second. On a slow phone the script is often ready before the first frame is
// drawn, and starting it then would hold the words back.
requestAnimationFrame(() => setTimeout(start));
