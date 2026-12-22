(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const overlay = document.querySelector('.wipe');
  const menu = [...document.querySelectorAll('nav div a')];
  const current = menu.find(a => a.pathname === location.pathname) ||
    (location.pathname.startsWith('/notes/') ? menu[0] : null);
  if (current) current.setAttribute('aria-current', 'page');

  // Keep browser history, modified clicks and scroll restoration native.
  window.addEventListener('pagehide', () => overlay.classList.remove('on'));
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      overlay.classList.add('on', 'reverse');
      document.querySelector('#search')?.dispatchEvent(new Event('input'));
    }
  });
  overlay.addEventListener('animationend', event => {
    if (event.animationName === 'veil') overlay.classList.remove('on');
  });
  const warmed = new Set();
  function warm(event) {
    const link = event.target.closest('a');
    if (!link || link.origin !== location.origin || !link.pathname.endsWith('/') ||
        link.pathname === location.pathname || warmed.has(link.pathname) ||
        navigator.connection?.saveData) return;
    warmed.add(link.pathname);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = link.pathname;
    document.head.append(hint);
  }
  document.addEventListener('pointerover', warm, {passive:true});
  document.addEventListener('focusin', warm);
  const cards = [...document.querySelectorAll('.cards .card')];
  let effects = [];
  function reveal() {
    effects.forEach(effect => effect.cancel());
    if (reduced.matches || !Element.prototype.animate) return;
    effects = cards.filter(card => !card.hidden).map((card, i) =>
      card.animate([
        {opacity:0, translate:'-24px 15px', rotate:'-2deg'},
        {opacity:1, translate:'3px -2px', rotate:'.4deg', offset:.75},
        {opacity:1, translate:'0 0', rotate:'0deg'}
      ], {
        duration:330, delay:Math.min(i, 6)*43,
        easing:'cubic-bezier(.18,.7,.26,1)', fill:'backwards'
      })
    );
  }
  document.querySelector('.filters')?.addEventListener('click', event => {
    if (event.target.closest('button')) reveal();
  });
  if (cards.length) reveal();
})();
