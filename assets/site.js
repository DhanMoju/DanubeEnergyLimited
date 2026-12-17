{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Mobile menu
const nav = $('nav'), menu = $('menu');
if (menu) {
  menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });
}
const yr = $('yr'); if (yr) yr.textContent = new Date().getFullYear();

// Home: 12 disciplines panel
const tabs = $('tabs'), panel = $('panel');
if (tabs && panel) {
  const S = [...document.querySelectorAll('template[data-slug]')].map(t => ({ slug: t.dataset.slug, name: t.dataset.name, lead: t.dataset.lead, label: t.dataset.label, items: t.dataset.items.split('|') }));
  tabs.innerHTML = S.map((s, i) => `<button role="tab" id="t${i}" aria-controls="panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.name)}</button>`).join('');
  const show = (i, focus) => {
    const s = S[i];
    tabs.querySelectorAll('button').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    const b = $('t' + i); if (focus) b.focus();
    if (focus) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    panel.setAttribute('aria-labelledby', 't' + i);
    panel.innerHTML = `<h3>${esc(s.name)}</h3><p>${esc(s.lead)}</p><p class="lbl">${esc(s.label)}</p><ul class="ticks">${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="ctas"><a class="btn a" href="services/${esc(s.slug)}.html">View service</a><a class="btn o" href="contact.html?service=${esc(s.slug)}">Enquire</a></div>`;
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.id.slice(1)); });
  tabs.addEventListener('keydown', e => {
    const c = [...tabs.children].findIndex(b => b.getAttribute('aria-selected') === 'true'); let n;
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) n = (c + 1) % S.length;
    else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) n = (c - 1 + S.length) % S.length; else return;
    e.preventDefault(); show(n, true);
  });
  show(0);
}

// Contact form
const form = $('form');
if (form) {
  const q = new URLSearchParams(location.search);
  const svc = q.get('service'); if (svc && $('service').querySelector(`option[value="${CSS.escape(svc)}"]`)) $('service').value = svc;
  const type = q.get('type'); if (type && $('t-' + type)) $('t-' + type).checked = true;

  /* No backend yet. Set FORM_ENDPOINT to a form-service URL (e.g. Formspree) when shipping. */
  const FORM_ENDPOINT = '';
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const out = $('sent');
    if (!$('name').value.trim() || !/\S+@\S+\.\S+/.test($('email').value) || !$('msg').value.trim() || !$('ok').checked) {
      out.style.color = '#B4441B'; out.textContent = 'Please add your name, a valid email, your scope, and tick the consent box.'; return;
    }
    out.style.color = '';
    if (!FORM_ENDPOINT) { out.textContent = 'Online enquiries are not connected yet. Please email info@danubeservices.com or call +234 813 574 1357.'; return; }
    try {
      const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!r.ok) throw 0;
      out.textContent = 'Thank you. Our team will review your scope and come back to you with a proposal.'; form.reset();
    } catch { out.textContent = 'Something went wrong sending your enquiry. Please email info@danubeservices.com or call +234 813 574 1357.'; }
  });
}
}
