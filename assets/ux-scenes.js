const UxScenes = (() => {
  function groupButtons(context){
    const {items,groupAttr,units}=context;
    return items.map((item,index)=>`<button type="button" ${groupAttr(index)} class="scene-key">
      <i aria-hidden="true"></i><span>${item.name}</span><strong>${units(item.value)}</strong></button>`).join('');
  }
  function periodButtons(context){
    const {points,labels,state}=context;
    const high=Math.max(1,...points.map(point=>point.value));
    return points.map(({time,value})=>`<button type="button" data-time="${time}" aria-pressed="${state.time===time}" class="scene-period" style="--level:${100*value/high}%">
      <b>${value.toLocaleString('zh-CN')}</b><i aria-hidden="true"></i><span>${labels[time]}</span></button>`).join('');
  }
  function matrix(context){
    const {groups,times,labels,spec,state}=context;
    const high=Math.max(...groups.flatMap(name=>times.map(time=>spec.series[name][time])));
    return `<div class="scene-matrix" style="--columns:${times.length}"><span></span>${times.map(time=>'<span>'+labels[time]+'</span>').join('')}${groups.map((name,index)=>
      '<b>'+name+'</b>'+times.map(time=>{
        const value=spec.series[name][time];
        return `<button data-cell="${index}-${time}" aria-label="${name} ${labels[time]} ${context.units(value)}" aria-pressed="${state.group===index&&state.time===time}" style="--tone:${Math.round(50*value/high)}%">${value}</button>`;
      }).join('')).join('')}</div>`;
  }
  function header(context,demo){
    const {theme,spec,state,items,units,context:scope,value}=context;
    const {widget}=theme.presentation;
    const note=`<p class="dash-description">${spec.concept}</p>`;
    const selectedTime=state.time??context.times.at(-1);
    if(theme.id==='vintage-analog-retro-film'){
      const firstDay=state.time??context.times[0];
      const period=firstDay===selectedTime?context.labels[selectedTime]:context.labels[firstDay]+' – '+context.labels[selectedTime];
      return {title:`<header class="film-mast"><small>影展放映簿　/　示例数据</small>
        <h2>${spec.title}</h2><time class="film-date">${period}</time>
        <p class="dash-description">按日记录修复片、纪录片与短片集的入场人次。选择单元或日期，可核对相应的入场记录。</p></header>`,choices:''};
    }
    if(theme.id==='chromatic-aberration-rgb-split'){
      return {title:`<header class="rgb-mast"><small>演出影像档案　/　示例数据</small>
        <h2><i aria-hidden="true"></i><span>${spec.title}<b aria-hidden="true">${spec.title}</b></span></h2>
        <p class="dash-description">红移、相位、噪点三档现场节目，按日记录回看次数。选择节目或日期，可查看对应的点播明细。</p></header>`,choices:''};
    }
    if(theme.id==='anti-polish-raw-aesthetic'){
      return {title:`<header class="workshop-heading"><small>工坊手记 · 示例数据</small>
        <h2>手作集市<em>交付</em></h2>
        <p class="dash-description">逐周记下陶杯、织物与纸品的实际交付件数。点选品类或周次，可以核对那一批的交付记录。</p></header>`,choices:''};
    }
    if(theme.id==='gen-z-chaos-maximalism'){
      return {title:`<header class="zine-mast"><small>栏目传播观察　/　示例数据</small>
        <h2 aria-label="${spec.title}"><span>潮流</span><span>企划</span><em>互动</em></h2>
        <p class="dash-description">穿搭、现场、幕后，哪些内容被分享得更多？按日汇总三个栏目的分享次数。</p></header>`,choices:''};
    }
    if(theme.id==='dark-mode-oled'){
      return {title:`<header class="oled-heading"><div class="oled-clock"><small>采样时刻</small><time>${context.labels[selectedTime]}</time></div><div><small>渲染节点监测 · 示例数据</small><h2>${spec.title}</h2>${note}</div></header>`,choices:''};
    }
    if(theme.id==='retro-futurism'){
      return {title:`<header class="synth-heading"><small>电子音乐节 / 频道收听 · 示例数据</small><h2><span>合成器音乐节</span><em>收听</em></h2>${note}</header>`,choices:''};
    }
    if(theme.id==='liquid-glass'){
      return {title:`<header class="desktop-heading"><div class="desktop-title"><i aria-hidden="true"></i><div><small>桌面工作区 / 使用统计 · 示例数据</small><h2>${spec.title}</h2></div></div>${note}</header>`,choices:''};
    }
    if(theme.id==='pixel-art'){
      const level=state.group===null?'全部关卡':'关卡 '+String(state.group+1).padStart(2,'0')+' · '+context.groups[state.group];
      return {title:`<header class="arcade-heading"><div class="level-tab"><i aria-hidden="true"></i>${level}</div><h2>${spec.title}</h2><small>通关存档 · 示例数据</small>${note}</header>`,choices:''};
    }
    if(theme.id==='executive-dashboard'){
      const group=items[state.group]||items.reduce((left,right)=>left.value>=right.value?left:right);
      const share=context.fmt(100*group.value/items.reduce((sum,item)=>sum+item.value,0));
      return {title:`<header class="board-heading"><div class="report-date"><small>2026</small><b>${state.time===null?context.times[0]+1+'–'+(selectedTime+1):selectedTime+1} 月</b></div><div><small>经营委员会 / 示例数据</small><h2>${spec.title}</h2><p class="board-finding">${group.name}事业部贡献同期利润的 <strong>${share}%</strong>。</p></div></header>`,choices:''};
    }
    if(['neumorphism','brutalism','flat-design'].includes(theme.id)){
      return {title:`<header class="dash-header"><div class="dash-heading"><small>${DemoHeadings.channel(demo)} · 示例数据</small><h2>${spec.title}</h2></div><p class="dash-description">${spec.concept}</p></header>`,choices:''};
    }
    if(demo.id==='organic-biophilic'){
      return {title:`<header class="garden-heading"><div class="dash-heading"><small>采收手记 · 示例数据</small><h2>${spec.title}</h2></div><p class="dash-description">${spec.concept}</p></header>`,choices:''};
    }
    const selected=items[state.group]||items.reduce((left,right)=>left.value>=right.value?left:right);
    const total=items.reduce((sum,item)=>sum+item.value,0);
    const time=state.time===null?'最近 '+state.range+' '+spec.period:context.labels[state.time];
    let content,caption;
    if(widget==='lead'){
      caption=scope+' · '+spec.metric;
      content='<strong class="scene-lead">'+units(value)+'</strong>';
    }else if(widget==='dial'){
      const percent=total?Math.round(100*selected.value/total):0;
      caption=time+' · '+selected.name+'占比';
      content=`<div class="scene-dial" style="--angle:${percent*3.6}deg"><b>${percent}%</b></div><span>${units(selected.value)} / ${units(total)}</span>`;
    }else if(widget==='matrix'){
      caption=spec.dimension+' × 时段 · '+spec.unit;
      content=matrix(context);
    }else if(widget==='samples'||widget==='frames'){
      caption=(context.groups[state.group]||'全部'+spec.dimension)+' · '+spec.metric+'（'+spec.unit+'）';
      content='<div class="scene-periods">'+periodButtons(context)+'</div>';
    }else{
      caption=time+' · 按'+spec.dimension+'查看'+spec.metric;
      content='<div class="scene-keys">'+groupButtons(context)+'</div>';
    }
    const figure=`<figure class="scene-figure"><figcaption>${caption}</figcaption>${content}</figure>`;
    const title=`<header class="scene-header scene-mast" data-widget="${widget}">
      <div class="scene-heading"><small>${DemoHeadings.channel(demo)} · 示例数据</small><h2>${spec.title}</h2></div>
      <p class="dash-description">${spec.concept}</p></header>`;
    return {title,choices:figure};

  }
  function compose(parts,layout){
    const {kpi,trend,compare,flow,records}=parts;
    let body;
    switch(layout){
      case 'harvest':body='<div class="garden-overview">'+kpi+trend+'</div>'+compare;break;
      case 'monitor':body=kpi+'<div class="scene-pair chart-first">'+compare+trend+'</div>';break;
      case 'edition':
      case 'focus':body='<div class="scene-pair side-readings">'+trend+kpi+'</div>'+compare;break;
      case 'ledger':body='<div class="scene-pair side-readings">'+compare+kpi+'</div>'+trend;break;
      case 'mosaic':body='<div class="scene-mosaic">'+kpi+trend+compare+'</div>';break;
      default:body=trend+'<div class="scene-pair">'+kpi+compare+'</div>';
    }
    return '<div class="demo-column">'+body+records+flow+'</div>';
  }
  return {header,compose};
})();
