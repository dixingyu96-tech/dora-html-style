const main=document.querySelector('#main');
const search=document.querySelector('#search');
let appearanceFilter='全部',styleFilter='全部',timer,disposeDemo,scrollPosition=0;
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
function themeTags(tags){
 const labels=[...new Set(tags.filter(Boolean))];
 return '<span class="theme-tags">'+labels.map(label=>'<span class="tag">'+label+'</span>').join(' ')+'</span>';
}
function card(th){
 return '<article class="tile"><a href="#/style/'+th.id+'">'+preview(th)+'<div class="tile-info"><div class="tile-title"><h3>'+th.name+'</h3><span class="slug">'+(th.english||th.id)+'</span></div><p>'+th.desc+'</p><div class="meta">'+themeTags(th.styleTags)+swatches(th)+'</div></div></a></article>';
}
function styleGuide(theme){
 const colors=palettes(theme).map(color=>`<span><i style="--swatch:${color}"></i>${color}</span>`).join('');
 const seriesColors=theme.chartPalette.map((color,index)=>`<span><i style="--swatch:${color}"></i>${index+1} · ${color}</span>`).join('');
 const colorRules='按业务类别或系列键依次分配颜色，同一类别在趋势、对比、构成图和筛选前后保持同色。单系列默认用第一色。连续量用同色明度梯度，正负值与告警按业务含义单独编码。系列较多或色相接近时用线型、点形和直接标签辅助识别。';
 const prompt=publishedPrompts[theme.id].replace('\n\n交付',`\n\n图表序列色（${appearanceOf(theme)}主题）\nECharts 分类调色板按顺序设置为 option.color = ${JSON.stringify(theme.chartPalette)}。\n${theme.chartPaletteNote}\n${colorRules}\n\n交付`);
 return `<section class="panel prompt-panel" aria-label="风格说明与提示词">
   <h2>风格说明</h2>
   <p class="theme-overview">${escapeHTML(theme.overview+'。')}</p>
   <h3>适用场景</h3><p>${escapeHTML(theme.analysisScenario)}</p>
   <h3>视觉要点</h3><p>${escapeHTML(theme.rule)}</p>
   <h3>主题色板</h3><div class="palette">${colors}</div>
   <h3>图表序列色</h3><div class="palette series-palette">${seriesColors}</div>
   <p>${escapeHTML(theme.chartPaletteNote)} 同一类别跨图、筛选后保持同色。</p>
   <details class="guide-prompt">
     <summary>Dashboard 生成提示词</summary>
     <div class="prompt-body">
       <button type="button" class="prompt-copy" data-copy aria-label="复制提示词" title="复制提示词">${icon('copy')}</button>
       <pre id="prompt">${escapeHTML(prompt)}</pre>
     </div>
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
const styleOptions=['极简','科技','柔和','创意','复古','渐变'];
function appearanceOf(theme){
  const [red,green,blue]=theme.t.bg.slice(1).match(/../g).map(hex=>{
    const channel=parseInt(hex,16)/255;
    return channel<=0.04045?channel/12.92:((channel+0.055)/1.055)**2.4;
  });
  return 0.2126*red+0.7152*green+0.0722*blue>0.179?'浅色':'深色';
}
function filterRow(label,dimension,options){
  const controls=options.map(option=>'<button type="button" class="filter" data-dimension="'+dimension+'" data-filter="'+option+'">'+option+'</button>').join('');
  return '<div class="filter-row" role="group" aria-label="'+label+'"><strong>'+label+'</strong><div class="filter-options">'+controls+'</div></div>';
}
function updateList(){
  const query=search.value.trim().toLowerCase();
  const results=themes.filter(theme=>{
    const appearance=appearanceOf(theme);
    const terms=[theme.name,theme.id,theme.english,...theme.styleTags,appearance,theme.use,theme.direction,theme.overview,theme.analysisScenario,dashboardCases[theme.id].title];
    return (appearanceFilter==='全部'||appearanceFilter===appearance)&&(styleFilter==='全部'||theme.styleTags.includes(styleFilter))&&terms.join(' ').toLowerCase().includes(query);
  });
  main.querySelector('.total').textContent=results.length;
  main.querySelectorAll('[data-filter]').forEach(button=>{
    const active=button.dataset.dimension==='appearance'?appearanceFilter:styleFilter;
    button.setAttribute('aria-pressed',String(active===button.dataset.filter));
  });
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
    main.innerHTML=home+'<div class="detail-head"><div><h1>'+theme.name+'</h1><span class="slug">'+(theme.english||theme.id)+'</span> '+themeTags([appearanceOf(theme),...theme.styleTags,theme.use])+'<p>'+theme.desc+'</p></div><button class="btn primary" data-copy>'+icon('copy')+'复制提示词</button></div>'+styleGuide(theme)+
      '<section class="detail-module"><h2>业务示例</h2><div id="live-dashboard"></div></section><section class="detail-module"><h2>组件预览</h2><div id="theme-components"></div></section>';
    disposeDemo=Dashboard.mount(main.querySelector('#live-dashboard'),main.querySelector('#theme-components'),theme,example);
    window.scrollTo(0,0);
    return;
  }
  document.title='Dashboard 精选风格图鉴 · Style Atlas';
  main.innerHTML='<section class="hero"><div class="hero-copy"><h1>Dashboard <span>风格图鉴</span></h1><p>分类浏览 '+themes.length+' 套精选风格，可点击卡片查看demo示例。</p></div><div class="art" aria-hidden="true"><img src="assets/wire-knot.png" alt=""></div></section><section><div class="section-heading"><h2>精选风格</h2><span class="total" aria-live="polite"></span></div><div class="catalog-filters">'+filterRow('主题外观','appearance',['全部','浅色','深色'])+filterRow('主题风格','style',['全部',...styleOptions])+'</div><div class="grid"></div></section>';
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
  if(button.dataset.filter){
    if(button.dataset.dimension==='appearance')appearanceFilter=button.dataset.filter;
    else styleFilter=button.dataset.filter;
    updateList();
  }
  if(button.hasAttribute('data-reset')){appearanceFilter='全部';styleFilter='全部';search.value='';updateList()}
});
search.addEventListener('input',()=>{if(main.querySelector('.grid'))updateList();else{scrollPosition=0;location.hash='/'}}); 
document.addEventListener('keydown',event=>{
  if(event.key==='/'&&document.activeElement!==search&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();search.focus()}
  if(event.key==='Escape'&&document.activeElement===search){search.value='';search.blur();if(main.querySelector('.grid'))updateList()}
});
window.addEventListener('hashchange',render);
render();
