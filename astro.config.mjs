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

const isNetlifyPreview = process.env.NETLIFY === 'true' && process.env.CONTEXT !== 'production';
const indexableSiteUrl = settings.previewNoindex || isNetlifyPreview ? undefined : settings.siteUrl;

export default defineConfig({
  site: indexableSiteUrl ?? undefined,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
