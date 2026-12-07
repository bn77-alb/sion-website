// Google Analytics 4 with Basic Consent Mode.
//
// - Nothing loads and nothing is sent before the visitor allows "Statistik" in the cookie banner.
// - No GA script, no GA cookies, no network request to Google before consent (Basic mode).
// - Advertising storage, ad user data, ad personalisation and Google Signals stay off.
// - Withdrawal: GA is disabled for the rest of the visit, GA cookies and the optional
//   attribution entry are deleted.
// - Only allow-listed event fields are sent (see ALLOWED). Never names, emails, phone numbers,
//   form answers, nationality, licence or residence details, chat messages.
// - Actions before consent are never queued or replayed. After consent, the page that is open
//   at that moment is counted once (as its page view), so landing pages stay correct.
import { site, analyticsActive } from '../config';

type Props = Record<string, string | number | undefined>;
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; [k: `ga-disable-${string}`]: boolean } }

const ID = site.analytics.id;
const CONSENT_KEY = 'sion-consent-v1';
const ALLOWED = new Set(['form_type', 'page_category', 'audience', 'channel', 'language', 'service']);
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
let loaded = false;

export function hasConsent(): boolean {
  try { return !!JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null')?.stats; } catch { return false; }
}
const allowed = () => analyticsActive && hasConsent();

// Page URL without anything personal: path + UTM parameters only (other query parameters and #hash removed)
export function cleanUrl(href: string): string {
  try {
    const u = new URL(href);
    const q = new URLSearchParams();
    UTM.forEach((k) => { const v = u.searchParams.get(k); if (v) q.set(k, v.slice(0, 100)); });
    return u.origin + u.pathname + (q.toString() ? '?' + q : '');
  } catch { return ''; }
}
// Referrer: only the other website's origin + path, never its query string
function cleanReferrer(): string {
  try { const r = new URL(document.referrer); return r.host === location.host ? '' : r.origin + r.pathname; } catch { return ''; }
}
function pageInfo() {
  const b = document.body?.dataset || {};
  return { page_category: b.page || 'other', audience: b.audience || 'employer', language: document.documentElement.lang || 'de' };
}
function pick(p: Props): Record<string, string> {
  const o: Record<string, string> = {};
  for (const [k, v] of Object.entries(p)) if (ALLOWED.has(k) && v !== undefined && v !== '') o[k] = String(v).slice(0, 60);
  return o;
}

function load() {
  if (loaded || !allowed()) return;
  loaded = true;
  window[`ga-disable-${ID}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  const g = window.gtag;
  g('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  g('set', 'ads_data_redaction', true);
  // Every hit (not only page views) carries the cleaned address and referrer
  g('set', { page_location: cleanUrl(location.href), page_referrer: cleanReferrer() });
  g('js', new Date());
  g('config', ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: 60 * 60 * 24 * 395, // about 13 months
    cookie_flags: 'SameSite=Lax;Secure',
  });
  g('event', 'page_view', { page_location: cleanUrl(location.href), page_referrer: cleanReferrer(), page_title: document.title, ...pageInfo() });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`;
  document.head.appendChild(s);
}

// Withdrawal: stop sending, delete GA cookies and optional attribution storage
function revoke() {
  if (ID) window[`ga-disable-${ID}`] = true;
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  const host = location.hostname;
  const domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n === '_ga' || n.startsWith('_ga_') || n === '_gid')
    .forEach((n) => domains.forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/${d ? '; domain=' + d : ''}`; }));
  try { sessionStorage.removeItem('sion-attr'); } catch { /* storage blocked */ }
}

export function track(event: string, props: Props = {}) {
  if (!allowed()) return; // before consent: dropped, never queued
  load();
  window.gtag?.('event', event, pick({ ...pageInfo(), ...props }));
}

// Once per form attempt; call resetFormStart(form) after a successful submission
const started = new WeakSet<HTMLFormElement>();
export function formStart(form: HTMLFormElement, form_type: string) {
  if (started.has(form)) return;
  started.add(form);
  track('form_start', { form_type });
}
export function resetFormStart(form: HTMLFormElement) { started.delete(form); }

load();
document.addEventListener('sion:consent', (e) => {
  const stats = !!(e as CustomEvent).detail?.stats;
  if (stats) { if (ID) window[`ga-disable-${ID}`] = false; load(); } else revoke();
});

// Contact links (email). Only the channel and page category are sent – never the address.
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a');
  if (a?.href.startsWith('mailto:')) track('contact_click', { channel: 'email' });
});
// form_start for every form on the page (type from data-form-type, else applicant / other)
document.querySelectorAll('form').forEach((f) => {
  const type = f.dataset.formType || (f.hasAttribute('data-apply-form') || f.hasAttribute('data-driver-form') ? 'applicant' : '');
  if (!type) return;
  f.addEventListener('input', () => formStart(f, type === 'candidate' ? 'applicant' : type));
});
