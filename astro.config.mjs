import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://giacomo7000.github.io",
  redirects: {
    "/projects/applied-ai-work": "/experience/applied-ai-work",
    "/it/projects/applied-ai-work": "/it/experience/applied-ai-work",
    "/projects/driverless-path-planning": "/experience/driverless-path-planning",
    "/it/projects/driverless-path-planning": "/it/experience/driverless-path-planning",
  },
  integrations: [sitemap()],
});
