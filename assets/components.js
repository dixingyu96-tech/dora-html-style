const ThemeComponents = (() => {
  const catalog={chart:'ECharts 图表',kpi:'KPI 指标卡',text:'说明文本',table:'表格',flow:'流程图',architecture:'架构图'};
  const nodesFor=(spec,method)=>[
    [spec.dimension+'明细','每条记录以'+spec.dimension+'和期间为索引，保留原始观测值。'],
    ['指标计算',spec.metric+'采用「'+method+'」，结果以'+spec.unit+'呈现。'],
    ['明细索引','以期间和'+spec.dimension+'定位底层记录，可从聚合结果回查。'],
    ['分析视图','图表呈现计算结果，明细索引提供核查依据。']
  ];
  function architecture(spec,method,active=0){
    const nodes=nodesFor(spec,method);
    const button=i=>`<button data-node="${i}" aria-pressed="${i===active}">${nodes[i][0]}</button>`;
    return `<section class="dash-card architecture"><h3>${spec.metric}的数据架构</h3><div class="architecture-map">${button(0)}<div class="branches">${button(1)}${button(2)}</div>${button(3)}</div><p class="node-info" aria-live="polite">${nodes[active][1]}</p></section>`;
  }
  function mount(root,theme,c,state){
    let disposeChart;
    function draw(){
      disposeChart?.();
      disposeChart=null;
      const view=state.component;
      const spec=c.spec;
      const heading=(label,note)=>`<h3>${label}</h3><p class="dash-caption">${note}</p>`;
      let body,chartOption;
      const status=r=>(r.time+c.groups.indexOf(r.name))%4===0?'pending':'reviewed';
      const audit={all:'全部记录',reviewed:'已复核',pending:'待复核'};
      const table=(filter,review)=>{
        const records=c.rows.filter(r=>filter==='all'||status(r)===filter);
        records.sort((a,b)=>state.sort?b.value-a.value:a.time-b.time);
        return `<div class="record-head"><p>${c.context} · ${records.length} 条</p><button class="dash-action" data-inspect-sort aria-pressed="${state.sort}">${state.sort?'恢复时间顺序':'按数值降序'}</button></div><div class="dash-table-scroll" tabindex="0" role="region" aria-label="可滚动的数据明细"><table><thead><tr><th>期间</th><th>${spec.dimension}</th><th>${spec.metric}（${spec.unit}）</th>${review?'<th>复核状态</th>':''}</tr></thead><tbody>${records.map(r=>`<tr><td>${c.labels[r.time]}</td><td>${r.name}</td><td>${c.fmt(r.value)}</td>${review?'<td>'+audit[status(r)]+'</td>':''}</tr>`).join('')}</tbody></table></div>`;
      };
      if(view==='chart'){
        const business=state.chart==='business';
        const [caption,option]=business?ChartView.business(c):ChartSamples.option(state.chart,theme.t);
        chartOption=option;
        const options=Object.entries(ChartSamples.types).map(([key,name])=>`<option value="${key}" ${key===state.chart?'selected':''}>${name}</option>`).join('');
        body=`<div class="sample-head"><div>${heading(business?spec.title:ChartSamples.types[state.chart],caption+' · '+(business?c.context:'独立示例数据'))}</div><label>图表类型 <select data-chart-type><option value="business" ${business?'selected':''}>当前业务图表</option><optgroup label="ECharts 系列样本">${options}</optgroup></select></label></div><div class="echarts-sample"></div>`;
      }else if(view==='text'){
        body=`<article class="sample-article"><h3>${spec.title}</h3><p>${spec.concept}</p><p>${c.context}包含 ${c.rows.length} 条观测记录，按「${c.method}」计算，${spec.metric}为 <strong>${c.units(c.value)}</strong>。</p></article>`;
      }else if(view==='kpi'){
        body=heading('数据复核','复核状态为演示标注。选择一张卡片可核对相应记录。')+'<div class="semantic-cards">'+Object.entries(audit).map(([key,name])=>{
          const n=key==='all'?c.rows.length:c.rows.filter(r=>status(r)===key).length;
          const label={all:'默认',reviewed:'✓ 正向',pending:'! 负向'}[key];
          return `<button class="semantic-card" data-audit="${key}" aria-pressed="${state.audit===key}"><span>${name}</span><strong>${n}<small> 条</small></strong><em>${label}</em></button>`;
        }).join('')+'</div>'+table(state.audit,true);
      }else if(view==='table'){
        body=heading(spec.dimension+'明细','按期间查看基础记录，也可按指标值排序。')+table('all',false);
      }else if(view==='flow'){
        body=heading(spec.title+'流程','沿业务顺序选择节点查看说明。')+`<div class="dash-steps">${spec.steps.map(([name],i)=>`<button data-inspect-step="${i}" aria-pressed="${state.step===i}">${name}</button>`).join('<span aria-hidden="true">→</span>')}</div><p aria-live="polite">${spec.steps[state.step][1]}</p>`;
      }else body=architecture(spec,c.method,state.node);
      root.innerHTML=`<div class="component-menu" aria-label="选择组件">${Object.entries(catalog).map(([key,name])=>`<button data-component="${key}" aria-pressed="${view===key}">${name}</button>`).join('')}</div><section class="component-example">${body}</section>`;
      if(view==='chart'){
        disposeChart=ChartView.draw(root.querySelector('.echarts-sample'),theme,chartOption);
      }
    }
    function change(e){
      const control=e.target.closest('button,select');
      if(!control||!root.contains(control))return;
      const d=control.dataset;
      if('chartType' in d){if(e.type!=='change')return;state.chart=control.value;}
      else if('component' in d)state.component=d.component;
      else if('audit' in d)state.audit=d.audit;
      else if('inspectSort' in d)state.sort=!state.sort;
      else if('inspectStep' in d)state.step=Number(d.inspectStep);
      else if('node' in d)state.node=Number(d.node);
      else return;
      const attr=control.getAttributeNames().find(n=>n.startsWith('data-'));
      const selector='['+attr+'="'+control.getAttribute(attr)+'"]';
      draw();root.querySelector(selector)?.focus({preventScroll:true});
    }
    root.addEventListener('click',change);root.addEventListener('change',change);
    draw();
    return ()=>{disposeChart?.();root.removeEventListener('click',change);root.removeEventListener('change',change)};
  }
  return {mount,architecture};
})();
