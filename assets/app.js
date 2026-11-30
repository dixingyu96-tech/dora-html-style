const main=document.querySelector('#main');
const search=document.querySelector('#search');
let filter='全部风格',timer,disposeDemo,scrollPosition=0;
const paths = {
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  back:'<path d="m10 5-7 7 7 7M4 12h17"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>'
};
function icon(name,size=16){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'}
document.querySelector('[data-icon="search"]').innerHTML=icon("search");
const escapeHTML = value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const palettes=th=>[th.t.bg,th.t["text-1"],th.t.accent,th.t["accent-2"],th.t["accent-3"]];
const swatches=th=>'<div class="swatches" aria-hidden="true">'+palettes(th).map(c=>'<i style="--swatch:'+c+'"></i>').join('')+'</div>';
function preview(th){
  const label=th.name+' · '+dashboardCases[th.id].title+'，业务示例局部截图';
  return `<div class="preview demo-cover" data-id="${th.id}"><img src="assets/demo-covers/${th.id}.webp" width="960" height="540" loading="lazy" decoding="async" alt="${escapeHTML(label)}"></div>`;
}
function themeTags(theme){
 const labels=[theme.group,theme.use].filter(Boolean);
 return '<span class="theme-tags">'+labels.map(label=>'<span class="tag">'+label+'</span>').join(' ')+'</span>';
}
function card(th){
 return '<article class="tile"><a href="#/style/'+th.id+'">'+preview(th)+'<div class="tile-info"><div class="tile-title"><h3>'+th.name+'</h3><span class="slug">'+(th.english||th.id)+'</span></div><p>'+th.desc+'</p><div class="meta">'+themeTags(th)+swatches(th)+'</div></div></a></article>';
}
function styleGuide(theme){
 const colors=palettes(theme).map(color=>`<span><i style="--swatch:${color}"></i>${color}</span>`).join('');
 const original=theme.source==='frontend-slides'
   ? `<p><a href="assets/frontend-covers/${theme.id}.png?v=title-slide" target="_blank" rel="noopener">查看演示封面原图 ↗</a></p>` : '';
 return `<section class="panel prompt-panel" aria-label="风格说明与提示词">
   <h2>风格说明</h2>
   <p class="theme-overview">${escapeHTML(theme.overview+'。适合'+theme.direction+'。')}</p>
   <h3>视觉要点</h3><p>${escapeHTML(theme.rule)}</p>
   <h3>主题色板</h3><div class="palette">${colors}</div>
   <details class="guide-cover"><summary>封面预览</summary>${preview(theme)}${original}</details>
   <details class="guide-prompt">
     <summary>Dashboard 生成提示词</summary>
     <button class="btn" data-copy>${icon('copy')}复制全文</button>
     <pre id="prompt">${escapeHTML(publishedPrompts[theme.id])}</pre>
   </details>
 </section>`;
}
function route(){return location.hash.slice(2).split('/')}
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2000)}
async function copyPrompt(){
 const pre=document.querySelector('#prompt');
 try{await navigator.clipboard.writeText(pre.textContent);toast('提示词已复制')}catch{
 const disclosure=pre.closest('details'),wasOpen=disclosure.open;disclosure.open=true;
 const sel=window.getSelection(),range=document.createRange();range.selectNodeContents(pre);sel.removeAllRanges();sel.addRange(range);
 try{if(!document.execCommand('copy'))throw Error();sel.removeAllRanges();disclosure.open=wasOpen;toast('提示词已复制')}catch{pre.scrollIntoView({block:'center'});toast('已选中提示词，请手动复制')}
 }
}
const categories=[...new Set(themes.map(theme=>theme.group))];
function updateList(){
  const query=search.value.trim().toLowerCase();
  const results=themes.filter(theme=>{
    const terms=[theme.name,theme.id,theme.english,theme.group,theme.use,theme.direction,theme.overview,dashboardCases[theme.id].title];
    return (filter==='全部风格'||theme.group===filter)&&terms.join(' ').toLowerCase().includes(query);
  });
  main.querySelector('.total').textContent=results.length;
  main.querySelectorAll('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(filter===button.dataset.filter)));
  main.querySelector('.grid').innerHTML=results.length?results.map(card).join(''):'<div class="empty"><h3>没有找到匹配的风格</h3><button class="btn" data-reset>清除筛选</button></div>';
}
function render(){
  disposeDemo?.();
  disposeDemo=null;
  const [page,id,exampleId]=route();
  const home='<a class="back" href="#/">'+icon('back')+'返回精选风格</a>';
  if(page==='style'){
    const theme=themes.find(item=>item.id===id||item.former?.id===id);
    if(!theme){
      document.title='风格未收录 · Style Atlas';
      main.innerHTML=home+'<section class="empty"><h1>公开图鉴未收录此风格</h1></section>';
      window.scrollTo(0,0);
      return;
    }
    const example=theme.former&&(theme.former.id===exampleId||theme.former.id===id)?theme.former:theme;
    document.title=theme.name+' · Style Atlas';
    main.innerHTML=home+'<div class="detail-head"><div><h1>'+theme.name+'</h1><span class="slug">'+(theme.english||theme.id)+'</span> '+themeTags(theme)+'<p>'+theme.desc+'</p></div><button class="btn primary" data-copy>'+icon('copy')+'复制提示词</button></div>'+styleGuide(theme)+
      '<section class="detail-module"><h2>业务示例</h2><div id="live-dashboard"></div></section><section class="detail-module"><h2>组件预览</h2><div id="theme-components"></div></section>';
    disposeDemo=Dashboard.mount(main.querySelector('#live-dashboard'),main.querySelector('#theme-components'),theme,example);
    window.scrollTo(0,0);
    return;
  }
  document.title='Dashboard 精选风格图鉴 · Style Atlas';
  main.innerHTML='<section class="hero"><div class="hero-copy"><h1>Dashboard <span>风格图鉴</span></h1><p>按场景浏览 '+themes.length+' 套精选风格，查看交互示例，复制提示词生成自己的 HTML 看板。</p></div><div class="art" aria-hidden="true"><img src="assets/wire-knot.png" alt=""></div></section><section><div class="section-heading"><h2>精选风格</h2><span class="total" aria-live="polite"></span></div><div class="filterline" aria-label="风格分类">'+['全部风格',...categories].map(group=>'<button class="filter" data-filter="'+group+'">'+group+'</button>').join('')+'</div><div class="grid"></div></section>';
  updateList();
  window.scrollTo(0,scrollPosition);
}
document.addEventListener('change',event=>{
  if(event.target.id!=='case-picker')return;
  const theme=themes.find(item=>item.id===route()[1]||item.former?.id===route()[1]);
  const example=event.target.value;
  history.replaceState(null,'','#/style/'+theme.id+(example===theme.id?'':'/'+example));
  render();
  main.querySelector('#case-picker').focus();
});
document.addEventListener('click',event=>{
  if(event.target.closest('.tile a'))scrollPosition=scrollY;
  const button=event.target.closest('button');
  if(!button)return;
  if(button.hasAttribute('data-copy'))copyPrompt();
  if(button.dataset.filter){filter=button.dataset.filter;updateList()}
  if(button.hasAttribute('data-reset')){filter='全部风格';search.value='';updateList()}
});
search.addEventListener('input',()=>{if(main.querySelector('.grid'))updateList();else{scrollPosition=0;location.hash='/'}}); 
document.addEventListener('keydown',event=>{
  if(event.key==='/'&&document.activeElement!==search&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();search.focus()}
  if(event.key==='Escape'&&document.activeElement===search){search.value='';search.blur();if(main.querySelector('.grid'))updateList()}
});
window.addEventListener('hashchange',render);
render();
