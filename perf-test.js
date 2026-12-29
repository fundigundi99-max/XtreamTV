/* XtreamTV hız ve kumanda testi
 * GitHub Actions'ta her app.js / ui.html / style.css yüklemesinde çalışır (.github/workflows/perf.yml).
 * Uygulamayı TV kadar yavaşlatılmış bir tarayıcıda, sahte bir sağlayıcıyla açar; kumanda tuşlarını basar ve
 * hem doğru yere gidilip gidilmediğini hem de her tuşun ne kadar sürdüğünü ölçer. Bir sınır aşılırsa test kırmızı olur.
 * Gerçek hesap bilgisi kullanılmaz; ağ istekleri test içinde taklit edilir. */
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const DIR = __dirname;
const SLOW = 4;             // İşlemciyi bu kadar yavaşlat (TV'ye yakın)
const KEY_AVG_MS = 40;      // Bir tuşun ortalama işlenme süresi en fazla (yavaşlatılmış işlemcide)
const KEY_MAX_MS = 150;     // Tek bir tuş en fazla

const failures = [];
function check(ok, msg) { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) failures.push(msg); }

function page() {
  const ui = fs.readFileSync(path.join(DIR, 'ui.html'), 'utf8');
  const css = fs.readFileSync(path.join(DIR, 'style.css'), 'utf8').replace(/@font-face[^}]*}/g, '');
  const js = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  return '<!doctype html><html><head><meta charset="utf-8"><style>' + css + '</style></head><body><div id="app">' + ui +
    '</div><script>' + js.replace(/<\/script/g, '<\\/script') + '</script></body></html>';
}

function fakeData() {
  const live = [], vod = [], series = [], cats = [];
  for (let i = 0; i < 1500; i++) live.push({ stream_id: 1000 + i, num: i + 1, name: 'TR: Kanal ' + (i + 1), category_id: String(1 + (i % 40)) });
  for (let i = 0; i < 4000; i++) vod.push({ stream_id: 5000 + i, name: 'Film ' + (i + 1) + ' (2020)', category_id: String(1 + (i % 40)), rating: '7.1', container_extension: 'mp4' });
  for (let i = 0; i < 800; i++) series.push({ series_id: 9000 + i, name: 'Dizi ' + (i + 1), category_id: String(1 + (i % 40)) });
  for (let i = 0; i < 300; i++) cats.push({ category_id: String(i + 1), category_name: 'Kategori ' + (i + 1) });
  const top = (p) => Array.from({ length: 10 }, (_, i) => ({ t: p + ' ' + (i + 1), y: 2025, r: 7.5, n: i + 1 }));
  const trends = { updated: 'test', movie: [{ id: 'nf-tr', title: 'Netflix Türkiye Top 10', items: top('Film') }, { id: 'nf-de', title: 'Netflix Almanya Top 10', items: top('Film') },
    { id: 'pop', title: 'Popüler', items: Array.from({ length: 20 }, (_, i) => ({ t: 'Film ' + (i + 30), y: 2020, r: 7 })) }], tv: [] };
  return { live, vod, series, cats, trends };
}

(async () => {
  const data = fakeData();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  let streams = [];
  const html = page(), CORS = { 'access-control-allow-origin': '*' };
  await ctx.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.hostname === 'app.test') return r.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
    if (u.hostname === 'srv.test') {
      if (!/player_api/.test(u.pathname)) { streams.push(u.pathname); return r.fulfill({ status: 404, headers: CORS, body: '' }); }
      const a = u.searchParams.get('action');
      const d = !a ? { user_info: { auth: 1, status: 'Active', max_connections: '1' }, server_info: {} }
        : /categories$/.test(a) ? data.cats
        : a === 'get_live_streams' ? data.live : a === 'get_vod_streams' ? data.vod : a === 'get_series' ? data.series : [];
      return r.fulfill({ contentType: 'application/json', headers: CORS, body: JSON.stringify(d) });
    }
    if (/trends\.json/.test(u.pathname)) return r.fulfill({ contentType: 'application/json', headers: CORS, body: JSON.stringify(data.trends) });
    if (u.protocol === 'data:' || u.protocol === 'about:') return r.continue();
    return r.fulfill({ status: 404, headers: CORS, body: '' });
  });
  await p.goto('http://app.test/', { waitUntil: 'load' });
  await p.fill('#in-server', 'http://srv.test');
  await p.fill('#in-user', 'test');
  await p.fill('#in-pass', 'test');
  await p.click('#btn-login');
  await p.waitForSelector('#main:not(.hidden)', { timeout: 8000 });

  const cdp = await ctx.newCDPSession(p);
  const focused = () => p.evaluate(() => { const a = document.activeElement; return { i: a.getAttribute('data-i'), parent: a.parentNode.id || a.parentNode.className, text: (a.textContent || '').trim().slice(0, 30) }; });
  const key = (code, repeat) => p.evaluate(([c, r]) => document.dispatchEvent(new KeyboardEvent('keydown', { keyCode: c, repeat: !!r, bubbles: true, cancelable: true })), [code, repeat]);
  // Yavaşlatılmış işlemcide n tuşun süresini ölç (her tuştan sonra ekran düzeni hesaplanır)
  async function timeKeys(name, codes) {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: SLOW });
    const t = await p.evaluate((codes) => {
      const out = [];
      for (const c of codes) {
        const t0 = performance.now();
        document.dispatchEvent(new KeyboardEvent('keydown', { keyCode: c, bubbles: true, cancelable: true }));
        void document.body.offsetHeight;
        out.push(performance.now() - t0);
      }
      return out;
    }, codes);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const avg = t.reduce((a, b) => a + b, 0) / t.length, max = Math.max.apply(null, t);
    check(avg <= KEY_AVG_MS && max <= KEY_MAX_MS, `${name}: ortalama ${avg.toFixed(0)} ms, en yavaş ${max.toFixed(0)} ms (sınır ${KEY_AVG_MS} / ${KEY_MAX_MS})`);
  }
  const L = 37, U = 38, R = 39, D = 40, CHU = 427, BACK = 461;
  // Her bölüm ayrı: biri bozulsa da diğerleri ölçülür
  async function step(name, fn) {
    console.log(name);
    try { await fn(); } catch (e) { check(false, name + ': ' + String(e.message || e).split('\n')[0]); }
  }
  let f;

  await step('Filmler: Öne çıkanlar', async () => {
  await p.click('.rail-item[data-section="vod"]');
  await p.waitForSelector('#items .hrow .item', { timeout: 8000 });
  await p.focus('#items .hrow .item');
  for (let i = 0; i < 3; i++) await key(R);
  f = await focused();
  check(f.i === '3' && /hrow/.test(f.parent), 'sağ tuşu aynı sırada ilerler');
  await key(D); f = await focused();
  check(/hrow/.test(f.parent) && +f.i >= 10 && +f.i < 20, 'aşağı tuşu sonraki sıraya geçer');
  await timeKeys('Öne çıkanlar gezinme', Array(40).fill(0).map((_, i) => (i % 4 < 2 ? R : L)));
  });

  await step('Filmler: büyük liste', async () => {
  if (await p.$('#detail:not(.hidden)')) await key(BACK);
  await p.click('.rail-item[data-section="vod"]');
  await p.waitForSelector('#cat-list .cat[data-cat="*"]', { timeout: 8000 });
  await p.click('#cat-list .cat[data-cat="*"]');
  await p.waitForSelector('#items.grid > .item', { timeout: 8000 });
  await p.focus('#items .item');
  for (let i = 0; i < 300; i++) await key(D);
  f = await focused();
  check(f.parent === 'items' && +f.i > 500, 'uzun listede aşağı inilir (öğe ' + f.i + ')');
  await timeKeys('Film listesinde gezinme (' + (await p.$$eval('#items .item', (x) => x.length)) + ' afiş yüklü)', Array(40).fill(0).map((_, i) => (i % 2 ? U : D)));
  for (let i = 0; i < 12; i++) await key(L);
  f = await focused();
  check(f.parent === 'rail' || f.parent === 'cat-list', 'sol tuşu listeden menüye çıkar');
  });

  await step('Kategori listesi', async () => {
  await p.focus('#cat-list .cat');
  for (let i = 0; i < 150; i++) await key(D);
  await timeKeys('Kategori listesinde gezinme', Array(40).fill(0).map((_, i) => (i % 2 ? U : D)));
  });

  await step('Canlı TV ve kanal değiştirme', async () => {
  await p.click('.rail-item[data-section="live"]');
  await p.click('#cat-list .cat[data-cat="*"]');
  await p.waitForSelector('#items.rows > .item', { timeout: 8000 });
  await p.click('#items .item');
  await p.waitForSelector('#player:not(.hidden)');
  await p.waitForTimeout(300);
  streams = [];
  for (let i = 0; i < 3; i++) { await key(CHU); await p.waitForTimeout(120); }
  check(await p.evaluate(() => { const z = document.getElementById('zapbox'); return !!z && !z.classList.contains('hidden'); }), 'kanal kutusu hemen görünür');
  await p.waitForTimeout(900);
  const title = await p.$eval('#osd-title', (e) => e.textContent);
  check(/^4\s/.test(title), 'CH+ 3 kez: tam 3 kanal ilerler (' + title.trim() + ')');
  check(streams.length <= 2, 'arka arkaya basınca sağlayıcıya en fazla 2 bağlantı gider (' + streams.length + ')');
  // Zamanlayıcı hiç çalışmasa bile (bazı TV'ler bekletiyor) ilk basış kanalı hemen açmalı
  streams = [];
  await p.waitForTimeout(900);
  await p.evaluate(() => { window.__st = window.setTimeout; window.setTimeout = function () { return 0; }; });
  const ch0 = parseInt(await p.$eval('#osd-title', (e) => e.textContent), 10);
  await key(33); await p.waitForTimeout(150);
  check(streams.length === 1 && parseInt(await p.$eval('#osd-title', (e) => e.textContent), 10) === ch0 + 1, 'zamanlayıcı çalışmasa da ilk kanal basışı (PageUp) kanalı hemen açar');
  await key(33); await key(33);
  await p.evaluate(() => document.dispatchEvent(new KeyboardEvent('keyup', { keyCode: 33, bubbles: true })));
  await p.waitForTimeout(150);
  check(streams.length === 2 && parseInt(await p.$eval('#osd-title', (e) => e.textContent), 10) === ch0 + 3, 'hızlı basışlar tuş bırakılınca açılır, başka tuş beklemez');
  await p.evaluate(() => { window.setTimeout = window.__st; });
  const afterKeyup = await p.$eval('#osd-title', (e) => e.textContent);
  await key(448); await p.waitForTimeout(600);
  check((await p.$eval('#osd-title', (e) => e.textContent)) === afterKeyup, 'ses kısma bekleyen bir geçişi tetiklemez');
  await p.waitForTimeout(900);
  streams = [];
  const base = parseInt(await p.$eval('#osd-title', (e) => e.textContent), 10);
  for (let i = 0; i < 20; i++) { await key(CHU, true); await p.waitForTimeout(50); }
  await p.waitForTimeout(900);
  const t2 = await p.$eval('#osd-title', (e) => e.textContent);
  const jumped = parseInt(t2, 10) - base;
  check(jumped >= 2 && jumped <= 6, 'CH+ 1 sn basılı: kontrollü ilerler (' + jumped + ' kanal)');
  await timeKeys('Kanal izlerken CH+', Array(20).fill(CHU));
  await p.waitForTimeout(900);
  // Ses tuşları ve ok tuşları kanal değiştirmemeli
  const before = await p.$eval('#osd-title', (e) => e.textContent);
  for (const c of [447, 448, 449, 175, 174]) { await key(c); await p.waitForTimeout(50); }
  await p.waitForTimeout(800);
  check((await p.$eval('#osd-title', (e) => e.textContent)) === before, 'ses tuşları kanal değiştirmez');
  await key(U); await key(D); await p.waitForTimeout(800);
  check((await p.$eval('#osd-title', (e) => e.textContent)) === before, 'yukarı / aşağı ok tuşları kanal değiştirmez');
  await key(BACK); await p.waitForTimeout(200);
  if (await p.$('#guide:not(.hidden)')) await p.click('#g-tabs .gtab[data-sec="full"]').catch(() => {});
  });

  await step('İzlerken açılan liste', async () => {
  await key(BACK);
  await p.waitForSelector('#guide:not(.hidden)');
  f = await focused();
  check(f.parent === 'g-items', 'Geri: kanal listesi açılır');
  for (let i = 0; i < 200; i++) await key(D);
  await timeKeys('İzlerken kanal listesinde gezinme', Array(40).fill(0).map((_, i) => (i % 2 ? U : D)));
  await key(L); f = await focused();
  check(f.parent === 'g-cats', 'sol tuşu kategorilere geçer');
  await p.click('#g-tabs .gtab[data-sec="full"]');
  check(await p.$eval('#guide', (e) => e.classList.contains('hidden')), 'Tam ekran düğmesi küçük ekrandan çıkar');
  });

  check(errors.length === 0, 'sayfada JavaScript hatası yok' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
  await browser.close();
  if (failures.length) {
    console.log('\n' + failures.length + ' kontrol başarısız. Bu sürüm TV’de yavaş ya da hatalı olabilir.');
    process.exit(1);
  }
  console.log('\nTüm kontroller geçti.');
})().catch((e) => { console.error(e); process.exit(1); });
