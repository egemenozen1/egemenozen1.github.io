// Source-level guardrails for content and accessibility decisions. Dependency-free.
import fs from 'node:fs';

const read = (f) => fs.readFileSync(f, 'utf8');
let failures = 0;
const fail = (msg) => { console.error(`FAIL ${msg}`); failures++; };

const required = [
  'astro.config.mjs', 'src/config/site.ts', 'src/content.config.ts',
  'src/layouts/BaseLayout.astro', 'src/components/Header.astro', 'src/components/Footer.astro',
  'src/components/StoryCanvas.astro', 'src/components/EvidenceLedger.astro', 'src/components/MissionReplay.astro',
  'src/components/HorizonExplorer.astro',
  'src/pages/index.astro', 'src/pages/projects/[id].astro', 'src/pages/404.astro',
  'src/pages/privacy.astro', 'src/pages/robots.txt.ts', 'src/pages/sitemap.xml.ts', 'src/styles/global.css',
  'src/data/metrics_by_horizon.csv', 'src/data/baseline.json', 'src/data/provenance.json',
  'public/favicon.svg', 'public/og.png', 'scripts/site-html-check.mjs', 'scripts/dist-check.mjs',
];
for (const file of required) if (!fs.existsSync(file)) fail(`missing ${file}`);

// Approved project set and order (owner's hiring brief, 2026-12-22): one project per role family first, then the live
// demos, the agent system, the released open-source tools and the lab.
const expected = ['ai-security-evaluation', 'quote-desk', 'ictavo', 'futureme-ai', 'genomics-study-intelligence', 'ego-ai-studio', 'prepublic', 'ai-session-doctor', 'ai-config-inspector', 'pytorch-forecasting-tft', 'recommendation-systems', 'antidepressant-binding-mechanisms'];
const md = fs.readdirSync('src/content/projects').filter((f) => f.endsWith('.md'));
const order = (f) => Number(read(`src/content/projects/${f}`).match(/^order:\s*(\d+)/m)?.[1] ?? 0);
const actual = md.sort((a, b) => order(a) - order(b)).map((f) => f.replace(/\.md$/, ''));
if (JSON.stringify(actual) !== JSON.stringify(expected)) fail(`project order ${actual.join(', ')} does not match the approved set`);
for (const f of md) {
  const c = read(`src/content/projects/${f}`);
  for (const key of ['title', 'category', 'thesis', 'summary', 'year', 'role', 'status', 'order', 'flagship', 'disciplines', 'technologies', 'evidence']) {
    if (!new RegExp(`^${key}:`, 'm').test(c)) fail(`${f} missing field ${key}`);
  }
  if (!/state:\s*limit|state:\s*private/.test(c)) fail(`${f} must state at least one limit or privacy boundary in its evidence ledger`);
}

const index = read('src/pages/index.astro');
const layoutText = read('src/layouts/BaseLayout.astro');
const visible = [index, ...md.map((f) => read(`src/content/projects/${f}`)), ...fs.readdirSync('src/components').map((f) => read(`src/components/${f}`))].join('\n');

// Owner decisions carried over from the previous release.
if (/walmart/i.test(visible)) fail('the removed Walmart project is referenced');
if (/contract[- ]scanner/i.test(visible)) fail('Contract Scanner is not publicly reachable and must not be linked');
if (!index.includes('MSc Data Analytics — BSBI Berlin') || !index.includes('BSc Genetics & Bioengineering — Istanbul Bilgi University')) fail('approved degree names are missing');
if (!index.includes('Teleperformance (formerly Majorel), Berlin<small>03/2025 — 09/2026')) fail('work history must match the CVs (Teleperformance 03/2025 – 09/2026)');
// Owner decision 2026-12-18: no Impressum and no postal address; the public contact is the email address.
const everything = [visible, read('src/layouts/BaseLayout.astro'), read('src/config/site.ts'), read('src/components/Footer.astro'), read('src/pages/privacy.astro')].join('\n');
if (fs.existsSync('src/pages/impressum.astro') || /straße|strasse|\b\d{5}\s+Berlin|impressum/i.test(everything)) fail('no Impressum page and no postal address');
const footer = read('src/components/Footer.astro');
if (!footer.includes('/privacy/') || !footer.includes('mailto:')) fail('footer must link the privacy page and the email address');
// CV alignment 2026-12-17: positioning, role and offer must match the final CVs.
if (/data analyst|\bfounder\b|for businesses|hire \/ automate|describe your process|MITORIC|garden leave/i.test(everything.replace(/https:\/\/ictavo\.mitoric\.com\/?/g, ''))) fail('copy contradicts the final CVs (role, positioning or service offer)');
// Owner decision 2026-12-22: one message and two role families; not an AI/ML engineer or data scientist profile.
const config = read('src/config/site.ts');
if (!config.includes('AI quality & automation') || !index.includes('I speak German, build AI and automation, and <em>prove that it works correctly.</em>')) fail('the one message is missing');
if (/\b(AI|ML|machine learning) engineer\b|data scientist/i.test(index + config + layoutText)) fail('positioning is AI quality and automation, not AI/ML engineer or data scientist');
// The security result is only true with its context: both checkers, both error types, synthetic data.
for (const part of ['<b>40</b> of 70', '<b>5</b> of 50', '<b>0</b> of 70', '<b>0</b> of 50', 'Synthetic texts, one run per text']) if (!index.includes(part)) fail(`home proof table lacks: ${part}`);
// Every project title can morph into its case page: one view-transition rule per project, no inline styles.
for (const f of md) if (!read('src/styles/global.css').includes(`[data-vt='${f.replace(/\.md$/, '')}']`)) fail(`${f} has no view-transition rule`);
if (/\sstyle=/.test(visible + read('src/pages/projects/[id].astro') + read('src/pages/privacy.astro'))) fail('inline style attribute: the content security policy blocks them');
if (/10\+ projects|lorem ipsum|example\.com|salary|€\s?\d{2}K|Madrid/i.test(visible)) fail('placeholder, unverified or private claim detected');
const german = read('src/pages/de/index.astro');
if (/preisliste anfordern|angebot anfordern|dienstleistung|stundensatz|kostenlos/i.test(german) || !german.includes('feste Stelle')) fail('the German page is a job application, not a service offer');
if (/Projeler|Eğitim|İletişim|Türkçe|Hakkında/.test(visible)) fail('Turkish UI copy remains; the public interface is English');

// Accessibility and motion.
const layout = read('src/layouts/BaseLayout.astro');
if (!layout.includes('<main id="main" tabindex="-1">')) fail('skip-link target must accept programmatic focus');
const css = read('src/styles/global.css');
if (!css.includes('@media (prefers-reduced-motion: reduce)')) fail('styles must respect reduced motion');
for (const c of ['StoryCanvas', 'MissionReplay']) if (!read(`src/components/${c}.astro`).includes('prefers-reduced-motion')) fail(`${c} must respect reduced motion in script`);
if (!read('src/pages/index.astro').includes('aria-label="From DNA to agents')) fail('story section needs a text label');
if (/fonts\.googleapis|fonts\.gstatic|googletagmanager|plausible|analytics\.js/i.test(layout + visible)) fail('no third-party fonts or analytics: privacy page promises none');

console.log(`Source audit: ${required.length} required paths, ${md.length} projects. Failures: ${failures}`);
if (failures) process.exit(1);
