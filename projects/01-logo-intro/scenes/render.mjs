// Render index.html to PNG frames with headless Edge or Chrome, frame by frame.
//
//   node render.mjs --scene intro --duration 3.5 --out ../renders/intro
//   node render.mjs --scene end   --duration 6   --out ../renders/end
//   node render.mjs --scene end   --still 5 --out ../renders/check.png   (one frame)
//
// Then encode with ffmpeg (see the project README).
// Needs Node 22+ (built-in WebSocket). No npm packages.

import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : def; };
const scene = arg('scene', 'intro');
const fps = Number(arg('fps', 30));
const duration = Number(arg('duration', 3.5));
const still = arg('still');
const out = path.resolve(arg('out', `../renders/${scene}`));
const W = 1080, H = 1920, PORT = 9339;

const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const browserPath = process.env.BROWSER || browsers.find(p => fs.existsSync(p));
if (!browserPath) throw new Error('No Edge or Chrome found; set BROWSER to its path.');

// Static file server (CSS masks need http://, not file://).
const types = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript' };
const server = http.createServer((req, res) => {
  const p = path.join(here, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(here) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const pageUrl = `http://127.0.0.1:${server.address().port}/index.html?scene=${scene}`;

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'hbz-render-'));
const browser = spawn(browserPath, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--force-device-scale-factor=1', '--no-first-run', '--no-default-browser-check',
  `--window-size=${W},${H}`, 'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); }
  catch { await sleep(200); }
}
if (!target) throw new Error('Browser did not start.');

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let nextId = 0; const pending = new Map(); const waiters = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
  else for (const w of [...waiters]) if (w.method === m.method) { waiters.splice(waiters.indexOf(w), 1); w.res(m.params); }
};
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++nextId; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const once = method => new Promise(res => waiters.push({ method, res }));
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'evaluate failed');
  return r.result.value;
};

try {
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  const loaded = once('Page.loadEventFired');
  await send('Page.navigate', { url: pageUrl });
  await loaded;
  const fontsOk = await evaluate('window.ready()');
  if (!fontsOk) console.warn('Warning: web fonts did not load; text will use fallback fonts.');

  const shoot = async (t, file) => {
    await evaluate(`window.seek(${t})`);
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
  };

  if (still !== undefined) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await shoot(Number(still), out);
    console.log(`Saved ${out}`);
  } else {
    fs.mkdirSync(out, { recursive: true });
    const frames = Math.round(duration * fps);
    for (let i = 0; i < frames; i++) {
      await shoot(i / fps, path.join(out, `f_${String(i).padStart(4, '0')}.png`));
      if (i % 30 === 0) console.log(`frame ${i}/${frames}`);
    }
    console.log(`Saved ${frames} frames to ${out}`);
  }
} finally {
  ws.close(); browser.kill(); server.close();
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
