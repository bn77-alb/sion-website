// Consent + Google Analytics tests. Needs a build with a test Measurement ID:
//   PUBLIC_GA4_ID=G-TEST1234 npx astro build --outDir dist-ga && node --test tests/e2e/consent.test.mjs
// Requests to Google are intercepted (nothing leaves the machine); gtag.js is replaced by an empty script,
// so window.dataLayer shows exactly what would be sent.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, access } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const DIST = new URL('../../dist-ga/', import.meta.url).pathname;
const ID = 'G-TEST1234';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
let server, base, browser, skip = false;

before(async () => {
  try { await access(join(DIST, 'index.html')); } catch { skip = true; return; }
  server = createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    try { const body = await readFile(join(DIST, p)); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(body); }
    catch { res.writeHead(404); res.end('not found'); }
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

async function page(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
  const p = await ctx.newPage();
  const google = [];
  const posts = [];
  const errors = [];
  p.on('pageerror', (e) => errors.push(String(e)));
  await p.route(/google|doubleclick/, (r) => { google.push(r.request().url()); r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); });
  await p.route('**/webhook/**', (r) => { posts.push(r.request().postData()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}', headers: { 'access-control-allow-origin': '*' } }); });
  return { ctx, p, google, posts, errors };
}
const dl = (p) => p.evaluate(() => (window.dataLayer || []).map((a) => Array.from(a)));
const events = async (p, name) => (await dl(p)).filter((a) => a[0] === 'event' && a[1] === name);
const gaCookies = async (ctx) => (await ctx.cookies()).filter((c) => c.name.startsWith('_ga'));

async function fillEmployer(p) {
  const f = p.locator('form[data-form-type=employer]');
  await f.locator('[name=company]').fill('TEST GmbH');
  await f.locator('[name=name]').fill('Test Person');
  await f.locator('[name=email]').fill('test@example.com');
  await f.locator('[name=position]').selectOption({ index: 1 });
  await f.locator('[name=consent]').check();
  return f;
}

test('no choice: banner shown, accept and reject equally prominent, nothing sent to Google, forms work', async (t) => {
  if (skip) return t.skip('dist-ga missing');
  const { ctx, p, google, posts, errors } = await page();
  await p.goto(`${base}/kontakt/?utm_source=test`);
  const banner = p.locator('#cookie-banner');
  await banner.waitFor({ state: 'visible' });
  const rej = banner.locator('[data-consent=necessary]'), acc = banner.locator('[data-consent=all]');
  assert.equal(await rej.getAttribute('class'), await acc.getAttribute('class'), 'same style');
  const [rb, ab] = [await rej.boundingBox(), await acc.boundingBox()];
  assert.ok(Math.abs(rb.width - ab.width) < 2 && Math.abs(rb.height - ab.height) < 2, 'same size');
  assert.equal(await p.evaluate(() => sessionStorage.getItem('sion-attr')), null);
  const f = await fillEmployer(p);
  await f.locator('button[type=submit]').click();
  await p.waitForTimeout(500);
  assert.equal(posts.length, 1, 'form works without a choice');
  assert.deepEqual(google, []);
  assert.deepEqual(await gaCookies(ctx), []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('reject: no Google requests, no cookies, no attribution; choice remembered; forms work', async (t) => {
  if (skip) return t.skip('dist-ga missing');
  const { ctx, p, google, posts } = await page();
  await p.goto(`${base}/lkw-fahrer-aus-der-eu/`);
  await p.locator('#cookie-banner [data-consent=necessary]').click();
  await p.goto(`${base}/lkw-fahrer-aus-der-eu/`);
  assert.equal(await p.locator('#cookie-banner').isVisible(), false, 'not shown again');
  const f = p.locator('[data-driver-form]');
  await f.locator('.yes-no label').nth(0).click();
  await f.locator('[data-live-q] .yes-no label').nth(0).click();
  await f.locator('[name=name]').fill('Test Fahrer');
  await f.locator('[name=phone]').fill('+48 600 000 000');
  await f.locator('[name=residenceCode]').selectOption('PL');
  await f.locator('[name=consent]').check();
  await f.locator('button[type=submit]').click();
  await p.waitForTimeout(500);
  assert.equal(posts.length, 1, 'driver form works after rejection');
  assert.deepEqual(google, []);
  assert.deepEqual(await gaCookies(ctx), []);
  assert.equal(await p.evaluate(() => sessionStorage.getItem('sion-attr')), null);
  await ctx.close();
});

test('accept: GA loads once, clean page_view, events once with allow-listed fields only, no personal data', async (t) => {
  if (skip) return t.skip('dist-ga missing');
  const { ctx, p, google, posts } = await page();
  await p.goto(`${base}/kontakt/?utm_source=newsletter&email=leak%40example.com#x`);
  await p.locator('#cookie-banner [data-consent=all]').click();
  await p.waitForTimeout(300);
  assert.equal(google.filter((u) => u.includes(`gtag/js?id=${ID}`)).length, 1, 'gtag.js requested once');
  const pv = await events(p, 'page_view');
  assert.equal(pv.length, 1, 'one page_view for the page open at consent');
  assert.equal(pv[0][2].page_location, `${base}/kontakt/?utm_source=newsletter`, 'query stripped except UTM');
  const set = (await dl(p)).find((a) => a[0] === 'set' && typeof a[1] === 'object');
  assert.equal(set[1].page_location, `${base}/kontakt/?utm_source=newsletter`, 'all hits use the cleaned address');
  const cfg = (await dl(p)).find((a) => a[0] === 'config');
  assert.equal(cfg[2].allow_google_signals, false);
  assert.equal(cfg[2].allow_ad_personalization_signals, false);
  const consent = (await dl(p)).find((a) => a[0] === 'consent' && a[1] === 'default');
  assert.equal(consent[2].ad_storage, 'denied');
  assert.equal(consent[2].ad_user_data, 'denied');
  assert.equal(consent[2].ad_personalization, 'denied');
  const attr = JSON.parse(await p.evaluate(() => sessionStorage.getItem('sion-attr')));
  assert.equal(attr.landingPage, '/kontakt/');
  assert.equal(attr.note, 'erfasst ab Einwilligung');
  const f = await fillEmployer(p);
  await f.locator('[name=message]').fill('Bitte Rückruf, Test Person, test@example.com');
  assert.equal((await events(p, 'form_start')).length, 1, 'form_start once per attempt');
  await f.locator('button[type=submit]').click();
  await p.waitForTimeout(500);
  assert.equal(posts.length, 1);
  const leads = await events(p, 'generate_lead');
  assert.equal(leads.length, 1, 'generate_lead once');
  const allowed = new Set(['form_type', 'page_category', 'audience', 'channel', 'language', 'service']);
  for (const k of Object.keys(leads[0][2])) assert.ok(allowed.has(k), `unexpected field ${k}`);
  assert.equal(leads[0][2].form_type, 'employer');
  const mail = p.locator('a[href^="mailto:"]:visible').first();
  await mail.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault(), { once: true }));
  await mail.click();
  const cc = await events(p, 'contact_click');
  assert.equal(cc.length, 1);
  assert.equal(cc[0][2].channel, 'email');
  const all = JSON.stringify(await dl(p));
  for (const pii of ['test@example.com', 'Test Person', 'TEST GmbH', 'leak', 'Rückruf', 'info@sionconsulting.de']) assert.ok(!all.includes(pii), `no ${pii} in analytics`);
  // Returning visit: banner not shown, page_view sent once on load
  await p.goto(`${base}/lkw-fahrer/`);
  assert.equal(await p.locator('#cookie-banner').isVisible(), false);
  assert.equal((await events(p, 'page_view')).length, 1);
  await ctx.close();
});

test('applicant: application_submit once after accepted submission', async (t) => {
  if (skip) return t.skip('dist-ga missing');
  const { ctx, p, posts } = await page({ ...devices['iPhone 13'] });
  await ctx.addInitScript("localStorage.setItem('sion-consent-v1', JSON.stringify({necessary:true,stats:true}))");
  await p.goto(`${base}/lkw-fahrer-aus-der-eu/`);
  const f = p.locator('[data-driver-form]');
  await f.locator('.yes-no label').nth(0).click();
  await f.locator('[data-live-q] .yes-no label').nth(0).click();
  await f.locator('[name=name]').fill('Test Fahrer');
  await f.locator('[name=email]').fill('fahrer@example.com');
  await f.locator('[name=residenceCode]').selectOption('PL');
  await f.locator('[name=consent]').check();
  await f.locator('button[type=submit]').click();
  await p.waitForTimeout(500);
  assert.equal(posts.length, 1);
  const subs = await events(p, 'application_submit');
  assert.equal(subs.length, 1);
  assert.equal(subs[0][2].form_type, 'applicant');
  assert.equal((await events(p, 'generate_lead')).length, 0, 'applications are not counted as employer leads');
  assert.ok(!JSON.stringify(await dl(p)).includes('fahrer@example.com'));
  await ctx.close();
});

test('failed submission: no lead event', async (t) => {
  if (skip) return t.skip('dist-ga missing');
  const { ctx, p } = await page();
  await ctx.addInitScript("localStorage.setItem('sion-consent-v1', JSON.stringify({necessary:true,stats:true}))");
  await p.route('**/webhook/**', (r) => r.fulfill({ status: 500, body: 'err', headers: { 'access-control-allow-origin': '*' } }));
  await p.goto(`${base}/kontakt/`);
  const f = await fillEmployer(p);
  await f.locator('button[type=submit]').click();
  await p.waitForTimeout(500);
  assert.equal((await events(p, 'generate_lead')).length, 0);
  await ctx.close();
});

test('withdrawal: GA disabled, GA cookies and attribution deleted, no further events', async (t) => {
  if (skip) return t.skip('dist-ga missing');
  const { ctx, p } = await page();
  await ctx.addInitScript("localStorage.setItem('sion-consent-v1', JSON.stringify({necessary:true,stats:true}))");
  await p.goto(`${base}/`);
  await p.evaluate(() => { document.cookie = '_ga=GA1.1.123.456; path=/'; document.cookie = '_ga_TEST1234=GS1.1.1; path=/'; });
  assert.ok(await p.evaluate(() => sessionStorage.getItem('sion-attr')));
  await p.locator('footer [data-cookie-open]').click();
  await p.locator('#cookie-banner [data-consent=necessary]').click();
  assert.equal(await p.evaluate((id) => window[`ga-disable-${id}`], ID), true);
  assert.deepEqual(await gaCookies(ctx), []);
  assert.equal(await p.evaluate(() => sessionStorage.getItem('sion-attr')), null);
  const count = async () => (await dl(p)).filter((a) => a[0] === 'event').length;
  const before = await count();
  const mail = p.locator('a[href^="mailto:"]:visible').first();
  await mail.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
  await mail.click();
  assert.equal(await count(), before, 'no new events after withdrawal');
  await ctx.close();
});
