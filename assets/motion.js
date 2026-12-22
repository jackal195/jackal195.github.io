(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const articlePage = !!document.querySelector("article");
  const style = document.createElement('style');
  // Native navigation preserves anchor links, browser history and scroll restoration.
  style.textContent = `
    [hidden] {display:none!important}
    :focus-visible {outline:3px solid white;outline-offset:3px;box-shadow:0 0 0 8px #121212}
    @media (prefers-reduced-motion:no-preference) {
      ${articlePage ? "@view-transition { navigation:auto }" : ""}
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
  if (cards.length) reveal();
})();
