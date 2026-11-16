import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "nextstep-cambodia",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-15",
    // Public address is https://nextstep-kh.pages.dev (cloudflare-pages/ forwards to this Worker via a
    // service binding), so the *.workers.dev address is turned off to avoid a duplicate copy of the site.
    workersDev: false,
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      // Assistant API limits (src/app/api/assistant/route.ts). Namespace IDs are arbitrary, unique per account.
      ASSISTANT_IP_LIMIT: bindings.rateLimit({ namespace: "1001", simple: { limit: 5, period: 60 } }),
      ASSISTANT_AI_LIMIT: bindings.rateLimit({ namespace: "1002", simple: { limit: 40, period: 60 } }),
    },
  }),
});
