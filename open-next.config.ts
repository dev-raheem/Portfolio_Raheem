import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Cloudflare Workers build (OpenNext). The whole site is prerendered at build time and only
 * changes when it is deployed again, so pages are served straight from Workers static assets:
 * no R2 bucket or KV namespace to set up, and nothing to revalidate.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
