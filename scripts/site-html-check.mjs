/** Shared, dependency-free checks for generated static HTML. */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'preview');
const production = path.basename(root) === 'dist';
if (!fs.existsSync(root)) {
  console.error(`Missing directory: ${root}`);
  process.exit(1);
}
const list = (d) => fs.readdirSync(d,{withFileTypes:true}).flatMap((x) => {
  const f=path.join(d,x.name);
  return x.isDirectory()?list(f):(f.endsWith('.html')?[f]:[]);
});
const pages=list(root);
let failures=0;
const fail=(msg)=>{console.error(`FAIL ${msg}`); failures++;};
const attr=(tag,key)=>{
  const m=tag.match(new RegExp(`\\b${key}\\s*=\\s*["']([^"']*)["']`,'i'));
  return m?.[1]??null;
};
function resolvedFile(from,href){
  const pure=href.split('#')[0].split('?')[0];
  if(!pure) return from;
  const dest=pure.startsWith('/')?path.join(root,pure):path.resolve(path.dirname(from),pure);
  if(!path.resolve(dest).startsWith(root+path.sep) && path.resolve(dest)!==root) return null;
  if(fs.existsSync(dest) && fs.statSync(dest).isFile())return dest;
  const pretty=path.join(dest,'index.html');
  if(fs.existsSync(pretty))return pretty;
  if(!path.extname(dest) && fs.existsSync(`${dest}.html`))return `${dest}.html`;
  return dest;
}
for(const file of pages){
  const raw = fs.readFileSync(file, 'utf8');
  // Inline scripts are minified code, not markup: strip them before scanning tags.
  const html=raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  const rel=path.relative(root,file);
  if (production) {
    const policy = raw.match(/<meta\b[^>]*http-equiv="content-security-policy"[^>]*>/i);
    const script = raw.search(/<script\b/i);
    const scriptDirective = policy?.[0].match(/\bscript-src\s+([^;]+)/i)?.[1];
    if (!policy || (script >= 0 && policy.index > script) ||
        !scriptDirective?.includes("'self'") || /'unsafe-inline'|'unsafe-eval'/.test(scriptDirective)) {
      fail(`${rel}: expected an early content security policy with restricted scripts`);
    }
    if (/'unsafe-inline'/.test(policy?.[0] ?? '')) fail(`${rel}: the content security policy allows inline styles or scripts`);
    if (/<[a-z][^>]*\sstyle\s*=/i.test(html)) fail(`${rel}: inline style attribute (blocked by the content security policy)`);
    // CV alignment (2026-12-17) and the owner's decision to drop the Impressum (2026-12-18).
    const text = html.replace(/https:\/\/ictavo\.mitoric\.com\/?/g, '');
    if (/data analyst|\bfounder\b|for businesses|hire \/ automate|MITORIC|impressum|garden leave|geburtsdatum|date of birth|\+49/i.test(text)) fail(`${rel}: copy that contradicts the final CVs or exposes private data`);
  }
  if(!new RegExp('<html\\s+lang="'+(rel.split(path.sep)[0]==='de'?'de':'en')+'"','i').test(html))fail(`${rel}: missing HTML language`);
  if(!/<meta\s+name="viewport"/i.test(html))fail(`${rel}: missing responsive viewport`);
  if(production && !/<meta\s+name="description"\s+content="[^"]+"/i.test(html))fail(`${rel}: missing search description`);
  if(production && !/<meta\s+property="og:title"\s+content="[^"]+"/i.test(html))fail(`${rel}: missing social title`);
  if(production && !/<meta\s+name="twitter:card"\s+content="summary(?:_large_image)?"/i.test(html))fail(`${rel}: missing social card metadata`);
  if(production && rel!=='404.html' && !/<link\s+rel="canonical"\s+href="https:\/\/egemenozen1\.github\.io\//i.test(html))fail(`${rel}: missing canonical URL`);
  const nH1=(html.match(/<h1(?:\s|>)/gi)||[]).length;
  if(nH1!==1)fail(`${rel}: expected exactly one H1, found ${nH1}`);
  const ids=new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map(x=>x[1]));
  if(ids.size!==[...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].length)fail(`${rel}: duplicate IDs`);
  if(!ids.has('main'))fail(`${rel}: main landmark missing id`);
  if(/example\.com|10\+ projects|lorem ipsum|width:\s*9[05]%/i.test(html))fail(`${rel}: placeholder or unsupported claim`);
  for(const match of html.matchAll(/<a\b[^>]*>/gi)){
    const tag=match[0],href=attr(tag,'href');
    if(!href) {fail(`${rel}: anchor without href`);continue;}
    if(/^mailto:/.test(href))continue;
    if(/^https?:\/\//.test(href)){
      if(attr(tag,'target')==='_blank' && !/\bnoopener\b/.test(attr(tag,'rel')||''))fail(`${rel}: missing noopener on external link ${href}`);
      continue;
    }
    if(/^(tel:|javascript:|data:)/.test(href)){fail(`${rel}: disallowed href scheme ${href}`);continue;}
    const resolved=resolvedFile(file,href);
    if(!resolved || !fs.existsSync(resolved)) {fail(`${rel}: broken local href ${href}`);continue;}
    const hash=href.includes('#')?decodeURIComponent(href.split('#')[1]):'';
    if(hash){
      const content=resolved===file?html:fs.readFileSync(resolved,'utf8');
      const idsThere=[...content.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map(x=>x[1]);
      if(!idsThere.includes(hash))fail(`${rel}: missing #${hash} anchor in ${href}`);
    }
  }
}
if (production) {
  // Only the two owner-approved web CVs are published, and both are real PDFs.
  const cvDir = path.join(root, 'cv');
  const cvs = fs.existsSync(cvDir) ? fs.readdirSync(cvDir).sort() : [];
  if (JSON.stringify(cvs) !== JSON.stringify(['Egemen_Oezen_CV_EN.pdf', 'Egemen_Oezen_Lebenslauf_DE.pdf'])) fail(`cv/: unexpected files ${cvs.join(', ')}`);
  for (const f of cvs) if (fs.readFileSync(path.join(cvDir, f)).subarray(0, 5).toString() !== '%PDF-') fail(`cv/${f}: not a PDF`);
}
console.log(`HTML audit: ${pages.length} pages, ${failures} failure(s).`);
if(failures)process.exit(1);
