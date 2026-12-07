// Builds a password-protected copy of the site for GitHub Pages.
//
// The whole site (HTML, CSS, scripts, illustrations) is bundled into one page
// and encrypted with AES-256-GCM, using a key derived from the password with
// PBKDF2-SHA-256 (600,000 rounds). The published page holds only the
// encrypted bundle and a password form; nothing readable is served until the
// right password is entered in the browser.
//
// Usage:  SITE_PASSWORD='your password' node scripts/protect.mjs
// Output: dist-pages/index.html and dist-pages/.nojekyll
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {webcrypto as crypto} from 'node:crypto';

const password = process.env.SITE_PASSWORD || '';
if (password.length < 10) {
    console.error('Set SITE_PASSWORD to a password of at least 10 characters.');
    process.exit(1);
}
const web = new URL('../web/', import.meta.url);
const read = f => readFile(new URL(f, web), 'utf8');
const script = code => code.replace(/<\/script/gi, '<\\/script');

let html = await read('index.html');
// Replacement text is passed as a function so `$` sequences in the code are kept literally.
const css = await read('style.css');
html = html.replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`);
const art = {};
for (const name of ['hero', 'desk', 'rolodex', 'sign']) {
    art[name] = 'data:image/svg+xml;base64,' + Buffer.from(await read(`art/${name}.svg`)).toString('base64');
}
html = html.replace('<script src="guides.js">', () => `<script>window.ART=${JSON.stringify(art)};</script><script src="guides.js">`);
for (const [, src] of [...html.matchAll(/<script src="([\w.-]+\.js)"><\/script>/g)]) {
    const code = script(await read(src));
    html = html.replace(`<script src="${src}"></script>`, () => `<script>${code}</script>`);
}
// app.js and tour.js are started by lock.js after the device passcode check.
const appCode = script(await read('app.js')), tourCode = script(await read('tour.js'));
// Placed at the start of <body> so they exist before lock.js looks for them.
html = html.replace('<body>', () => `<body><script type="text/plain" id="bundle-app">${appCode}</script><script type="text/plain" id="bundle-tour">${tourCode}</script>`);

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256'}, base, {name: 'AES-GCM', length: 256}, false, ['encrypt']);
const data = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, key, new TextEncoder().encode(html)));
const b64 = a => Buffer.from(a).toString('base64');

const gate = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Fieldwork</title>
<style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f5f7;color:#1d1d1f;font:17px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI','Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif;padding:24px;word-break:keep-all}
.card{width:min(100%,420px);background:#fff;border-radius:22px;padding:32px;box-shadow:0 10px 40px rgba(0,0,0,.08)}h1{font-size:28px;letter-spacing:-.02em;margin:0 0 6px}p{margin:0 0 20px;color:#6e6e73}
label{display:block;font-weight:600;font-size:15px;margin-bottom:6px}input[type=password]{width:100%;font:inherit;font-size:18px;padding:12px 14px;border:1px solid #d2d2d7;border-radius:12px}
input:focus-visible,button:focus-visible{outline:3px solid rgba(0,113,227,.45);outline-offset:2px}.row{display:flex;gap:10px;align-items:center;margin:14px 0 20px;font-size:15px;color:#424245}.row input{width:20px;height:20px;accent-color:#0071e3}
button{width:100%;min-height:48px;border:0;border-radius:980px;background:#0071e3;color:#fff;font:inherit;font-weight:500;cursor:pointer}button:hover{background:#0077ed}#msg{min-height:1.5em;margin:14px 0 0;color:#b00020;font-size:15px}
</style></head><body><main class="card"><h1>Fieldwork</h1><p>비밀번호를 입력하세요. · Enter the password to open the course.</p>
<form id="f"><label for="pw">비밀번호 · Password</label><input id="pw" type="password" autocomplete="current-password" required autofocus>
<label class="row"><input id="keep" type="checkbox" checked> 이 기기에서 기억하기 · Remember on this device</label><button>열기 · Open</button><p id="msg" role="status"></p></form></main>
<script>
(() => {
  const B = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const salt = B("${b64(salt)}"), iv = B("${b64(iv)}"), data = B("${b64(data)}");
  const KEY = 'fieldwork-site-key', VER = "${b64(salt)}";
  async function open(raw) {
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    const html = new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv}, key, data));
    // Replace this page only after it has finished loading; otherwise the
    // browser adds the site below the password form instead of replacing it.
    if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, {once: true}));
    document.open(); document.write(html); document.close();
  }
  async function derive(pw) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256'}, base, {name: 'AES-GCM', length: 256}, true, ['decrypt']);
    return new Uint8Array(await crypto.subtle.exportKey('raw', k));
  }
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.v === VER) { open(B(saved.k)).catch(() => localStorage.removeItem(KEY)); }
  } catch {}
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault();
    const msg = document.getElementById('msg');
    msg.style.color = '#6e6e73'; msg.textContent = '여는 중… · Opening…';
    try {
      const raw = await derive(document.getElementById('pw').value);
      await crypto.subtle.decrypt({name: 'AES-GCM', iv}, await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']), data);
      if (document.getElementById('keep').checked) { try { localStorage.setItem(KEY, JSON.stringify({v: VER, k: btoa(String.fromCharCode(...raw))})); } catch {} }
      await open(raw);
    } catch {
      msg.style.color = '#b00020'; msg.textContent = '비밀번호가 맞지 않습니다. · That password didn’t work.';
    }
  };
})();
</script></body></html>`;

const out = new URL('../dist-pages/', import.meta.url);
await mkdir(out, {recursive: true});
await writeFile(new URL('index.html', out), gate);
await writeFile(new URL('.nojekyll', out), '');
console.log(`Wrote dist-pages/index.html (${Math.round(gate.length / 1024)} KB, encrypted).`);
