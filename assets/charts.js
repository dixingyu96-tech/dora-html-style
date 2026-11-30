// Shapes are drawn from the same scoped records as the detail table.
const AtlasCharts = (() => {
  const colors=['var(--accent)','var(--accent-2)','var(--accent-3)','var(--text-2)'];
  const number=n=>n.toLocaleString('zh-CN',{maximumFractionDigits:2});
  function svg(title,body,height=220){
    return `<svg class="analysis-graphic" role="group" aria-label="${title}" viewBox="0 0 480 ${height}">${body}</svg>`;
  }
  function text(x,y,value,align='start',kind=''){
    return `<text x="${x}" y="${y}" text-anchor="${align}" class="${kind}">${value}</text>`;
  }
  function mark(attrs,title,body){
    return `<g role="button" tabindex="0" ${attrs} aria-label="${title}"><title>${title}</title>${body}</g>`;
  }
  function rect(x,y,w,h,fill,rx=0){
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  }
  function stroke(x1,y1,x2,y2,color='var(--border)',width=1){
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
  }
  function legend(c,items,format){
    return `<div class="chart-key">${items.map(p=>`<button ${c.groupAttr(p.index)}><i style="background:${colors[p.index]}"></i>${p.name}<strong>${format(p)}</strong></button>`).join('')}</div>`;
  }
  function partition(c){
    const {items,spec}=c,total=items.reduce((s,p)=>s+p.value,0);
    const percent=p=>total ? 100*p.value/total : 0;
    let cursor=0;
    if(spec.chart==='treemap'){
      // Slice and dice the longest side of the remaining rectangle.
      let x=0,y=0,w=480,h=184,remaining=total;
      const blocks=[...items].sort((a,b)=>b.value-a.value).map(p=>{
        if(!p.value)return '';
        const ratio=p.value/remaining,vertical=w>=h;
        const bw=vertical?w*ratio:w,bh=vertical?h:h*ratio;
        const block=mark(c.groupAttr(p.index),p.name+' '+c.units(p.value),
          rect(x+2,y+2,Math.max(0,bw-4),Math.max(0,bh-4),colors[p.index],3)+
          (bw>69&&bh>34?rect(x+6,y+6,Math.min(bw-12,112),24,'var(--bg)',2)+text(x+10,y+22,p.name):''));
        if(vertical){x+=bw;w-=bw;}else{y+=bh;h-=bh;}
        remaining-=p.value;return block;
      }).join('');
      return svg('品类面积与金额或数量成比例',blocks,184)+legend(c,items,p=>number(percent(p))+'%');
    }
    const donut=spec.chart==='donut',cx=115,cy=97,r=84;
    const arcs=items.map(p=>{
      const start=cursor,end=cursor+=percent(p)/100*Math.PI*2;
      if(end===start)return '';
      const xy=a=>[cx+r*Math.sin(a),cy-r*Math.cos(a)].join(' ');
      const d=`M ${cx} ${cy} L ${xy(start)} A ${r} ${r} 0 ${end-start>Math.PI?1:0} 1 ${xy(end-.000001)} Z`;
      return mark(c.groupAttr(p.index),p.name+' '+c.units(p.value),`<path d="${d}" fill="${colors[p.index]}" stroke="var(--bg)" stroke-width="2"/>`);
    }).join('');
    const center=donut?`<circle cx="${cx}" cy="${cy}" r="53" fill="var(--bg)"/>`+text(cx,cy-3,'合计','middle')+text(cx,cy+19,number(total),'middle','graph-big'):'';
    const key=legend(c,items,item=>c.units(item.value));
    return `<div class="partition-chart"><svg class="analysis-graphic" viewBox="0 0 230 194" role="group" aria-label="${spec.metric}构成">${arcs}${center}</svg>${key}</div>`;
  }
  function samples({items,groupAttr}){
    const highest=Math.max(1,...items.map(item=>item.value));
    return '<div class="catalogue-samples">'+items.map(item=>
      `<button ${groupAttr(item.index)} style="--sample:${colors[item.index]};--length:${100*item.value/highest}%">
        <i class="catalogue-swatch" aria-hidden="true"></i><span>${item.name}</span>
        <strong>${number(item.value)} <small>单</small></strong><i class="catalogue-bar" aria-hidden="true"></i></button>`
    ).join('')+'</div>';
  }
  function harvest({items,groupAttr}){
    const highest=Math.max(1,...items.map(item=>item.value));
    return '<div class="garden-crops">'+items.map(item=>
      `<button ${groupAttr(item.index)} style="--crop:${colors[item.index]};--yield:${100*item.value/highest}%"><span>${item.name}</span><strong>${number(item.value)} <small>千克</small></strong><i aria-hidden="true"></i></button>`
    ).join('')+'</div>';
  }
  function spending({items,groupAttr}){
    const total=items.reduce((sum,item)=>sum+item.value,0);
    const rows=items.map(item=>{
      const share=total?100*item.value/total:0;
      return `<button ${groupAttr(item.index)}><span>${item.name}</span><strong>${number(item.value)} 元</strong><span>${number(share)}%</span><i aria-hidden="true" style="--share:${share}%;--fill:${colors[item.index]}"></i></button>`;
    });
    return `<div class="sunset-categories">${rows.join('')}</div>`;
  }
  function waterfall(c){
    const step=210/c.items.length,total=c.items.reduce((s,p)=>s+p.value,0);
    const x=v=>108+v/(total||1)*328;
    let running=0;
    const segments=c.items.map((p,i)=>{
      const start=running;running+=p.value;const y=17+i*step;
      return mark(c.groupAttr(p.index),p.name+' '+c.units(p.value),
        rect(0,y-8,480,step-2,'transparent')+text(4,y+15,p.name)+
        rect(x(start),y,Math.max(1,x(running)-x(start)),20,colors[i],2)+
        (i<c.items.length-1?stroke(x(running),y+20,x(running),y+step,'var(--text-3)'):'')+
        text(475,y+16,number(p.value),'end'));
    }).join('');
    return svg('各环节依次累加的瀑布图',segments+stroke(108,224,436,224)+text(108,243,'0')+text(436,243,'环节合计 '+c.units(total),'end'),250);
  }
  function latencyStages({items,groupAttr,units}){
    const total=items.reduce((sum,item)=>sum+item.value,0);
    let offset=0;
    return '<div class="night-stages">'+items.map(item=>{
      const start=offset;
      offset+=item.value;
      return `<button ${groupAttr(item.index)}><span>${item.name}</span><i aria-hidden="true" style="--start:${100*start/(total||1)}%;--length:${100*item.value/(total||1)}%"></i><strong>${units(item.value)}</strong></button>`;
    }).join('')+'</div>';
  }
  function buildStages(context){
    const total=context.items.reduce((sum,item)=>sum+item.value,0);
    const colors=['#fe8019','#fabd2f','#b8bb26','#83a598'];
    const strip=context.items.map((item,index)=>
      `<i style="flex:${item.value};background:${colors[index]}"></i>`).join('');
    const stages=context.items.map((item,index)=>
      `<button type="button" ${context.groupAttr(item.index)} style="--stage:${colors[index]}"><span>${item.name}</span><strong>${context.units(item.value)}</strong></button>`).join('');
    return `<div class="build-total"><span>平均每次构建</span><strong>${number(total)} <small>秒</small></strong></div>
      <div class="build-duration" aria-hidden="true">${strip}</div><div class="build-stages">${stages}</div>`;
  }
  function radar(c){
    const n=c.items.length,cx=223,cy=107,r=74;
    const xy=(v,i)=>{const a=i*2*Math.PI/n-Math.PI/2;return [cx+r*v*Math.cos(a),cy+r*v*Math.sin(a)];};
    const polygon=(values,strokeColor,fill)=>`<polygon points="${values.map((v,i)=>xy(v/100,i).join(',')).join(' ')}" fill="${fill}" stroke="${strokeColor}" stroke-width="2"/>`;
    const grid=[25,50,75,100].map(v=>polygon(c.items.map(()=>v),'var(--border)','none')).join('');
    const baseline=c.items.map(p=>c.outcome(c.rangeRows.filter(r=>r.name===p.name&&r.time===c.times[0])));
    const axes=c.items.map((p,i)=>{
      const [x,y]=xy(1.29,i),[ex,ey]=xy(1,i);
      return stroke(cx,cy,ex,ey)+mark(c.groupAttr(p.index),p.name+' '+c.units(p.value),rect(x-37,y-12,74,29,'transparent')+text(x,y,p.name,'middle')+text(x,y+15,number(p.value)+'%','middle','axis-value'));
    }).join('');
    return svg('各模块行覆盖率，统一百分比刻度',grid+polygon(baseline,colors[1],'none')+polygon(c.items.map(p=>p.value),'var(--graph-ink)','color-mix(in srgb,var(--accent) 23%,transparent)')+axes,215)+
      `<p class="graph-note"><i style="background:${colors[1]}"></i>期初　<i style="background:var(--graph-ink)"></i>当前范围　·　各轴 0–100%</p>`;
  }
  function liquid(c){
    return `<div class="liquid-gauges">${c.items.map(p=>{
      const level=Math.min(100,Math.max(0,p.value)),y=100-level,id='db-water-'+p.index;
      return `<button ${c.groupAttr(p.index)}><svg viewBox="-3 -3 106 106" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="47"/></clipPath></defs><circle cx="50" cy="50" r="48" fill="var(--bg-soft)" stroke="var(--border-strong)"/><g clip-path="url(#${id})"><path d="M0 ${y} Q12 ${y-6} 25 ${y} T50 ${y} T75 ${y} T100 ${y} V104 H0Z" fill="${colors[p.index]}" opacity=".66"/></g></svg><b>${number(p.value)}%</b><span>${p.name}</span></button>`;}).join('')}</div>`;
  }
  function sankey(c){
    const total=c.timeRows.reduce((s,r)=>s+r.base,0);
    const active=c.timeRows.reduce((s,r)=>s+r.count,0);
    const scale=142/total,x1=103,x2=354;
    let left=18,top=18,bottom=29+active*scale;
    const paths=c.items.map(p=>{
      const batch=c.timeRows.filter(r=>r.name===p.name);
      const base=batch.reduce((s,r)=>s+r.base,0),count=batch.reduce((s,r)=>s+r.count,0);
      let y=left;
      const ribbon=(v,target,opacity)=>{
        const h=v*scale;const d=`M${x1} ${y} C216 ${y},238 ${target},${x2} ${target} v${h} C238 ${target+h},216 ${y+h},${x1} ${y+h}Z`;
        y+=h;return `<path d="${d}" fill="${colors[p.index]}" opacity="${opacity}"/>`;
      };
      const content=text(4,left+base*scale/2+4,p.name)+rect(x1-6,left,6,base*scale,colors[p.index])+
        ribbon(count,top,.8)+ribbon(base-count,bottom,.32);
      left+=base*scale+6;top+=count*scale;bottom+=(base-count)*scale;
      return mark(c.groupAttr(p.index),p.name+' 注册 '+base+' 人，激活 '+count+' 人',content);
    }).join('');
    const sinks=rect(x2,18,7,active*scale,colors[0])+rect(x2,29+active*scale,7,(total-active)*scale,colors[1])+
      text(368,23+active*scale/2,'已激活 '+number(active))+text(368,34+(active+(total-active)/2)*scale,'未激活 '+number(total-active));
    return svg('来源到激活结果，带宽表示人数',paths+sinks,188)+legend(c,c.items,p=>number(p.value)+'%');
  }
  function funnel(c){
    const activated=c.rows.reduce((sum,r)=>sum+r.base,0);
    const paid=c.rows.reduce((sum,r)=>sum+r.count,0);
    const fraction=paid/activated,top=28,bottom=330,narrow=(bottom-top)*(1-fraction)/2;
    const bands=mark('data-jump="db-rows"','查看激活人数的来源记录',
      `<path d="M${top} 12H${bottom}L${bottom-narrow} 100H${top+narrow}Z" fill="${colors[0]}"/>`+
      text(348,43,'完成激活')+text(348,68,number(activated)+' 人','start','graph-big'))+
      mark('data-jump="db-rows"','查看七日内付费人数的来源记录',
      rect(top+narrow,107,(bottom-top)*fraction,38,colors[1])+text(348,116,'七日内付费')+
      text(348,140,number(paid)+' 人','start','graph-big'));
    return svg('激活到付费漏斗，宽度按人数比例绘制',bands,160)+legend(c,c.items,p=>number(p.value)+'%');
  }
  function ranges(c){
    const limits=c.items.map(p=>{
      const vs=c.timeRows.filter(r=>r.name===p.name).map(r=>r.value);
      return {...p,min:Math.min(...vs),max:Math.max(...vs)};
    });
    const lo=Math.min(0,...limits.map(p=>p.min)),hi=Math.max(lo+1,...limits.map(p=>p.max));
    const x=v=>112+(v-lo)/(hi-lo)*300;
    return svg('最小值至最大值，圆点为期间均值',limits.map((p,i)=>{
      const y=23+i*40;
      return mark(c.groupAttr(p.index),p.name+' 样本范围 '+p.min+' 至 '+p.max+'，均值 '+c.units(p.value),
        rect(0,y-16,478,35,'transparent')+text(5,y+4,p.name)+stroke(x(p.min),y,x(p.max),y,'var(--graph-ink)',3)+
        stroke(x(p.min),y-5,x(p.min),y+5,'var(--graph-ink)')+stroke(x(p.max),y-5,x(p.max),y+5,'var(--graph-ink)')+
        `<circle cx="${x(p.value)}" cy="${y}" r="5" fill="var(--accent)" stroke="var(--text-1)"/>`+text(472,y+4,number(p.value),'end'));
    }).join('')+text(112,limits.length*40+14,number(lo))+text(412,limits.length*40+14,number(hi)+' '+c.spec.unit,'end'),limits.length*40+23);
  }
  function replayMeters(context){
    const max=Math.max(1,...context.items.map(item=>item.value));
    return '<div class="replay-meters">'+context.items.map(item=>
      `<button type="button" ${context.groupAttr(item.index)} style="--level:${100*item.value/max}%"><span>${item.name}</span><i aria-hidden="true"></i><b>${context.units(item.value)}</b></button>`
    ).join('')+'</div>';
  }
  function reelMeters(context){
    const max=Math.max(1,...context.items.map(item=>item.value));
    return '<div class="reel-meters">'+context.items.map(item=>
      `<button type="button" ${context.groupAttr(item.index)} style="--level:${100*item.value/max}%">
        <span class="reel-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span>${item.name}</span><b>${context.units(item.value)}</b><em aria-hidden="true"></em></button>`
    ).join('')+'</div>';
  }
  function swatches(context){
    const largest=Math.max(1,...context.items.map(item=>item.value));
    return '<div class="workshop-swatches">'+context.items.map(item=>
      `<button type="button" ${context.groupAttr(item.index)} style="--length:${100*item.value/largest}%">
        <i aria-hidden="true"></i><span>${item.name}</span><b>${context.units(item.value)}</b>
        <span class="workshop-stroke" aria-hidden="true"></span></button>`
    ).join('')+'</div>';
  }
  function ranked(c){
    const sorted=[...c.items].sort((a,b)=>b.value-a.value);
    const high=Math.max(1,...sorted.map(p=>p.value));
    if(c.spec.chart==='podium'){
      return `<div class="podium">${[sorted[1],sorted[0],...sorted.slice(2)].filter(Boolean).map(p=>`<button ${c.groupAttr(p.index)}><b>${number(p.value)}</b><i style="height:${108*p.value/high}px;background:${colors[p.index]}"></i><span>${p.name}</span></button>`).join('')}</div>`;
    }
    if(c.spec.chart==='duel'){
      return '<div class="arena-teams">'+c.items.map(team=>{
        const games=c.timeRows.filter(row=>row.name===team.name);
        const wins=games.reduce((sum,row)=>sum+row.count,0),played=games.reduce((sum,row)=>sum+row.base,0);
        return `<button ${c.groupAttr(team.index)} style="--signal:${colors[team.index]};--rate:${team.value}%"><span class="arena-name">${team.name}</span><strong>${number(team.value)}<small>%</small></strong><span class="arena-bar" aria-hidden="true"></span><span>${wins} 胜 / ${played} 局</span></button>`;
      }).join('')+'</div>';
    }
    return `<div class="analysis-list">${sorted.map((p,i)=>`<button ${c.groupAttr(p.index)}><em>${String(i+1).padStart(2,'0')}</em><span>${p.name}</span><strong>${c.units(p.value)}</strong></button>`).join('')}</div>`;
  }
  function grouped(c){
    const top=18,bottom=151,left=54,right=470;
    const high=Math.max(...c.rangeRows.map(r=>r.value),1);
    const slot=(right-left)/c.times.length,bar=slot*.77/c.groups.length;
    const y=value=>bottom-value/high*(bottom-top);
    const grid=[0,high/2,high].map(v=>stroke(left,y(v),right,y(v))+text(left-6,y(v)+4,number(v),'end')).join('');
    const columns=c.times.map((t,i)=>{
      const x=left+i*slot+slot*.115;
      const batch=c.rangeRows.filter(r=>r.time===t);
      const bars=batch.map(r=>{
        const group=c.groups.indexOf(r.name),bx=x+group*bar;
        return mark(`data-cell="${group}-${t}" aria-pressed="${group===c.state.group&&t===c.state.time}"`,
          r.name+' '+c.labels[t]+' '+c.units(r.value),
          rect(bx,y(r.value),bar*.9,Math.max(1,bottom-y(r.value)),colors[group]));
      }).join('');
      return bars+text(left+(i+.5)*slot,175,c.labels[t],'middle');
    }).join('');
    return svg('各媒体逐期提及量并列柱图',grid+columns,188)+legend(c,c.items,p=>c.units(p.value));
  }
  function schedule(c){
    const max=Math.max(1,...c.rangeRows.map(r=>r.value));
    return `<div class="shift-schedule" style="--periods:${c.times.length}"><span></span>${c.times.map(t=>'<small>'+c.labels[t]+'</small>').join('')}${c.items.map(p=>'<b>'+p.name+'</b>'+c.times.map(t=>{
      const value=c.spec.series[p.name][t];
      return `<button data-cell="${p.index}-${t}" aria-pressed="${c.state.time===t&&c.state.group===p.index}" aria-label="${p.name} ${c.labels[t]} ${c.units(value)}" style="--shift:${value/max*100}%">${value||'—'}</button>`;
    }).join('')).join('')}</div>`;
  }
  function lanes(c){
    return `<div class="work-lanes">${c.items.map(p=>`<button ${c.groupAttr(p.index)}><span>${p.name}</span><strong>${number(p.value)} 项</strong><div>${Array.from({length:p.value},()=>'<i></i>').join('')}</div></button>`).join('')}</div>`;
  }
  function targetBars(c){
    const deviation=c.spec.chart==='deviation';
    const axis=Math.max(1,...c.items.map(p=>Math.abs(p.value-100)));
    const high=Math.max(110,...c.items.map(p=>p.value));
    return c.items.map(p=>{
      const delta=p.value-100;
      const origin=deviation?50:10000/high,stop=deviation?50+49*delta/axis:100*p.value/high;
      const start=deviation?Math.min(origin,stop):0;
      const width=deviation?Math.abs(stop-origin):stop;
      return `<button class="cmp-row target-row" ${c.groupAttr(p.index)}><span>${p.name}</span><i class="cmp-track" style="--zero:${origin}%;--start:${start}%;--len:${width}%"><b></b></i><strong>${deviation?(delta>0?'+':'')+number(delta)+' pp':number(p.value)+'%'}</strong></button>`;
    }).join('');
  }
  function logs(c){
    const rows=[...c.timeRows].sort((a,b)=>b.time-a.time||b.value-a.value).slice(0,6);
    return `<div class="event-log">${rows.map(r=>`<button data-cell="${c.groups.indexOf(r.name)}-${r.time}" aria-pressed="${c.state.group===c.groups.indexOf(r.name)&&c.state.time===r.time}"><time>${c.labels[r.time]}</time><span>${r.name} 恢复</span><b>${c.units(r.value)}</b></button>`).join('')}</div>`+legend(c,c.items,p=>c.units(p.value));
  }
  function divisions({items,groupAttr,units}){
    const low=Math.min(0,...items.map(item=>item.value)),high=Math.max(0,...items.map(item=>item.value));
    const span=high-low||1,zero=-low/span*100;
    return '<div class="division-accounts">'+items.map(item=>
      `<button ${groupAttr(item.index)}><span>${item.name}</span><i style="--zero:${zero}%;--start:${zero+100*Math.min(0,item.value)/span}%;--length:${100*Math.abs(item.value)/span}%;--ink:${item.value<0?'var(--bad)':'var(--accent)'}"></i><strong>${units(item.value)}</strong></button>`
    ).join('')+'</div>';
  }
  function groupReadouts(context){
    const {items,groupAttr,spec,times,state}=context;
    const maximum=spec.chart==='links'?spec.quota*(state.time===null?times.length:1):Math.max(1,...items.map(item=>item.value));
    return `<div class="group-readouts">${items.map(item=>
      `<button ${groupAttr(item.index)} style="--level:${100*item.value/maximum}%"><span>${item.name}</span><i aria-hidden="true"></i><strong>${number(item.value)} <small>${spec.unit}</small></strong></button>`
    ).join('')}</div>`;
  }
  const forms={shelf:groupReadouts,links:groupReadouts,courses:groupReadouts,channels:ranked,teamsList:groupReadouts,grouped,pie:partition,donut:partition,treemap:partition,spending,samples,harvest,radar,waterfall,latencyStages,sankey,funnel,liquid,tracks:ranked,programmes:ranked,divisions,
    replayMeters,reelMeters,swatches,nodes:groupReadouts,frequencies:ranked,commands:groupReadouts,levels:groupReadouts,profitCenters:ranked,
    range:ranges,podium:ranked,duel:ranked,ranking:ranked,schedule,lanes,bullet:targetBars,deviation:targetBars,logs};
  const descriptions={
    reelMeters:['单元入场对比','胶片条格按同期入场人次伸展，选择单元查看走势'],
    replayMeters:['节目点播对比','条长表示同期点播量，选择节目可查看走势'],
    swatches:['品类交付清单','点选色样可核对该品类的交付记录'],
    nodes:['节点作业量','按节点比较完成作业数'],frequencies:['频道收听榜','按累计收听时长排序'],
    commands:['工具使用量','选择操作查看逐日调用'],levels:['关卡通关记录','方格条按同期通关次数等比绘制'],
    profitCenters:['事业部利润贡献','按同期经营利润排序'],
    shelf:['栏目借阅量','色柱按同期借阅量等比绘制'],links:['仪器回传','满格为每台仪器同期的计划帧数'],
    courses:['分组完成次数','选择分组查看完成记录'],channels:['发行渠道清单','按同期发行册数降序排列'],
    teamsList:['团队交付量','各团队同期完成任务数'],
    tracks:['循环播放排行','点选单曲查看播放趋势'],programmes:['节目收视排行','点选节目查看每日收视份额'],
    divisions:['分部损益','零线左侧为亏损，右侧为盈利'],
    harvest:['作物采收量','选择作物查看每周变化'],
    latencyStages:['链路耗时分解','按调用顺序累加日均值，点选环节查看走势'],
    samples:['品类订单对比','选择品类查看月度走势与明细'],
    spending:['游客消费构成','选择类别查看对应趋势和明细'],
    grouped:['媒体提及量跟踪','同一期并列各媒体，选择柱体核查来源与期间'],
    sankey:['激活流向','带宽为注册人数，按七日内是否激活分流'],funnel:['激活到付费漏斗','阶段人数来自同一批用户；下方为渠道付费率'],
    waterfall:['阶段耗时分解','横向依次累加各环节样本均值'],liquid:['区域负载水位','水面高度表示占用核时占可用核时的百分比'],
    radar:['模块覆盖轮廓','期初与所选范围的加权覆盖率对照'],pie:['客流构成','扇形面积表示各展厅入场量占比'],
    donut:['构成分布','圆环按所选期间的贡献量划分'],treemap:['贡献面积图','矩形面积与所选期间的合计值成比例'],
    range:['样本范围与均值','横线为样本最小至最大值，圆点为均值'],logs:['恢复事件记录','按最新日期排列，点记录核查服务与时间'],
    deviation:['相对预算偏差','中线为预算；两侧表示执行率低于或高于预算的百分点'],bullet:['业务线目标进度','纵向刻度为 100% 目标'],
    duel:['战队胜率对阵','按各队参赛局数加权'],lanes:['任务状态泳道','每条短线代表一个期末未完任务'],
    podium:['数量排名','柱高表示实际数量'],ranking:['分类榜单','按所选统计口径降序排列'],
    schedule:['施工工序排期','横向读周次，色条长度表示工时，空档表示无投入']
  };
  return {forms,descriptions,buildStages,svg,text,mark,rect,stroke,colors};
})();
