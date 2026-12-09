/// <reference types="astro/client" />

type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

interface Env {
  ASSETS: Fetcher;
  // Bucket R2 con los videos del Hero (ver wrangler.jsonc)
  MEDIA: R2Bucket;
}

interface ImportMetaEnv {
  readonly PUBLIC_GOOGLE_MAPS_API_KEY: string;
}

declare namespace App {
  interface Locals extends Runtime {}
}
