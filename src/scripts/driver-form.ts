// Simple driver application form (DriverForm.astro).
import { getAttribution } from './attribution';
import { track, resetFormStart } from './track';

document.querySelectorAll<HTMLFormElement>('[data-driver-form]').forEach((form) => {
  const d = form.dataset;
  const M: Record<string, string> = JSON.parse(d.messages || '{}');
  const names: Record<string, string> = JSON.parse(form.querySelector('[data-country-names]')?.textContent || '{}');
  const main = form.querySelector<HTMLFieldSetElement>('[data-driver-main]')!;
  const no = form.querySelector<HTMLElement>('[data-code95-no]')!;
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const q = <T extends Element>(s: string) => form.querySelector<T>(s)!;

  const show = (text: string, kind: 'ok' | 'err' | 'info') => { status.textContent = text; status.className = `form-status ${kind}`; status.hidden = false; };
  const fail = (el: HTMLElement, key: string) => { show(M[key] || '', 'err'); el.setAttribute('aria-invalid', 'true'); el.focus(); };
  form.addEventListener('input', (e) => (e.target as HTMLElement).removeAttribute?.('aria-invalid'));
  form.addEventListener('change', (e) => (e.target as HTMLElement).removeAttribute?.('aria-invalid'));

  // Two gates before the form opens: EU licence with Code 95, and living in an EU country with a valid permit
  const liveQ = form.querySelector<HTMLElement>('[data-live-q]')!;
  const liveNo = form.querySelector<HTMLElement>('[data-live-no]')!;
  const val = (n: string) => form.querySelector<HTMLInputElement>(`[name="${n}"]:checked`)?.value || '';
  const gate = () => {
    const c95 = val('code95'), live = val('liveEu');
    no.hidden = c95 !== 'nein';
    liveQ.hidden = c95 !== 'ja';
    liveNo.hidden = !(c95 === 'ja' && live === 'nein');
    const open = c95 === 'ja' && live === 'ja';
    const wasOpen = !main.hidden;
    main.hidden = !open; main.disabled = !open;
    status.hidden = true;
    if (open && !wasOpen) q<HTMLInputElement>('[name="name"]').focus();
  };
  form.querySelectorAll<HTMLInputElement>('[name="code95"], [name="liveEu"]').forEach((r) => r.addEventListener('change', gate));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (val('code95') !== 'ja') return fail(q('[name="code95"]'), 'code95');
    if (val('liveEu') !== 'ja') return fail(q('[name="liveEu"]'), 'live');
    const name = q<HTMLInputElement>('[name="name"]'), email = q<HTMLInputElement>('[name="email"]'), phone = q<HTMLInputElement>('[name="phone"]');
    const res = q<HTMLSelectElement>('[name="residenceCode"]'), consent = q<HTMLInputElement>('[name="consent"]');
    if (!name.value.trim()) return fail(name, 'name');
    if (!email.value.trim() && !phone.value.trim()) return fail(email, 'either');
    if (!email.checkValidity()) return fail(email, 'email');
    if (!res.value) return fail(res, 'residence');
    if (!consent.checked) return fail(consent, 'consent');

    const fields: Record<string, string> = {
      variant: 'driver', job: 'LKW', code95: 'ja', code95EU: 'ja', livesInEuWithPermit: 'ja',
      name: name.value.trim().slice(0, 200), email: email.value.trim().slice(0, 200), phone: phone.value.trim().slice(0, 60),
      residence: names[res.value] || res.value, residenceCode: res.value,
      licenceIssuedDate: q<HTMLInputElement>('[name="licenceIssuedDate"]').value.trim().slice(0, 20),
      licenceExchanged: val('licenceExchanged'),
      message: q<HTMLTextAreaElement>('[name="message"]').value.trim().slice(0, 2000),
      source: 'website-form', page: location.pathname, pageUrl: location.href.split('#')[0].slice(0, 300),
    };
    Object.keys(fields).forEach((k) => { if (!fields[k]) delete fields[k]; });
    const params = new URLSearchParams({
      formType: 'candidate', lang: d.lang || '', page: location.pathname, sentAt: new Date().toISOString(),
      website: q<HTMLInputElement>('[name="website"]').value,
      payload: JSON.stringify({ fields, attribution: getAttribution() }),
      env: import.meta.env.PUBLIC_STAGING ? 'staging' : 'production',
    });
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    btn.disabled = true;
    show(d.msgSending || '', 'info');
    try {
      const r = await fetch(d.endpoint || '', { method: 'POST', body: params });
      if (!r.ok) throw new Error(String(r.status));
      const phoneOnly = !fields.email && !!fields.phone;
      form.reset();
      main.hidden = true; main.disabled = true;
      form.querySelectorAll<HTMLElement>('.code95-q').forEach((el) => { el.hidden = true; });
      show((phoneOnly ? d.msgOkPhone : d.msgOk) || '', 'ok');
      track('application_submit', { form_type: 'applicant', service: 'LKW' });
      resetFormStart(form);
    } catch {
      show(d.msgErr || '', 'err');
    } finally { btn.disabled = false; }
  });
});
