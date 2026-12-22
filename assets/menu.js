(() => {
  const links = [...document.querySelectorAll('[data-section]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  let index = 0;
  function update() {
    if (!panels.length) return;
    index = Math.max(0, links.findIndex(a => a.hash === location.hash));
    links.forEach((a,i) => {
      if(i === index) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
      panels[i].hidden = i !== index;
    });
  }
  update();
  if (panels.length) links.forEach(link => link.addEventListener('click',event => {
    if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    if(location.hash !== link.hash) history.pushState(null,'',link.hash);
    update();
  }));
  addEventListener('popstate',update);
  addEventListener('hashchange',update);
  addEventListener('pageshow',update);
  const search = document.querySelector('#search');
  if(search){
    const rows = [...document.querySelectorAll('article .entry')];
    function filter(){
      const term = search.value.trim().toLowerCase();
      rows.forEach(row => row.hidden = !row.textContent.toLowerCase().includes(term));
      document.querySelector('#empty').hidden = rows.some(row => !row.hidden);
    }
    search.addEventListener('input',filter);
    addEventListener('pageshow',filter);
    if(location.hash === '#search') search.focus();
  }
  document.addEventListener('keydown',event=>{
    if(event.metaKey || event.altKey || event.ctrlKey || event.isComposing) return;
    const key=event.key;
    if(event.target.matches('input,textarea,[contenteditable]'))return;
    if(key==='/'){
      event.preventDefault();
      if(search)search.focus();
      else location.assign('/archive/#search');
    }
    if(!panels.length){
      if(key==='Escape') document.querySelector('.backline a').click();
      return;
    }
    if(/^Arrow(Up|Down|Left|Right)$/.test(key) && (event.target===document.body || links.includes(event.target))){
      event.preventDefault();
      index = (index + (/Up|Left/.test(key)?2:1)) % 3;
      history.replaceState(null,'',links[index].hash);
      update();
      links[index].focus({preventScroll:true});
    }
    if(key==='Enter' && (event.target===document.body || event.target===links[index])){
      event.preventDefault();
      panels[index].querySelector('a').click();
    }
  });
})();
