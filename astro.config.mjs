import { defineConfig } from 'astro/config';
import settings from './brief/site-config.json' with { type: 'json' };

if (!settings.previewNoindex && !settings.siteUrl) {
  throw new Error('Set the approved canonical site URL before enabling indexing.');
}

if (settings.siteUrl) {
  const url = new URL(settings.siteUrl);
  if (url.protocol !== 'https:' || url.href !== `${url.origin}/` || url.username || url.password) {
    throw new Error('siteUrl must be the HTTPS origin of the approved domain.');
  }
}

export default defineConfig({
  site: settings.siteUrl ?? undefined,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
