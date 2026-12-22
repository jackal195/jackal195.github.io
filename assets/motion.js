(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover:hover) and (pointer:fine)');
  const style = document.createElement('style');
  // Native navigation preserves anchor links, browser history and scroll restoration.
  style.textContent = `
    [hidden] {display:none!important}
    :focus-visible {outline:3px solid white;outline-offset:3px;box-shadow:0 0 0 8px #121212}
    @media (prefers-reduced-motion:no-preference) {
      @view-transition { navigation:auto }
      html {scroll-behavior:smooth}
      ::view-transition-group(root) {animation:none}
      ::view-transition-old(root), ::view-transition-new(root) {
        animation:none; mix-blend-mode:normal;
      }
      ::view-transition-new(root) {
        animation:slash-reveal .36s cubic-bezier(.63,0,.18,1) both;
      }
      ::view-transition {pointer-events:none}
      @keyframes slash-reveal {
        from {clip-path:polygon(0 0,0 0,-25% 100%,0 100%)}
        to {clip-path:polygon(0 0,125% 0,100% 100%,0 100%)}
      }
    }
    @media (prefers-reduced-motion:reduce) {
      html {scroll-behavior:auto!important}
      *,*::before,*::after {animation:none!important;transition:none!important}
    }
  `;
  document.head.append(style);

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
  const hero = document.querySelector('.hero');
  const art = hero?.querySelector('img');
  if (cards.length) reveal();
  if (!art) return;

  let x=0, y=0, targetX=0, targetY=0, frame=0, last=0;
  function move(now) {
    const factor = 1 - Math.exp(-Math.min(now-last, 40)/82);
    last = now;
    x += (targetX-x)*factor;
    y += (targetY-y)*factor;
    const done = Math.abs(x-targetX)+Math.abs(y-targetY) < .08;
    art.style.translate = done && !targetX && !targetY ? '' : x+'px '+y+'px';
    frame = done ? 0 : requestAnimationFrame(move);
  }
  function aim(dx,dy) {
    targetX = dx;
    targetY = dy;
    if (!frame) frame=requestAnimationFrame(move);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame=x=y=targetX=targetY=0;
    art.style.translate='';
    effects.forEach(effect => effect.cancel());
  }
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduced.matches || !pointer.matches) return;
    const box=hero.getBoundingClientRect();
    aim(20*((event.clientX-box.left)/box.width-.5), 14*((event.clientY-box.top)/box.height-.5));
  }, {passive:true});
  hero.addEventListener('pointerleave', () => { if (frame || x || y) aim(0,0) });
  reduced.addEventListener('change', reset);
  addEventListener('pagehide', reset);
})();
