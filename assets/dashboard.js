// Rows are the source for the KPIs, charts, workflow insights and drill-down.
const Dashboard = (() => {
  const periods = {
    '月': ['1 月','2 月','3 月','4 月','5 月','6 月'],
    '周': ['第 1 周','第 2 周','第 3 周','第 4 周','第 5 周','第 6 周'],
    '日': ['6/01','6/02','6/03','6/04','6/05','6/06'],
    '时': ['10:00','11:00','12:00','13:00','14:00','15:00']
  };
  const ranges = {'月':'2026 年 1–6 月','周':'2026 年 5 月 4 日起 · 连续六周','日':'2026 年 6 月 1–6 日','时':'2026 年 6 月 1 日'};
  const rateColumns = {
    'glassmorphism':['激活人数','注册人数'], 'neo-brutalism':['付费人数','激活人数'],
    'arctic-cool':['实际支出（万元）','预算（万元）'], 'sharp-mono':['实际收入（万元）','目标（万元）'],
    'dracula':['覆盖行数','可执行行数'], 'nord':['占用核时','可用核时'],
    'cyberpunk-neon':['胜局数','参赛局数'], 'xiaohongshu-white':['收藏次数','阅读次数']
  };
  const metricPrefix = {sum:'累计',mean:'平均',median:'典型',stock:'',rate:''};
  const method = {sum:'期间合计',mean:'样本算术平均',median:'样本中位数',stock:'所选末期快照',rate:'分子合计 ÷ 分母合计'};
  const fmt = n => n.toLocaleString('zh-CN',{maximumFractionDigits:2});
  const sum = (rows,key) => rows.reduce((total,row)=>total+row[key],0);

  // Direction reflects the business metric. Utilization and inventory are descriptive without a target.
  const lowerIsBetter=new Set(['恢复耗时','候诊时长','完成耗时','采样耗时','步骤耗时','验收延误','售罄周期']);
  const higherIsBetter=new Set(['净销售额','激活率','付费率','目标达成率','行覆盖率','新增注册','分享次数','互动量','有效报名','胜率','经营利润','收藏率','候诊改善']);
  function sourceRows(spec,id){
    return Object.entries(spec.series).flatMap(([name,values],group)=> values.map((value,time)=>{
      if(spec.mode !== 'rate') return {name,time,value};
      const base = id==='cyberpunk-neon' ? 12 + (group+time)%4 :
        180 + 20*((group*3+time*2)%9);
      const count = Math.round(value*base/100);
      return {name,time,base,count,value:count/base*100};
    }));
  }
  function metric(rows,mode){
    if(mode==='rate') return 100*sum(rows,'count')/sum(rows,'base');
    if(mode==='mean') return sum(rows,'value')/rows.length;
    if(mode==='stock'){
      const last=Math.max(...rows.map(r=>r.time));
      return sum(rows.filter(r=>r.time===last),'value');
    }
    if(mode==='median'){
      const values=rows.map(r=>r.value).sort((a,b)=>a-b);
      const middle=Math.floor(values.length/2);
      return values.length%2 ? values[middle] : (values[middle-1]+values[middle])/2;
    }
    return sum(rows,'value');
  }
  function mount(root,componentsRoot,theme,demo=theme){
    const spec=dashboardCases[demo.id], groups=Object.keys(spec.series);
    const labels=spec.labels||periods[spec.period], all=sourceRows(spec,demo.id);
    const state={range:6,time:null,group:null,step:0,node:0,descending:false};
    const units=value=>fmt(value)+' '+spec.unit;
    const outcome=rows=>metric(rows,spec.mode);
    const showcase={component:'chart',chart:'business',step:0,node:0,audit:'all',sort:false};
    const cleanups=[];
    const release=()=>{while(cleanups.length)cleanups.pop()()};
    const checked=(a,b)=>String(a===b);
    const periodName={'周':'周度','月':'月度','日':'每日','时':'分时'}[spec.period];
    const scopeGroup=()=>groups[state.group]??'全部'+spec.dimension;
    const scopeTime=()=>state.time===null?'最近 '+state.range+' '+spec.period:labels[state.time];
    const groupAttr=i=>'data-group="'+i+'" aria-pressed="'+checked(i,state.group)+'"';
    const periodAttr=i=>'data-time="'+i+'" aria-pressed="'+checked(i,state.time)+'"';
    for(const panel of [root,componentsRoot]){
      panel.className='dash-workbench';
      panel.dataset.theme=theme.id;
      panel.dataset.chart=spec.chart;
      if(theme.material)panel.dataset.material=theme.material;
      if(theme.presentation)panel.dataset.scene=theme.presentation.scene;
      panel.dataset.family=theme.group;
      for(const [key,value] of Object.entries(theme.t))panel.style.setProperty('--'+key,value);
    }
    const library=document.createElement('div');
    library.className='component-library';
    componentsRoot.append(library);

    function trend(points){
      const {text,rect,mark,stroke}=AtlasCharts;
      const type=spec.trend;
      if(type==='calendar'){
        const high=Math.max(1,...points.map(p=>p.value));
        return '<div class="trend-calendar">'+points.map(p=>`<button ${periodAttr(p.time)} style="--tone:${Math.round(p.value/high*28)}%"><span>${labels[p.time]}</span><strong>${fmt(p.value)}</strong><small>${spec.unit}</small></button>`).join('')+'</div>';
      }
      const first=points[0],last=points.at(-1);
      const chartPoints=type==='slope'?[first,last]:points;
      const values=chartPoints.map(p=>p.value);
      const low=Math.min(0,...values),high=Math.max(1,...values);
      const y=v=>133-(v-low)/(high-low)*107;
      const x=i=>64+i*365/(values.length-1);
      const grid=[low,(high+low)/2,high].map(v=>stroke(51,y(v),454,y(v))+text(45,y(v)+4,fmt(v),'end')).join('');
      const lines=type==='slope'?stroke(x(0),y(first.value),x(1),y(last.value),'var(--graph-ink)',2):'';
      const marks=chartPoints.map((p,i)=>{
        const px=x(i),py=y(p.value),label=labels[p.time]+' · '+units(p.value);
        const stem=type==='lollipop'?stroke(px,y(0),px,py,'var(--graph-ink)',2):'';
        const printed=type==='slope'?text(px,py-8,fmt(p.value),'middle','axis-value'):'';
        return mark(periodAttr(p.time),label,rect(px-20,5,40,154,'transparent')+stem+`<circle class="dash-point" cx="${px}" cy="${py}" r="5"/>`+printed+text(px,156,labels[p.time],'middle'));
      }).join('');
      const dates=type==='slope'?'<div class="period-picks">'+points.map(p=>`<button ${periodAttr(p.time)}>${labels[p.time]}</button>`).join('')+'</div>':'';
      return `<svg class="dash-trend analysis-graphic" viewBox="0 0 480 166" role="group" aria-label="${spec.metric}，单位${spec.unit}">${grid}${lines}${marks}</svg>${dates}`;
    }
    function comparison(items,allowedTimes){
      if(spec.chart==='heat'){
        const max=Math.max(1,...items.flatMap(p=>spec.series[p.name].slice(-state.range)));
        const cells=items.map(p=>`<span>${p.name}</span>`+allowedTimes.map(i=>{
          const v=spec.series[p.name][i];
          return `<button data-cell="${p.index}-${i}" aria-pressed="${state.time===i&&state.group===p.index}" aria-label="${p.name} ${labels[i]} ${units(v)}" style="--level:${6+30*v/max}%">${fmt(v)}</button>`;
        }).join('')).join('');
        return `<div class="dash-heat" style="--cols:${allowedTimes.length}"><span></span>${allowedTimes.map(i=>'<small>'+labels[i]+'</small>').join('')}${cells}</div>`;
      }
      const sorted=[...items].sort((a,b)=>b.value-a.value);
      if(spec.chart==='share'){
        const total=sum(items,'value');
        const bands=items.map(p=>`<button class="share-segment series-${p.index}" style="flex:${p.value||0.001}" ${groupAttr(p.index)} aria-label="${p.name} 占比 ${fmt(100*p.value/total)}%"></button>`).join('');
        return `<div class="share-strip">${bands}</div><div class="share-legend">${sorted.map(p=>`<button ${groupAttr(p.index)}><i class="series-${p.index}"></i>${p.name}<strong>${fmt(100*p.value/total)}%</strong></button>`).join('')}</div>`;
      }
      const low=Math.min(0,...items.map(p=>p.value));
      const high=Math.max(1,...items.map(p=>p.value));
      const origin=-low/(high-low)*100;
      return sorted.map(p=>{
        const x=100*(p.value-low)/(high-low);
        return `<button class="cmp-row ${spec.chart==='dots'?'cmp-dot':''}" ${groupAttr(p.index)}><span>${p.name}</span><i class="cmp-track" style="--zero:${origin}%;--start:${Math.min(x,origin)}%;--len:${Math.abs(x-origin)}%;--point:${x}%"><b></b></i><strong>${fmt(p.value)}</strong></button>`;
      }).join('');
    }
    function render(){
      release();
      const times=labels.map((_,i)=>i).slice(-state.range);
      const rangeRows=all.filter(r=>times.includes(r.time));
      const groupRows=rangeRows.filter(r=>state.group===null||r.name===groups[state.group]);
      const timeRows=rangeRows.filter(r=>state.time===null||r.time===state.time);
      const rows=groupRows.filter(r=>state.time===null||r.time===state.time);
      const points=times.map(time=>({time,value:outcome(groupRows.filter(r=>r.time===time))}));
      const items=groups.map((name,index)=>({name,index,value:outcome(timeRows.filter(r=>r.name===name))}));
      const peak=points.reduce((a,b)=>a.value>b.value?a:b);
      const leader=items.reduce((a,b)=>a.value>b.value?a:b);
      const trendDelta=points.at(-1).value-points[0].value;
      const deltaUnit=spec.unit==='%'?'个百分点':spec.unit;
      const context=scopeTime()+' · '+scopeGroup();
      const chartHead=(name,sub)=>`<h3>${name}</h3><p class="dash-caption">${sub}</p>`;
      const desirability=lowerIsBetter.has(spec.metric)?-1:higherIsBetter.has(spec.metric)?1:0;
      const change=Math.sign(trendDelta)*desirability;
      const sentiment=change>0?'positive':change<0?'negative':'default';
      const verdict=change>0?'改善 · ':change<0?'走弱 · ':'';
      const readings=[
        [metricPrefix[spec.mode]+spec.metric,fmt(outcome(rows)),spec.unit,method[spec.mode]+' · '+scopeTime()],
        ['期末较期初',(trendDelta>0?'+':'')+fmt(trendDelta),deltaUnit,verdict+labels[times[0]]+' → '+labels[times.at(-1)]+' · '+scopeGroup()],
        [spec.dimension+'最高值',fmt(leader.value),spec.unit,leader.name+' · '+scopeTime()]
      ];
      const [label,value,unit,note]=readings[0];
      const compact=readings.slice(1).map(([name,n,u,detail],i)=>`<div data-sentiment="${i===0?sentiment:'default'}"><dt>${name}</dt><dd>${n} ${u}</dd><small>${detail}</small></div>`).join('');
      let summary;
      switch(spec.summary){
        case 'screenings':
          summary=`<h3>累计入场</h3><strong>${value}<small>人次</small></strong><span>${context}</span>`;
          break;
        case 'replays':
          summary=`<h3>累计点播</h3><strong>${value}<small>次</small></strong><span>${context}</span>`;
          break;
        case 'workshop':
          summary=`<h3>累计交付</h3><strong>${value}<small>件</small></strong><span>${context}</span>`;
          break;
        case 'shares':
          summary=`<span>${context}</span><h3>累计分享</h3><strong>${value}<small>次</small></strong>`;
          break;
        case 'batch':
          summary=`<span>${context}</span><h3>完成作业</h3><strong>${value}<small>项</small></strong><p>单小时峰值 ${units(peak.value)} · ${labels[peak.time]}</p>`;
          break;
        case 'airplay':
          summary=`<span>${context}</span><h3>累计收听</h3><strong>${value}<small>小时</small></strong><p>${labels[peak.time]} 收听最高，合计 ${units(peak.value)}。</p>`;
          break;
        case 'actions':
          summary=`<span>${context}</span><h3>工具调用</h3><strong>${value}<small>次</small></strong><p>平均每日 ${units(outcome(rows)/new Set(rows.map(row=>row.time)).size)}</p>`;
          break;
        case 'clears':
          summary=`<span>${context}</span><h3>累计通关</h3><strong>${value}<small>次</small></strong><p>单日最高纪录　${units(peak.value)}</p>`;
          break;
        case 'board': {
          const month=state.time??times.at(-1);
          const monthTotal=time=>sum(all.filter(row=>row.time===time&&(state.group===null||row.name===groups[state.group])),'value');
          const delta=monthTotal(month)-monthTotal(month-1);
          summary=`<div><span>期间经营利润</span><strong>${value}<small>万元</small></strong></div><div><span>${labels[month]}经营利润</span><strong>${fmt(monthTotal(month))}<small>万元</small></strong></div><div><span>${labels[month]}较上月</span><strong data-change="${month?Math.sign(delta):0}">${month?(delta>0?'+':'')+fmt(delta):'—'}<small>${month?'万元':'无上月样本'}</small></strong></div>`;
          break;
        }
        case 'library':
          summary=`<span>${context}</span><h3>累计借阅</h3><strong>${value}<small>册次</small></strong><p>单周最高 ${units(peak.value)}，出现在${labels[peak.time]}。</p>`;
          break;
        case 'telemetry': {
          const planned=rows.length*spec.quota;
          const percent=outcome(rows)/planned*100;
          summary=`<div class="reception-dial" style="--fill:${percent}%"><div><span>接收完成率</span><b>${fmt(percent)}%</b></div></div><div><span>${context}</span><h3>有效回传</h3><strong>${value}<small>帧</small></strong><p>计划 ${fmt(planned)} 帧 · 差额 ${fmt(planned-outcome(rows))} 帧</p></div>`;
          break;
        }
        case 'practice':
          summary=`<span>${context}</span><h3>${spec.metric}</h3><strong>${value}<small>${unit}</small></strong><p>平均每周 ${units(outcome(rows)/new Set(rows.map(row=>row.time)).size)}。</p>`;
          break;
        case 'edition':
          summary=`<span>${context}</span><h3>合计发行</h3><strong>${value}<small>册</small></strong><p>${labels[peak.time]}发行量最高，共 ${units(peak.value)}。</p>`;
          break;
        case 'delivery':
          summary=`<span>${context}</span><h3>已完成任务</h3><strong>${value}<small>项</small></strong><p>平均每周交付 ${units(outcome(rows)/new Set(rows.map(row=>row.time)).size)}。</p>`;
          break;
        case 'backlog': {
          const snapshot=state.time??times.at(-1);
          summary=`<span>${labels[snapshot]} · ${scopeGroup()}</span><h3>期末积压</h3><strong>${value}<small>项</small></strong><p>快照取自该周末，各任务按当时状态归类。</p>`;
          break;
        }
        case 'budget':
          summary=`<div><span>预算执行率</span><strong>${value}<small>%</small></strong></div><div><span>实际支出</span><strong>${fmt(sum(rows,'count'))}<small>万元</small></strong></div><div><span>同期预算</span><strong>${fmt(sum(rows,'base'))}<small>万元</small></strong></div>`;
          break;
        case 'burn': {
          const category=items[state.group]||leader;
          summary=`<span>${context}</span><h3>累计现金支出</h3><strong>${value}<small>万元</small></strong><p>${category.name}占同期全部现金支出的 <b>${fmt(category.value/sum(timeRows,'value')*100)}%</b>。</p>`;
          break;
        }
        case 'measurement':
          summary=`<span>${context}</span><h3>平均完成耗时</h3><strong>${value}<small>分钟</small></strong><p>共 ${rows.length} 次标准件计时，观测值介于 ${fmt(Math.min(...rows.map(row=>row.value)))} 至 ${fmt(Math.max(...rows.map(row=>row.value)))} 分钟。</p>`;
          break;
        case 'receipts':
          summary=`<h3>期间到账合计</h3><strong>${value}<small>万元</small></strong><p>${context} · 共 ${rows.length} 条记录</p>`;
          break;
        case 'festival':
          summary=`<span>${context}</span><h3>有效报名</h3><strong>${value}<small>人</small></strong><p>范围内单日最高为 ${units(peak.value)}，出现在 ${labels[peak.time]}。</p>`;
          break;
        case 'review': {
          const punctual=rows.filter(row=>row.value===0).length;
          summary=`<div><span>平均验收延误</span><strong>${value}<small>天</small></strong></div>
            <div><span>准时验收</span><strong>${punctual}<small>/ ${rows.length} 条记录</small></strong></div><p>${context}<br>提前或按时验收均计为零天延误。</p>`;
          break;
        }
        case 'broadcast':
          summary=`<span>${context}</span><h3>场均收视份额</h3><strong>${value}<small>%</small></strong><p>${rows.length} 场播出 · 按场次等权平均</p>`;
          break;
        case 'record': {
          const track=items[state.group]||leader;
          summary=`<span>${scopeTime()} · ${state.group===null?'循环播放榜首':'所选单曲'}</span><h3>${track.name}</h3><strong>${fmt(track.value)}<small>次循环播放</small></strong>`;
          break;
        }
        case 'profit': {
          const gain=sum(rows.filter(row=>row.value>0),'value'),loss=sum(rows.filter(row=>row.value<0),'value');
          summary=`<div><span>经营利润净额</span><strong>${value}<small>万元</small></strong></div><div><span>盈利记录合计</span><strong>${fmt(gain)}<small>万元</small></strong></div><div><span>亏损记录合计</span><strong>${fmt(loss)}<small>万元</small></strong></div>`;
          break;
        }
        case 'feature': {
          const story=items[state.group]||leader;
          const total=sum(timeRows,'value');
          const share=total?Math.round(1000*story.value/total)/10:0;
          summary=`<span>${scopeTime()} · ${state.group===null?'分享最多的报道':'所选报道'}</span><h3>《${story.name}》</h3>
            <strong>${fmt(story.value)}<small>次分享</small></strong><p>占同期全部报道分享量的 <b>${share}%</b>。</p>`;
          break;
        }
        case 'activation':
          summary=`<span>${context}</span><h3>七日激活率</h3><strong>${value}<small>%</small></strong>
            <dl><div><dt>已激活人数</dt><dd>${fmt(sum(rows,'count'))}</dd></div><div><dt>注册人数</dt><dd>${fmt(sum(rows,'base'))}</dd></div></dl>`;
          break;
        case 'harvest': {
          const weekCount=new Set(rows.map(row=>row.time)).size;
          summary=`<span>${scopeGroup()} · ${scopeTime()}</span><h3>采收总量</h3><strong>${value}<small>千克</small></strong>
            <dl><div><dt>平均每周</dt><dd>${units(outcome(rows)/weekCount)}</dd></div><div><dt>采收记录</dt><dd>${rows.length} 条</dd></div></dl>`;
          break;
        }
        case 'latency': {
          const total=items.reduce((sum,item)=>sum+item.value,0);
          const stage=items[state.group]||leader;
          summary=`<div><span>日均四段耗时合计</span><strong>${fmt(total)}<small>毫秒</small></strong><p>${scopeTime()} · 全部环节</p></div>
            <div><span>${state.group===null?'最慢环节':'所选环节'} · ${stage.name}</span><strong>${fmt(stage.value)}<small>毫秒</small></strong><p>同期日均采样耗时</p></div>
            <div><span>采样记录</span><strong>${rows.length}<small>条</small></strong><p>${context}</p></div>`;
          break;
        }
        case 'catalogue':
          summary=`<span>${context}</span><h3>成交订单</h3><strong>${value}<small> 单</small></strong><p>${peak.time+1} 月达到所选范围峰值，共 ${units(peak.value)}。</p>`;
          break;
        case 'match':
          summary=`<h3>赛况摘要</h3><p>${context}</p><dl><div><dt>综合胜率</dt><dd>${value}%</dd></div><div><dt>期末较期初</dt><dd>${readings[1][1]} <small>个百分点</small></dd></div></dl>`;
          break;
        case 'spending': {
          const category=items[state.group]||leader;
          const total=outcome(timeRows);
          const share=total?fmt(100*category.value/total):'0';
          summary=`<div><span>样本消费总额</span><strong>${fmt(total)} <small>元</small></strong><p>${scopeTime()} · 全部类别</p></div><div><span>${state.group===null?'最高支出类别':'所选消费类别'}</span><strong>${category.name}</strong><p>${units(category.value)}</p></div><div><span>${category.name}支出占比</span><strong>${share}<small>%</small></strong><p>占同期样本总额</p></div>`;
          break;
        }
        case 'cards':
          summary=readings.map(([name,n,u,detail],i)=>`<div class="dash-kpi" data-sentiment="${i===1?sentiment:'default'}"><span>${name}</span><strong>${n}<small>${u}</small></strong><em>${detail}</em></div>`).join('');
          break;
        case 'console':
          summary=`<dl class="readout">${readings.map(([name,n,u,detail],i)=>`<div data-sentiment="${i===1?sentiment:'default'}"><dt>${name}</dt><dd>${n} ${u}</dd><small>${detail}</small></div>`).join('')}</dl>`;
          break;
        case 'abstract': {
          const meanDifference=outcome(rows);
          const finding=meanDifference===0?'平均候诊时间持平':`候诊时间平均${meanDifference<0?'延长':'缩短'} <strong>${fmt(Math.abs(meanDifference))} 分钟</strong>`;
          summary=`<h3>结果摘要</h3><p>${scopeTime()}，${scopeGroup()}共 ${rows.length} 条观测，${finding}。</p><p class="paper-method">统计方法 · 对每条配对观测计算候诊时间差，再取算术平均。</p>`;
          break;
        }
        case 'statement':
          summary=`<p class="metric-sentence">${scopeTime()}，${scopeGroup()}的${label}为 <strong>${value}<small>${unit}</small></strong>。</p><p>${note}。其中${leader.name}的${spec.metric}最高，为 ${units(leader.value)}。</p>`;
          break;
        case 'inline':
          summary=`<div class="inline-metric"><span>${label}</span> <strong>${value}<small>${unit}</small></strong><small>${note}</small></div><dl class="readout">${compact}</dl>`;
          break;
        default:
          summary=`<div class="lead-metric"><span>${label}</span><strong>${value}<small>${unit}</small></strong><small>${note}</small></div><dl class="readout">${compact}</dl>`;
      }
      const kpis=`<section class="dash-kpis summary-${spec.summary}" aria-label="指标摘要">${summary}</section>`;
      const trendNotes={columns:'各期实绩',combo:'柱为当期，虚线为范围内最近三期的合并比率',cumulative:'从所选范围首期开始累计',slope:'首末两期对照，选择日期查看单期明细',calendar:'选择日期查看当日样本',steps:'逐期观测值',lollipop:'各期观测值',line:'选择数据点查看当期',area:'选择数据点查看当期'};
      trendNotes.forecast='实线为历史，虚线按首末期平均增量外推两周，阴影为历史单期增量最小值至最大值外推的范围';
      trendNotes.teams='黄虚线标出 50% 胜率';
      const nativeTrend=['latency','teams','forecast','columns','combo','line','area','steps','cumulative'].includes(spec.trend);
      const periodKeys='<div class="period-picks">'+points.map(p=>`<button ${periodAttr(p.time)}>${labels[p.time]}</button>`).join('')+'</div>';
      const timelineContent=nativeTrend?'<div class="ec-trend"></div>'+periodKeys:trend(points);
      const trendHeading=spec.trend==='latency'?chartHead('逐日耗时','四段合计与单个环节对照 · 毫秒'):
        chartHead(periodName+spec.metric+(spec.trend==='cumulative'?'累计走势':'趋势'),scopeGroup()+' · '+spec.unit+' · '+trendNotes[spec.trend]);
      const trendCard=`<section class="dash-card dash-timeline" id="db-trend" tabindex="-1">${trendHeading}${timelineContent}</section>`;
      const chartData={theme,points,groupRows,items,spec,state,rows,rangeRows,timeRows,groups,times,labels,outcome,units,groupAttr};
      const comparisonKind=({'vaporwave':'tracks','retro-tv':'programmes','corporate-clean':'divisions','organic-biophilic':'harvest','tokyo-night':'latencyStages','midcentury':'samples','sunset-warm':'spending'})[demo.id]||spec.chart;
      const comparisonForm=demo.id==='gruvbox-dark'?AtlasCharts.buildStages:AtlasCharts.forms[comparisonKind];
      const [compareTitle,compareNote]=AtlasCharts.descriptions[comparisonKind]||[
        spec.chart==='journey'?'体验课报名漏斗':spec.dimension+({heat:'时序矩阵',share:'贡献分布',bars:'对比',dots:'点图'}[spec.chart]),
        spec.chart==='journey'?'同批访客的访问、试听与报名人数':spec.chart==='heat'?'选择单元格查看当期明细':'选择'+spec.dimension+'查看关联数据'
      ];
      const integrated=['blueprint','catppuccin-mocha','news-broadcast'].includes(theme.id);
      const periodNavigation=integrated?'<div class="period-picks">'+times.map(t=>`<button ${periodAttr(t)}>${labels[t]}</button>`).join('')+'</div>':'';
      const chartContent=spec.chart==='journey'?UxDetails.journey(chartData):spec.chart==='sankey'?'<div class="ec-flow"></div><div class="source-keys">'+items.map(p=>`<button ${groupAttr(p.index)}>${p.name} <b>${units(p.value)}</b></button>`).join('')+'</div>':comparisonForm?comparisonForm(chartData):comparison(items,times);
      const compareCard=`<section class="dash-card dash-compare" id="db-compare" tabindex="-1">${chartHead(compareTitle,(spec.chart==='heat'||integrated?'最近 '+state.range+' '+spec.period:scopeTime())+' · '+spec.unit+' · '+compareNote)}<div class="dash-comparison">${chartContent}</div>${periodNavigation}</section>`;
      const insights=[`${scopeGroup()}在${labels[peak.time]}达到所选范围最高值 ${units(peak.value)}。`,
        `${scopeTime()}，${leader.name}的${spec.metric}最高，为 ${units(leader.value)}。`,
        `${context}有 ${rows.length} 条记录，按「${method[spec.mode]}」计算为 ${units(outcome(rows))}。`];
      const destinations=[integrated?'db-compare':'db-trend','db-compare','db-rows'],captions=['查看趋势','查看对比','查看明细'];
      const flowCard=`<section class="dash-card dash-process">${chartHead('业务流程','选择节点，查看这一步的数据与判断依据。')}<div class="dash-steps">${spec.steps.map(([name],i)=>`<button data-step="${i}" aria-pressed="${checked(i,state.step)}">${name}</button>`).join('<span aria-hidden="true">→</span>')}</div><p class="step-result" aria-live="polite">${spec.steps[state.step][1]}${insights[state.step]}</p><button class="dash-jump" data-jump="${destinations[state.step]}">${captions[state.step]} ↗</button></section>`;
      const names=rateColumns[demo.id], order=[...rows].sort((a,b)=>state.descending?b.value-a.value:a.time-b.time);
      const table=`<section class="dash-card dash-records" id="db-rows" tabindex="-1"><div class="record-head"><div>${chartHead('数据明细',context+' · 共 '+rows.length+' 条')}</div><button class="dash-action" data-sort aria-pressed="${state.descending}">${state.descending?'恢复时间排序':'按数值降序 ↓'}</button></div><div class="dash-table-scroll" tabindex="0" role="region" aria-label="可滚动的数据明细"><table><thead><tr><th>期间</th><th>${spec.dimension}</th>${names?names.map(n=>'<th>'+n+'</th>').join(''):''}<th>${spec.metric}（${spec.unit}）</th></tr></thead><tbody>${order.map(r=>`<tr><td><button class="record-period" data-cell="${groups.indexOf(r.name)}-${r.time}" aria-label="筛选${r.name}，${labels[r.time]}">${labels[r.time]}</button></td><td>${r.name}</td>${names?'<td>'+fmt(r.count)+'</td><td>'+fmt(r.base)+'</td>':''}<td>${fmt(r.value)}</td></tr>`).join('')}</tbody></table></div></section>`;
      const examples=theme.former?`<label>选择业务示例 <select id="case-picker">${[theme,theme.former].map(item=>`<option value="${item.id}" ${item===demo?'selected':''}>${dashboardCases[item.id].title}</option>`).join('')}</select></label>`:'';
      const dateRange=state.range===labels.length?ranges[spec.period]:labels[labels.length-state.range]+' 至 '+labels[labels.length-1];
      const rangeCaption=theme.id==='swiss-grid'?'':'<span>'+dateRange+'</span>';
      const controls=`<div class="dash-toolbar">${examples}<label>统计范围 <select data-range>${[6,3].map(n=>`<option value="${n}" ${state.range===n?'selected':''}>最近 ${n} ${spec.period}</option>`).join('')}</select></label>${rangeCaption}<span class="scope-choice" aria-live="polite">${context}</span>${state.group!==null||state.time!==null?'<button class="dash-action" data-clear>清除选择 ×</button>':''}</div>`;
      const contextData={...chartData,fmt,method:method[spec.mode],units,context,value:outcome(rows)};
      cleanups.push(ThemeComponents.mount(library,theme,contextData,showcase));
      const heading=theme.presentation?UxScenes.header(contextData,demo):{title:DemoHeadings.header(contextData,demo),choices:''};
      const focusPanel=theme.presentation?UxDetails.context(chartData):'';
      const parts={kpi:kpis,trend:trendCard,compare:compareCard,flow:flowCard,records:table,
        architecture:ThemeComponents.architecture(spec,method[spec.mode],state.node)};
      root.innerHTML='<div class="demo-content" data-report="'+DemoHeadings.layout(theme,demo)+'">'+heading.title+controls+heading.choices+focusPanel+DemoCompositions[theme.id](parts)+'</div>';
      if(DemoHeadings.integratedFilters.has(theme.id)){
        const masthead=root.querySelector('.demo-content > header');
        masthead.append(root.querySelector('.demo-content > .dash-toolbar'));
      }
      const analysis=BusinessAnalysis.charts(chartData,all,names);
      const recordsBlock=root.querySelector('.demo-content > .demo-column > :is(.dash-records,:has(.dash-records))');
      recordsBlock.insertAdjacentHTML('beforebegin','<div class="analysis-grid">'+analysis.map(chart=>
        '<section class="dash-card">'+chartHead(chart.title,context+' · '+chart.description)+'<div class="analysis-chart"></div></section>'
      ).join('')+'</div>');
      root.querySelectorAll('.analysis-chart').forEach((element,index)=>{
        cleanups.push(ChartView.draw(element,theme,analysis[index].option));
      });
      function activate(selector){
        root.querySelector(selector)?.dispatchEvent(new MouseEvent('click',{bubbles:true}));
      }
      const line=root.querySelector('.ec-trend');
      if(line)cleanups.push(ChartView.draw(line,theme,ChartView.timeline(chartData),p=>{
        if(p.componentType==='series'&&times[p.dataIndex]!==undefined)queueMicrotask(()=>activate('.period-picks [data-time="'+times[p.dataIndex]+'"]'));
      }));
      const flow=root.querySelector('.ec-flow');
      if(flow)cleanups.push(ChartView.draw(flow,theme,ChartView.activation(chartData),p=>{
        const group=groups.indexOf(p.data?.source||p.name);
        if(group>=0)queueMicrotask(()=>activate('.source-keys [data-group="'+group+'"]'));
      }));
    }
    function update(event){
      const el=event.target.closest('[data-node],[data-group],[data-time],[data-cell],[data-step],[data-jump],[data-sort],[data-clear],[data-range]');
      if(!el || (el.hasAttribute('data-range') && event.type!=='change'))return;
      const d=el.dataset;
      if('jump' in d){
        const target=root.querySelector('#'+d.jump);
        target.focus({preventScroll:true});target.scrollIntoView({block:'center'});return;
      }
      if('node' in d)state.node=Number(d.node);
      if('range' in d){state.range=Number(el.value);state.time=null;}
      if('group' in d){const i=Number(d.group);state.group=state.group===i?null:i;}
      if('time' in d){const i=Number(d.time);state.time=state.time===i?null:i;}
      if('cell' in d){
        const [g,t]=d.cell.split('-').map(Number),same=state.group===g&&state.time===t;
        state.group=same?null:g;state.time=same?null:t;
      }
      if('clear' in d){state.time=null;state.group=null;}
      if('step' in d)state.step=Number(d.step);
      if('sort' in d)state.descending=!state.descending;
      const attr=el.getAttributeNames().find(name=>name.startsWith('data-'));
      const selector='['+attr+'="'+el.getAttribute(attr)+'"]';
      const siblings=[...root.querySelectorAll(selector)];
      const position=siblings.indexOf(el);
      render();
      (root.querySelectorAll(selector)[position]||root.querySelector('[data-range]')).focus({preventScroll:true});
    }
    root.addEventListener('click',update);
    root.addEventListener('change',update);
    root.addEventListener('keydown',event=>{
      if(event.target.matches('svg g[role=button]')&&['Enter',' '].includes(event.key)){
        event.preventDefault();update(event);
      }
    });
    render();
    return release;
  }
  return {mount};
})();
