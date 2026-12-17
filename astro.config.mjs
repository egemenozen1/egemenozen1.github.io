import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://egemenozen1.github.io',
  // This is the account's root GitHub Pages site, so it has no repository-name base path.
  output: 'static',
  trailingSlash: 'always',
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: ["default-src 'self'", "img-src 'self' data:", "object-src 'none'", "base-uri 'none'", "form-action 'none'"],
      // No inline style attributes in the markup (2026-12-18), so style-src-attr is not relaxed; scripts still set
      // custom properties through the CSSOM, which CSP allows.
      styleDirective: { resources: [{ resource: "'self'", kind: 'element' }] },
    },
  },
});
