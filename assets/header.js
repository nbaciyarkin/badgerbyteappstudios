/* BadgerByte shared site header (index.html + pricing.html).
   Renders into <nav id="siteNav"> and exposes window.BBHeader.setLang(lang). */
(() => {
  const nav = document.getElementById('siteNav');
  if (!nav) return;
  const page = document.body.dataset.page || 'home';
  const home = page === 'home' ? '' : 'index.html';

  const L = {
    en: { home: 'Home', services: 'Services', work: 'Work', pricing: 'Pricing', ai: 'AI Studio', about: 'About', contact: 'Contact', quote: 'Get a quote', menu: 'Menu', close: 'Close' },
    tr: { home: 'Ana sayfa', services: 'Hizmetler', work: 'İşlerimiz', pricing: 'Fiyatlandırma', ai: 'AI Studio', about: 'Hakkımızda', contact: 'İletişim', quote: 'Teklif al', menu: 'Menü', close: 'Kapat' }
  };
  const items = [
    { k: 'home', href: home + '#top', id: 'top' },
    { k: 'services', href: home + '#what-we-do', id: 'what-we-do' },
    { k: 'work', href: home + '#work', id: 'work' },
    { k: 'pricing', href: 'pricing.html', id: 'pricing' },
    { k: 'ai', href: home + '#ai', id: 'ai' },
    { k: 'about', href: home + '#about', id: 'about' },
    { k: 'contact', href: home + '#contact', id: 'contact' }
  ];
  const quoteHref = page === 'pricing' ? '#quote' : 'pricing.html#quote';
  const arrow = '<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M11 3H4.5M11 3v6.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

  nav.className = 'site-nav';
  nav.innerHTML = `
    <a href="${home || 'index.html'}#top" class="logo" aria-label="BadgerByte"><img class="mark" src="assets/brand/badger-color.png" alt=""><span class="wm"><b>Badger</b>Byte</span></a>
    <div class="nav-links">${items.map(i => `<a href="${i.href}" data-k="${i.k}" data-id="${i.id}"></a>`).join('')}</div>
    <div class="nav-right">
      <div class="lang" role="group" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="tr">TR</button></div>
      <a class="pill blue nav-quote" href="${quoteHref}"><span data-k="quote"></span>${arrow}</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav"><span></span><span></span></button>
    </div>`;

  const m = document.createElement('div');
  m.className = 'mnav'; m.id = 'mnav';
  m.innerHTML = `<div class="mnav-links">${items.map((i, n) => `<a href="${i.href}" data-k="${i.k}" style="transition-delay:${.04 * n + .05}s"></a>`).join('')}</div>
    <a class="pill blue mnav-quote" href="${quoteHref}"><span data-k="quote"></span>${arrow}</a>`;
  nav.after(m);

  const burger = nav.querySelector('.burger');
  const setOpen = open => {
    document.body.classList.toggle('mnav-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', (L[cur] || L.en)[open ? 'close' : 'menu']);
  };
  burger.addEventListener('click', () => setOpen(!document.body.classList.contains('mnav-open')));
  m.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // Active link
  const links = [...nav.querySelectorAll('.nav-links a')];
  const setActive = id => links.forEach(a => a.classList.toggle('active', a.dataset.id === id));
  if (page === 'pricing') setActive('pricing');
  else {
    const onScroll = () => {
      const watched = items.map(i => document.getElementById(i.id === 'top' ? 'hero' : i.id)).filter(Boolean);
      let best = 'top', bestTop = -Infinity;
      for (const el of watched) {
        const top = el.getBoundingClientRect().top;
        if (top <= innerHeight * .4 && top > bestTop) { bestTop = top; best = el.id === 'hero' ? 'top' : el.id; }
      }
      setActive(best);
    };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('DOMContentLoaded', onScroll);
  }
  addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 10), { passive: true });

  let cur = 'en';
  const setLang = l => {
    cur = l === 'tr' ? 'tr' : 'en';
    document.querySelectorAll('.site-nav [data-k], .mnav [data-k]').forEach(e => { e.textContent = L[cur][e.dataset.k]; });
    burger.setAttribute('aria-label', L[cur].menu);
  };
  setLang(document.documentElement.lang);
  window.BBHeader = { setLang };
})();
