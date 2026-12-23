// Chromium regression checks against a running build preview.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const executable = process.env.CHROME_PATH ?? (process.platform === 'win32'
  ? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  : 'google-chrome');
const base = process.argv[2] ?? 'http://127.0.0.1:4321';
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-qa-'));
const browser = spawn(executable, [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  // Headless Linux may have no pointing device. Give the desktop profile a mouse.
  '--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
let launchError;
browser.on('error', (error) => { launchError = error; });
let browserLog = '';
browser.stderr.setEncoding('utf8').on('data', (chunk) => {
  browserLog = (browserLog + chunk).slice(-4096);
});
let socket;

async function until(probe, label, attempts = 60) {
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (await probe()) return;
    await wait(80);
  }
  throw new Error('Timed out: ' + label);
}
try {
  const portFile = path.join(profile, 'DevToolsActivePort');
  let endpoint;
  try {
    await until(() => {
      if (launchError) throw launchError;
      // Some Edge builds hand the session to another process and let the launcher exit with 0; the endpoint decides.
      assert(browser.exitCode === null || browser.exitCode === 0, 'Chromium exited before debugging was ready');
      if (fs.existsSync(portFile)) {
        const [port, browserId] = fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/);
        if (port && browserId) endpoint = 'ws://127.0.0.1:' + port + browserId;
      }
      endpoint ??= browserLog.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[\w-]+)/)?.[1];
      return endpoint !== undefined;
    }, 'Chromium debugging endpoint', 250);
  } catch (error) {
    if (browserLog.trim()) console.error(browserLog.trim());
    throw error;
  }
  socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  let sessionId;
  const pending = new Map();
  const failures = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Runtime.exceptionThrown') {
      const detail = message.params.exceptionDetails;
      failures.push(detail.exception?.description ?? detail.text);
    }
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
      failures.push(message.params.entry.text);
    }
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      failures.push(message.params.args.map((arg) => arg.value ?? arg.description).join(' '));
    }
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    clearTimeout(request.timer);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const next = ++id;
    const timer = setTimeout(() => { pending.delete(next); reject(new Error('CDP timeout: ' + method)); }, 8000);
    pending.set(next, { resolve, reject, timer });
    socket.send(JSON.stringify({ id: next, method, params, ...(sessionId && { sessionId }) }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  ({ sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }));
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: "window.cspViolations=[]; addEventListener('securitypolicyviolation', e=>cspViolations.push(e.effectiveDirective+' '+e.blockedURI));",
  });

  const evaluate = async (expression) => {
    const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    assert(!res.exceptionDetails, res.exceptionDetails?.exception?.description);
    return res.result.value;
  };
  const viewport = async (width, height = 900, mobile = width < 768) => {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  };
  let navigation = 0;
  const visit = async (route, width, height, mobile) => {
    await viewport(width, height, mobile);
    const url = new URL(route, base);
    url.searchParams.set('browser-check', String(++navigation));
    const loaded = await send('Page.navigate', { url: url.href });
    assert(!loaded.errorText, loaded.errorText);
    await until(() => evaluate('location.search===' + JSON.stringify(url.search) + ' && document.readyState==="complete"').catch(() => false), url.href);
  };
  const csp = async () => assert.deepEqual(await evaluate('window.cspViolations'), [], 'CSP violations in page');
  const key = async (name, modifiers = 0) => {
    const code = { Tab: 9, Escape: 27, Enter: 13, ArrowRight: 39 }[name];
    const event = { key: name, code: name, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code, modifiers };
    await send('Input.dispatchKeyEvent', { ...event, type: 'keyDown', ...(name === 'Enter' && { text: '\r', unmodifiedText: '\r' }) });
    await send('Input.dispatchKeyEvent', { ...event, type: 'keyUp' });
  };

  const routes = ['/', '/projects/futureme-ai/', '/projects/pytorch-forecasting-tft/', '/projects/ego-ai-studio/', '/projects/ictavo/', '/projects/genomics-study-intelligence/', '/projects/recommendation-systems/', '/projects/antidepressant-binding-mechanisms/', '/projects/prepublic/', '/projects/ai-session-doctor/', '/projects/ai-config-inspector/', '/projects/quote-desk/', '/projects/ai-security-evaluation/', '/de/'];
  const widths = [320, 360, 390, 721, 768, 1280, 1440];
  let viewportChecks = 0;
  for (const route of routes) {
    for (const width of widths) {
      await visit(route, width);
      const layout = await evaluate("({ width: innerWidth, scroll: document.documentElement.scrollWidth, heading: !!document.querySelector('h1') })");
      assert(layout.width === width && layout.scroll <= width + 1 && layout.heading, route + ' ' + width + 'px ' + JSON.stringify(layout));
      if (route === '/projects/recommendation-systems/' && width === 320) {
        assert(await evaluate(`(() => {
          const heading = document.querySelector('h1');
          const text = document.createRange();
          text.selectNodeContents(heading);
          const fits = text.getBoundingClientRect().right <= heading.getBoundingClientRect().right + 1;
          const node = heading.firstChild;
          const word = 'recommendation';
          const start = node.textContent.indexOf(word);
          text.setStart(node, start);
          text.setEnd(node, start + word.length);
          return fits && text.getClientRects().length === 1;
        })()`), 'The full recommendation title fits at 320px without splitting the longest word');
      }
      await csp();
      viewportChecks++;
    }
  }
  console.log('Responsive layout: ' + viewportChecks + ' viewport checks passed.');

  await visit('/', 390, 320);
  await until(() => evaluate("document.querySelector('[data-menu-ready]') !== null"), 'enhanced mobile menu');
  await evaluate("document.querySelector('.menu-btn').focus()");
  await key('Enter');
  await until(() => evaluate("document.querySelector('#mobile-menu').matches(':modal') && document.activeElement.classList.contains('close')"), 'opened dialog focuses Close');
  await key('Tab', 8);
  assert(await evaluate("document.activeElement.matches('#mobile-menu p a:last-child') && document.querySelector('#mobile-menu').scrollTop > 0"));
  await key('Tab');
  assert(await evaluate("document.activeElement.classList.contains('close')"));
  await key('Escape');
  assert(await evaluate("!document.querySelector('#mobile-menu').open && document.activeElement.matches('.menu-btn') && document.activeElement.getAttribute('aria-expanded') === 'false'"));
  await key('Enter');
  await evaluate("document.querySelector('#mobile-menu a[href=\"/#contact\"]').focus()");
  await key('Enter');
  await until(() => evaluate("location.hash==='#contact' && document.activeElement.id==='contact' && !document.querySelector('#mobile-menu').open"), 'contact anchor focus');
  await csp();
  await visit('/', 680, 500, false);
  await evaluate("document.querySelector('.menu-btn').click()");
  await viewport(900, 500, false);
  await until(() => evaluate("!document.querySelector('#mobile-menu').open && document.activeElement.matches('.nav-links a')"), 'menu closes at desktop breakpoint');
  console.log('Mobile dialog: short-height scrolling, focus wrapping, Escape, hash navigation and resize passed.');

  await send('Emulation.setScriptExecutionDisabled', { value: true });
  await visit('/projects/futureme-ai/', 390);
  await evaluate("document.querySelector('.menu-fallback summary').focus()");
  await key('Enter');
  assert(await evaluate("getComputedStyle(document.querySelector('.menu-btn')).display === 'none' && document.querySelector('.menu-fallback[open] a[href=\"/#work\"]') !== null"));
  await visit('/', 390);
  assert(await evaluate(`(() => {
    const button = document.querySelector('[data-copy]');
    const mail = document.querySelector('[data-mail]');
    return getComputedStyle(button).display === 'none' && mail.href === 'mailto:' + mail.textContent.trim()
      && document.querySelector('#contact noscript').textContent.includes('Select and copy');
  })()`), 'Copy email has a usable static fallback');
  await visit('/projects/pytorch-forecasting-tft/', 390);
  assert(await evaluate(`(() => {
    const control = document.querySelector('.horizon-control');
    const fallback = document.querySelector('[data-horizon-static]');
    const chart = document.querySelector('.horizon > svg');
    return getComputedStyle(control).display === 'none' && getComputedStyle(fallback).display !== 'none'
      && fallback.textContent.includes('12 hours ahead') && fallback.textContent.includes('all 24 horizons')
      && chart.querySelector('[data-o="line"]').getAttribute('x1') === chart.querySelector('[data-o="dtft"]').getAttribute('cx')
      && document.querySelector('[data-o="h"]').textContent === '12h ahead';
  })()`), 'Static forecast labels the fixed readout separately from the full series');
  await send('Emulation.setScriptExecutionDisabled', { value: false });
  console.log('Mobile navigation, contact and forecast fallbacks without JavaScript passed.');

  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const width of [320, 360, 390]) {
    await visit('/projects/ego-ai-studio/', width);
    assert(await evaluate(`(() => {
      const mission = document.querySelector('.mission');
      const log = mission.querySelector('.mission-log');
      const lines = [...log.querySelectorAll('[data-step]:not([hidden]) span')];
      const right = log.getBoundingClientRect().right;
      return mission.querySelector('[data-replay]').hidden && mission.scrollWidth <= mission.clientWidth + 1
        && lines.length === 18 && lines.every((line) => {
          const text = document.createRange();
          text.selectNodeContents(line);
          return text.getBoundingClientRect().right <= right + 1;
        });
    })()`), `All nine mission steps fit at ${width}px`);
  }
  const contrast = await evaluate(`(() => {
    const log = document.querySelector('.mission-log');
    const channels = (color) => color.match(/[\\d.]+/g).map(Number);
    const luminance = ([r, g, b]) => [r, g, b].map((value) => value / 255)
      .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
    const background = channels(getComputedStyle(log).backgroundColor);
    return Math.min(...[...log.querySelectorAll('li span:first-child')].map((step) => {
      const color = channels(getComputedStyle(step).color);
      const alpha = color[3] ?? 1;
      const foreground = background.map((value, index) => color[index] * alpha + value * (1 - alpha));
      const levels = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
      return (levels[0] + 0.05) / (levels[1] + 0.05);
    }));
  })()`);
  assert(contrast >= 4.5, 'Mission step contrast: ' + contrast.toFixed(2) + ':1');
  await csp();
  await visit('/projects/pytorch-forecasting-tft/', 320);
  assert(await evaluate("!document.querySelector('.horizon-control').hidden && document.querySelector('[data-horizon-static]').hidden"));
  await evaluate("const slider=document.querySelector('#hz-range'); slider.value='22'; slider.focus()");
  await key('ArrowRight');
  assert(await evaluate("document.querySelector('[data-o=verdict]').textContent.startsWith('Persistence ') && document.querySelector('#hz-range').getAttribute('aria-valuetext') === '23 hours ahead' && document.querySelector('.ledger').textContent.includes('Persistence wins at 1–3 h and 22–24 h')"));
  await csp();
  const staticToolkit = `(() => {
    const kit = document.querySelector('[data-kit]');
    const bounds = kit.getBoundingClientRect();
    const items = [...kit.querySelectorAll('li')];
    return items.length === 15 && items.every((item) => {
      const rect = item.getBoundingClientRect();
      return rect.width > 0 && rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
    });
  })()`;
  for (const width of [320, 390, 1440]) {
    await visit('/', width);
    assert(await evaluate(staticToolkit), `All toolkit entries must fit at ${width}px`);
  }
  await send('Emulation.setEmulatedMedia', { features: [] });
  console.log(`Reduced-motion toolkit, mission transcript (${contrast.toFixed(2)}:1) and keyboard-operated forecast chart passed.`);

  // Home: three live demos linked in the hero, the proof for both role families next, then the demo cards, every project in one plain index, CV links that resolve to PDFs.
  await visit('/', 1440);
  assert(await evaluate(`(() => {
    const cards = [...document.querySelectorAll('#work .pcard')];
    const demos = cards.map((card) => card.querySelector('a[target="_blank"]')?.href);
    const next = document.querySelector('.intro').nextElementSibling;
    const live = JSON.stringify(['https://ictavo.mitoric.com/', 'https://futureme-ai-6rgq.onrender.com/', 'https://gsi-demo-55n.pages.dev/']);
    const hero = [...document.querySelectorAll('.intro a[target="_blank"]')].map((a) => a.href);
    return next.id === 'proof' && next.nextElementSibling.id === 'work' && cards.length === 3
      && JSON.stringify(demos) === live && JSON.stringify(hero) === live
      && document.querySelectorAll('#projects .all-card').length === 12 && !document.querySelector('[data-work-scroller], .plate-index');
  })()`), 'Demos in the hero, proof next, then the demo cards and the full project index');
  assert(await evaluate("['quote-desk', 'ai-security-evaluation'].every((id) => ['#projects', '#proof'].every((s) => document.querySelector(s + ' a[href=\"/projects/' + id + '/\"]')?.getBoundingClientRect().width > 0))"), 'Both proof projects are linked from the proof section and the project index');
  const cvs = await evaluate(`Promise.all(['.nav-links', '.intro-acts', '.contact-actions'].map(async (where) => {
    const links = [...document.querySelectorAll(where + ' a[href^="/cv/"]')];
    const types = await Promise.all(links.map((a) => fetch(a.href).then((r) => r.ok && r.headers.get('content-type'))));
    return links.length === 2 && types.every((t) => /pdf/.test(t || ''));
  }))`);
  assert(cvs.every(Boolean), 'English and German CV links in navigation, hero and contact: ' + JSON.stringify(cvs));
  assert.equal(await evaluate("performance.getEntriesByType('resource').some((r) => r.name.includes('/home-motion.'))"), false, 'No gallery script any more');
  await csp();
  // A 375 px phone sees the name, the role line, the message and the first actions without scrolling.
  for (const height of [667, 812]) {
    await visit('/', 375, height);
    const fold = await evaluate(`(() => {
      const bottom = (s) => document.querySelector(s).getBoundingClientRect().bottom;
      return { h1: bottom('#hero-title'), role: bottom('.intro-role'), cta: bottom('.intro-acts .btn'), pitch: bottom('.pitch'), height: innerHeight };
    })()`);
    assert(fold.h1 <= fold.height && fold.role <= fold.height && fold.pitch <= fold.height && fold.cta <= fold.height, 'Above the fold at 375 px: ' + JSON.stringify(fold));
  }
  await visit('/', 1440);
  assert(await evaluate("matchMedia('(pointer: fine)').matches"), 'Desktop browser profile must expose a fine pointer');
  await until(() => evaluate('Boolean(window.lenis)'), 'desktop smooth scrolling');
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 400, y: 380, deltaX: 0, deltaY: 480 });
  await until(() => evaluate("scrollY > 300 && !window.lenis.isScrolling"), 'desktop wheel settles');
  await evaluate("document.querySelector('[data-copy]').focus()");
  await key('Enter');
  await until(() => evaluate(`(() => {
    const state = document.querySelector('[data-copy-state]');
    return state.textContent.startsWith('Email copied') || (state.textContent.startsWith('Address selected')
      && getSelection().toString() === document.querySelector('[data-mail]').textContent);
  })()`), 'keyboard copy email or native text selection');
  await csp();
  assert.deepEqual(failures, [], 'Unexpected JavaScript errors');
  console.log('Flagship demos, project index, CV links, 375 px fold, copy email, CSP and browser console checks passed.');

  // The interactive chart on the home page must receive its own clicks (a card-wide link once covered it).
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await visit('/', width, height);
    assert(await evaluate(`['#hz-range', '#lab .horizon > svg'].every((selector) => {
      const element = document.querySelector(selector);
      element.scrollIntoView({ block: 'center', behavior: 'instant' });
      const box = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(box.left + box.width * 0.8, box.top + box.height / 2));
    })`), `Home forecast chart and slider are clickable at ${width}px`);
  }

  // Navigation links land the section just under the header, with and without smooth scrolling.
  await visit('/', 1440);
  await until(() => evaluate('Boolean(window.lenis)'), 'desktop smooth scrolling');
  // A same-document link: the header's "/#…" links would reload the page because this run adds a query string.
  await evaluate("document.querySelector('.scroll-cue').click()");
  await wait(400);
  await until(() => evaluate('scrollY > 300 && !window.lenis.isScrolling'), 'anchor scroll settles', 150);
  const landing = await evaluate("[document.querySelector('#proof').getBoundingClientRect().top, parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)]");
  assert(Math.abs(landing[0] - landing[1]) <= 2, 'Anchor lands under the header: ' + landing.join(' vs '));

  // The optical bench stops animating where it is not exposed (here: the toolkit section) and resumes on scroll.
  if (await evaluate("document.documentElement.classList.contains('no-bench')")) {
    console.log('Bench pause: skipped, this browser has no hardware WebGL (no-bench fallback shown).');
  } else {
    await evaluate("window.__frames = 0; const raf = requestAnimationFrame; window.requestAnimationFrame = (f) => raf((t) => { window.__frames++; f(t); }); window.scrollTo({ top: document.querySelector('#toolkit').getBoundingClientRect().top + scrollY, behavior: 'instant' })");
    await wait(800);
    const idle = await evaluate('(async () => { const a = __frames; await new Promise((r) => setTimeout(r, 1000)); return __frames - a; })()');
    assert(idle <= 2, 'Bench keeps animating while hidden: ' + idle + ' frames in 1 s');
  }
  await csp();
  console.log('Home chart hit area, anchor landing and bench pause passed.');

  // Gatehouse: five numbered steps, each with a loaded picture and a description; phones get the narrow capture.
  for (const [route, width, variant] of [['/projects/quote-desk/', 1440, false], ['/projects/quote-desk/', 390, true], ['/de/', 1440, false], ['/de/', 390, true]]) {
    await visit(route, width);
    const steps = await evaluate(`(async () => Promise.all([...document.querySelectorAll('.steps li')].map(async (li) => {
      const img = li.querySelector('img');
      img.loading = 'eager';
      await img.decode();
      const box = img.getBoundingClientRect();
      return { title: li.querySelector('h3').textContent, alt: img.alt.length, ratio: Math.abs(box.width / box.height - img.naturalWidth / img.naturalHeight), narrow: img.currentSrc.includes('-phone') };
    })))()`);
    assert(steps.length === 5 && steps.every((s, i) => s.title.startsWith(String(i + 1)) && s.alt > 40 && s.ratio < 0.02 && s.narrow === (variant && i < 4)), `Gatehouse steps on ${route} at ${width}px: ${JSON.stringify(steps)}`);
  }
  // EGO AI Studio: the start page is shown, in its narrow capture on phones. German page: German language and a way to write.
  await visit('/projects/ego-ai-studio/', 390);
  assert(await evaluate("(async () => { const img = document.querySelector('.case-band .shot img'); await img.decode(); return img.currentSrc.includes('-phone') && img.naturalWidth > 0; })()"), 'AI Studio desk picture on phones');
  await visit('/de/', 1280);
  assert(await evaluate("document.documentElement.lang === 'de' && !!document.querySelector('.de-acts a[href^=\"mailto:\"]') && !!document.querySelector('.de-acts a[href$=\"_DE.pdf\"]') && !!document.querySelector('.nav-links a[href=\"/de/\"]')"), 'German page: language, email and CV link');
  // The home page stays short on phones (25 screens before 2026-12-23).
  await visit('/', 390, 844);
  const screens = await evaluate('document.documentElement.scrollHeight / innerHeight');
  assert(screens <= 18, 'Home page on a phone: ' + screens.toFixed(1) + ' screens');
  console.log('Gatehouse steps, AI Studio desk, German page and home length (' + screens.toFixed(1) + ' phone screens) passed.');

  // Case pages: readable chart labels on phones, spaced lists, phone screenshots at phone size, a readable sidebar.
  await visit('/projects/pytorch-forecasting-tft/', 375, 812);
  const label = await evaluate(`(() => {
    const svg = document.querySelector('.horizon > svg');
    return parseFloat(getComputedStyle(svg.querySelector('.axis text')).fontSize) * svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
  })()`);
  assert(label >= 8, 'Chart axis labels render at ' + label.toFixed(1) + 'px on a phone');
  await visit('/projects/genomics-study-intelligence/', 1280, 650, false);
  assert(await evaluate("[...document.querySelectorAll('.prose img')].every((image) => image.getBoundingClientRect().height > 100)"),
    'Case study images reserve their space before they load');
  await evaluate("document.querySelectorAll('.prose img').forEach((image) => { image.loading = 'eager'; })");
  await until(() => evaluate("[...document.querySelectorAll('.prose img')].every((image) => image.complete && image.naturalWidth > 0)"), 'case study images');
  const prose = await evaluate(`(() => {
    const prose = document.querySelector('.prose');
    const images = [...prose.querySelectorAll('img')];
    const lists = [...prose.querySelectorAll(':scope > ul + p, :scope > ol + p')];
    return { gap: Math.min(...lists.map((p) => p.getBoundingClientRect().top - p.previousElementSibling.getBoundingClientRect().bottom)),
      indent: parseFloat(getComputedStyle(prose.querySelector('ol')).paddingLeft),
      portrait: Math.max(...images.filter((i) => i.naturalHeight > i.naturalWidth).map((i) => i.getBoundingClientRect().height)) };
  })()`);
  assert(prose.gap >= 8 && prose.indent >= 12 && prose.portrait <= 720, 'Prose lists and phone screenshot: ' + JSON.stringify(prose));
  await evaluate("window.scrollTo({ top: document.querySelector('.case-layout').offsetTop + 1400, behavior: 'instant' })");
  await wait(300);
  const aside = await evaluate("[document.querySelector('.case-aside').getBoundingClientRect().bottom, innerHeight]");
  assert(aside[0] <= aside[1] + 1, 'The sidebar can be read to its end while the article scrolls: ' + aside.join(' vs '));
  await csp();
  assert.deepEqual(failures, [], 'Unexpected JavaScript errors');
  console.log('Case page chart labels, prose lists, screenshot size and sidebar checks passed.');
} finally {
  // Closing through the debugging connection also ends a browser that outlived its launcher.
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ id: 1e9, method: 'Browser.close' }));
    await wait(500);
  }
  socket?.close();
  browser.kill();
  await wait(250);
  const tempRoot = path.resolve(os.tmpdir());
  if (path.dirname(path.resolve(profile)) === tempRoot) {
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch { /* Chromium can still be releasing files. */ }
  }
}
