(() => {
  'use strict';
  const twitch = 'https://www.twitch.tv/yoyohiku';
  const youtube = 'https://www.youtube.com/@yoyohiku';
  const site = 'https://oguncode.github.io/Yoyohiku-social-page/';
  const worlds = {
    aion: {name:'AION 2',match:n=>/^aion\s*2$/i.test(n),type:'MMORPG',description:'Discover Atreia through dungeons, first-time discoveries, and hands-on MMO guides.',sigil:'✦',accent:'#22d3ee',url:twitch,link:'Visit Twitch',secondary:site+'asset/video/outer-rahsanta-guide.mp4',secondaryLabel:'Watch guide clip'},
    persona: {name:'Persona 5 Royal',match:n=>/^persona\s*5\s*royal$/i.test(n),type:'JRPG',description:'Relive the Palace adventures, unforgettable choices, and first-playthrough highlights.',sigil:'♠',accent:'#ff7298',url:youtube,link:'Explore YouTube',secondary:site+'asset/video/another-persona.mp4',secondaryLabel:'Watch replay clip'},
    ffxiv: {name:'Final Fantasy XIV',match:n=>/^final fantasy xiv(?: online)?$/i.test(n),type:'MMORPG',description:'Journey through Eorzea and beyond, following story adventures, dungeon runs and memorable encounters.',sigil:'◆',accent:'#fbbf24',url:youtube,link:'Explore YouTube',secondary:twitch,secondaryLabel:'Visit Twitch'}
  };
  const tabs = [...document.querySelectorAll('.world-cabinet')];
  const dynamic = document.getElementById('tab-current');
  const panel = document.getElementById('world-detail');
  const heading = document.getElementById('cabinetTitle');
  const categoryNote = document.getElementById('cabinetDescription');
  let selected = 'aion', currentKey = null, userChose = false;
  const activeTabs = () => tabs.filter(t => !t.hidden);
  const byId = id => document.getElementById(id);
  const setText = (id,value) => {byId(id).textContent=value};
  function render(tab,focus=false,animate=true) {
    const key = tab.dataset.world;
    const world = worlds[key];
    if (!world || tab.hidden) return;
    selected = key;
    tabs.forEach(t => {
      const chosen = t === tab, current = t.dataset.world === currentKey;
      t.setAttribute('aria-selected', String(chosen));
      t.tabIndex = chosen ? 0 : -1;
      t.dataset.current = String(current);
      t.querySelector('.cabinet-state').textContent = current ? (chosen?'Latest category · Open':'Latest category') : chosen?'Portal open':'Explore';
    });
    panel.setAttribute('aria-labelledby',tab.id);
    panel.style.setProperty('--world-accent',world.accent);
    setText('world-type',world.type);
    setText('world-name',world.name);
    setText('world-description',world.description);
    setText('world-sigil',world.sigil);
    byId('world-current').hidden = key!==currentKey;
    byId('world-link').href=world.url;
    setText('world-link-label',world.link);
    byId('world-secondary').href=world.secondary;
    setText('world-secondary-label',world.secondaryLabel);
    if (animate) {
      panel.classList.remove('portal-open');
      requestAnimationFrame(()=>panel.classList.add('portal-open'));
    }
    if (focus) tab.focus();
  }
  function refreshCurrent() {
    // Only show a current-category marker after the site's existing validated category lookup succeeds.
    const text = heading.textContent.trim();
    const valid = categoryNote.textContent.startsWith('Latest Twitch category') && text &&
      text.length <= 120 && !/[<>\r\n]/.test(text);
    const oldKey=currentKey;
    currentKey=valid?Object.keys(worlds).find(key=>key!=='current'&&worlds[key].match(text))||'current':null;
    if(currentKey==='current') {
      worlds.current={name:text,type:'LATEST TWITCH CATEGORY',description:'A new gateway has opened. Follow Yoyohiku’s channel to explore the current cabinet with the Token Hunters.',sigil:'✧',accent:'#a5a0ff',url:twitch,link:'Visit Twitch',secondary:youtube,secondaryLabel:'Explore YouTube'};
      dynamic.querySelector('.cabinet-name').textContent=text.length>22?text.slice(0,21)+'…':text;
      dynamic.setAttribute('aria-label',text+' — latest Twitch category');
      dynamic.hidden=false;
    } else dynamic.hidden=true;
    if (selected==='current' && dynamic.hidden) selected=currentKey||'aion';
    // Follow the detected latest category on first load, but never override a visitor's deliberate selection.
    if (!userChose && currentKey && currentKey!==oldKey) selected=currentKey;
    const tab=activeTabs().find(t=>t.dataset.world===selected)||activeTabs()[0];
    render(tab,false,false);
  }
  tabs.forEach(tab => {
    tab.addEventListener('click',()=>{userChose=true;render(tab)});
    tab.addEventListener('keydown',event=>{
      const visible=activeTabs(),index=visible.indexOf(tab);
      let next;
      if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%visible.length;
      else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index-1+visible.length)%visible.length;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=visible.length-1;
      else return;
      event.preventDefault();
      userChose=true;render(visible[next],true);
    });
  });
  const observer=new MutationObserver(refreshCurrent);
  if(heading&&categoryNote){observer.observe(heading,{childList:true,subtree:true,characterData:true});observer.observe(categoryNote,{childList:true,subtree:true,characterData:true});refreshCurrent();}
  else render(tabs[0],false,false);
})();
