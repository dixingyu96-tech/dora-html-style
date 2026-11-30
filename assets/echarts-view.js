// The complete Apache ECharts build is bundled alongside the site for offline use.
const ChartView = (() => {
  const registered=new Set();
  function seriesPalette(theme){
    const tokens=theme.t;
    return [tokens.accent,tokens['accent-2'],tokens['accent-3'],tokens['text-2'],tokens.good,tokens.bad];
  }
  function register(theme){
    if(registered.has(theme.id))return;
    const t=theme.t, ink=t['text-1'], muted=t['text-2'];
    const axis={axisLine:{lineStyle:{color:muted}},axisLabel:{color:muted,hideOverlap:true},splitLine:{lineStyle:{color:t.border}},nameTextStyle:{color:muted}};
    echarts.registerTheme(theme.id,{
      color:seriesPalette(theme),
      textStyle:{color:ink,fontFamily:t['font-sans'].replace(/'/g,'')},
      title:{textStyle:{color:ink}},legend:{textStyle:{color:ink}},
      categoryAxis:axis,valueAxis:axis,timeAxis:axis,logAxis:axis,
      tooltip:{backgroundColor:t.bg,borderColor:t['border-strong'],textStyle:{color:ink}},
      graph:{color:[t.accent,t['accent-2'],t['accent-3']]},
      visualMap:{textStyle:{color:ink}},radar:{axisName:{color:ink},splitLine:{lineStyle:{color:muted}},splitArea:{show:false}}
    });
    registered.add(theme.id);
  }
  function draw(el,theme,option,click){
    register(theme);
    const chart=echarts.init(el,theme.id,{renderer:'svg'});
    chart.setOption({animation:false,aria:{enabled:true},tooltip:{trigger:'item',confine:true,renderMode:'richText'},...option});
    if(click)chart.on('click',click);
    const observer=new ResizeObserver(()=>{if(el.clientWidth&&el.clientHeight)chart.resize()});
    observer.observe(el);
    return ()=>{observer.disconnect();chart.dispose()};
  }
  const grid={left:6,right:16,top:28,bottom:8,outerBoundsMode:'same',outerBoundsContain:'all'};
  function timeline(c){
    const {spec,points,labels,groupRows,outcome}=c;
    const type=spec.trend;
    if(c.theme.id==='vintage-analog-retro-film'){
      const focus=c.state.time??points.at(-1).time;
      return {grid:{...grid,top:31},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:3,splitLine:{lineStyle:{color:'#776b5b',type:'dashed'}}},
        series:[{name:spec.metric,type:'line',symbol:'circle',lineStyle:{color:'#cb9965',width:3},
          areaStyle:{color:'#cb9965',opacity:.14},data:points.map(point=>({value:point.value,symbolSize:point.time===focus?11:7,
            itemStyle:{color:point.time===focus?'#fff4d9':'#cb9965',borderColor:'#cb9965',borderWidth:2},
            label:{show:point.time===focus,position:'top',color:'#fff4d9'}}))}]};
    }
    if(c.theme.id==='chromatic-aberration-rgb-split'){
      const focus=c.state.time??points.at(-1).time;
      return {grid:{...grid,top:32},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:3,splitLine:{lineStyle:{color:'#394154',type:'dashed'}}},
        series:[{name:spec.metric,type:'line',symbol:'circle',lineStyle:{width:2.5,color:'#52e3ed'},
          areaStyle:{color:'#52e3ed',opacity:.07},data:points.map(point=>({value:point.value,
            symbolSize:point.time===focus?9:5,itemStyle:{color:point.time===focus?'#fff':'#52e3ed'},
            label:{show:point.time===focus,position:'top',color:'#f4f7fb'}}))}]};
    }
    if(c.theme.id==='anti-polish-raw-aesthetic'){
      return {grid:{...grid,top:25},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:3,splitLine:{lineStyle:{color:'#c9c2b4',type:'dashed'}}},
        series:[{name:spec.metric,type:'line',symbol:'circle',lineStyle:{color:'#49463f',width:2.5},
          data:points.map(point=>({value:point.value,symbolSize:point.time===c.state.time?12:8,
            itemStyle:{color:point.time===c.state.time?'#986347':'#faf8f1',borderColor:'#49463f',borderWidth:2}}))}]};
    }
    if(c.theme.id==='gen-z-chaos-maximalism'){
      return {grid:{...grid,top:30},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:3,splitLine:{lineStyle:{type:'dashed',color:'#d2c7d3'}}},
        series:[{name:spec.metric,type:'line',symbol:'diamond',lineStyle:{width:4,color:'#633fc9'},
          itemStyle:{color:'#caff29',borderColor:'#201636',borderWidth:2},
          data:points.map(point=>({value:point.value,symbolSize:point.time===c.state.time?17:11}))}]};
    }
    if(c.theme.id==='signal'){
      const selected=c.state.time??points.at(-1).time;
      return {grid:{...grid,top:32},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:3,splitLine:{lineStyle:{color:'#40506b',type:'dotted'}}},
        series:[{name:spec.metric,type:'line',symbol:'circle',lineStyle:{color:'#c8a870',width:2},
          data:points.map(point=>({value:point.value,symbolSize:point.time===selected?10:5,itemStyle:{color:point.time===selected?'#f0ece3':'#c8a870'},
            label:{show:point.time===selected,position:'top',color:'#f0ece3',fontWeight:600}}))}]};
    }
    if(c.theme.id==='magazine-bold'){
      const focus=c.state.time??points.reduce((best,point)=>point.value>best.value?point:best).time;
      return {grid:{...grid,top:29},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',splitNumber:3,splitLine:{lineStyle:{color:'#d4cbb8'}}},
        series:[{name:spec.metric,type:'line',symbol:'circle',lineStyle:{width:3,color:c.theme.t['text-1']},
          itemStyle:{color:c.theme.t['text-1']},data:points.map(point=>point.time===focus?
            {value:point.value,symbolSize:11,itemStyle:{color:c.theme.t.accent},label:{show:true,position:'top',fontWeight:700,color:c.theme.t['text-1']}}:point.value)}]};
    }
    if(c.theme.id==='glassmorphism'){
      const accent=c.theme.t.accent;
      return {grid:{...grid,top:16,bottom:4},tooltip:{trigger:'axis',confine:true,valueFormatter:value=>value.toFixed(2)+'%'},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',min:0,max:100,interval:25,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:'#c3c8e622'}}},
        series:[{name:'七日激活率',type:'line',symbol:'circle',lineStyle:{width:3,color:accent},itemStyle:{color:accent},
          areaStyle:{color:{type:'linear',x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:'#7dd3fc50'},{offset:1,color:'#7dd3fc04'}]}},
          data:points.map(point=>({value:point.value,symbolSize:c.state.time===point.time?12:6}))}]};
    }
    if(c.theme.id==='organic-biophilic'){
      const palette=[c.theme.t.accent,c.theme.t['accent-2'],c.theme.t['accent-3']];
      const color=c.state.group===null?'#386544':palette[c.state.group];
      return {grid,tooltip:{trigger:'axis',confine:true},xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:3,splitLine:{lineStyle:{color:'#d8dfcf',type:'dashed'}}},
        series:[{name:spec.metric,type:'line',symbol:'circle',symbolSize:8,lineStyle:{width:3},itemStyle:{color},
          areaStyle:{color,opacity:.10},data:points.map(point=>({value:point.value,symbolSize:point.time===c.state.time?13:8}))}]};
    }
    if(type==='latency'){
      const slowest=c.groups.reduce((best,name)=>outcome(c.rangeRows.filter(row=>row.name===name))>
        outcome(c.rangeRows.filter(row=>row.name===best))?name:best);
      const stage=c.groups[c.state.group]||slowest;
      return {grid:{...grid,top:44},legend:{top:2,left:0,selectedMode:false},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',boundaryGap:false,data:c.times.map(time=>labels[time])},
        yAxis:{type:'value',min:0,splitNumber:4},
        series:[{name:'四段合计',type:'line',symbol:'circle',symbolSize:7,
          data:c.times.map(time=>c.groups.reduce((sum,name)=>sum+spec.series[name][time],0)),
          itemStyle:{color:c.theme.t.accent},lineStyle:{width:3},areaStyle:{opacity:.09}},
          {name:stage,type:'line',symbol:'diamond',symbolSize:8,data:c.times.map(time=>spec.series[stage][time]),
            itemStyle:{color:c.theme.t['accent-2']},lineStyle:{type:'dashed',width:2}}]};
    }
    if(c.theme.id==='midcentury'||c.theme.id==='flat-design'){
      const palette=c.theme.id==='flat-design'?['#087f64','#e39630','#3466a6']:[c.theme.t.accent,c.theme.t['accent-2'],c.theme.t['accent-3']];
      const series=c.groups.flatMap((name,index)=>c.state.group!==null&&c.state.group!==index?[]:
        [{name,type:'bar',stack:'orders',barMaxWidth:52,itemStyle:{color:palette[index]},
          data:points.map(point=>spec.series[name][point.time])}]);
      return {grid:{...grid,top:38},legend:{top:0,right:0,selectedMode:false},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(point=>labels[point.time]),axisTick:{show:false}},
        yAxis:{type:'value',name:spec.unit,splitNumber:4},series};
    }
    if(type==='teams'){
      const series=c.groups.flatMap((name,index)=>{
        if(c.state.group!==null&&index!==c.state.group)return [];
        const color=index===0?c.theme.t.accent:c.theme.t['accent-2'];
        return [{name,type:'line',symbol:index===0?'circle':'diamond',symbolSize:9,itemStyle:{color},
          data:c.times.map(time=>outcome(groupRows.filter(row=>row.time===time&&row.name===name)))}];
      });
      series[0].markLine={silent:true,symbol:'none',label:{show:false},lineStyle:{color:c.theme.t.warn,type:'dashed'},data:[{yAxis:50}]};
      return {grid:{...grid,top:40},legend:{top:0,selectedMode:false},tooltip:{trigger:'axis',confine:true},
        xAxis:{type:'category',data:points.map(p=>labels[p.time])},yAxis:{type:'value',min:0,max:100,axisLabel:{formatter:'{value}%'}},series};
    }
    let total=0;
    const values=points.map(p=>type==='cumulative'?(total+=p.value):p.value);
    const bars=['columns','combo'].includes(type);
    const series=[{name:spec.metric,type:bars?'bar':'line',data:values,barMaxWidth:42,
      symbolSize:8,step:type==='steps'?'end':false,
      areaStyle:['area','cumulative'].includes(type)?{opacity:.17}:undefined}];
    if(c.theme.id==='gruvbox-dark')series[0].itemStyle={color:c.theme.t.good};
    if(c.theme.id==='swiss-grid'){
      const chart=series[0];
      chart.itemStyle={color:c.theme.t.accent};
      chart.label={show:true,position:'top',color:'#222',fontWeight:600};
      chart.data=points.map(p=>({value:p.value,itemStyle:p.time===c.state.time?{borderColor:c.theme.t['text-1'],borderWidth:2}:undefined}));
      return {grid:{...grid,top:32},xAxis:{type:'category',data:points.map(p=>labels[p.time]),axisTick:{show:false}},
        yAxis:{type:'value',splitNumber:4,splitLine:{lineStyle:{color:'#ddd'}}},series};
    }
    if(c.theme.id==='sunset-warm'){
      series[0].lineStyle={color:c.theme.t.accent,width:3};
      series[0].areaStyle={opacity:1,color:{type:'linear',x:0,y:0,x2:0,y2:1,colorStops:[
        {offset:0,color:'#e36a2d60'},{offset:1,color:'#f2a34108'}]}};
    }
    if(type==='forecast'){
      const last=values.at(-1);
      const changes=values.slice(1).map((value,i)=>value-values[i]);
      const average=(last-values[0])/changes.length;
      const future=(increment)=>[...values.slice(1).map(()=>null),last,...[1,2].map(step=>Math.max(0,Math.round(last+step*increment)))];
      const low=future(Math.min(...changes)),high=future(Math.max(...changes));
      const band={type:'line',stack:'range',symbol:'none',lineStyle:{opacity:0},tooltip:{show:false},silent:true};
      series.push({...band,name:'区间下沿',data:low,areaStyle:{opacity:0}},
        {...band,name:'历史波动范围',data:high.map((value,i)=>value===null?null:value-low[i]),areaStyle:{color:c.theme.t.accent,opacity:.17}},
        {name:'外推需求',type:'line',data:future(average),lineStyle:{type:'dashed'},symbol:'emptyCircle'});
      return {grid,tooltip:{trigger:'axis',confine:true},xAxis:{type:'category',data:[...points.map(p=>labels[p.time]),'第 7 周','第 8 周']},yAxis:{type:'value',name:spec.unit},series};
    }
    if(type==='combo')series.push({name:'近三期合并比率',type:'line',lineStyle:{type:'dashed'},data:points.map(p=>outcome(groupRows.filter(r=>r.time>=p.time-2&&r.time<=p.time)))});
    if(c.theme.id==='rainbow-gradient'||c.theme.id==='vaporwave'){
      const rainbow=c.theme.id==='rainbow-gradient';
      const gradient={type:'linear',x:0,y:0,x2:1,y2:0,colorStops:(rainbow?
        ['#bf2876','#dd6822','#26845b','#2674bd','#7056cb']:['#ff6ec7','#b68cff','#00f5ff']).map((color,index,palette)=>({offset:index/(palette.length-1),color}))};
      series[0].lineStyle={width:3,color:gradient};
      series[0].areaStyle={color:gradient,opacity:rainbow?.10:.17};
      series[0].itemStyle={color:rainbow?'#7041b2':'#ff8cd4'};
    }
    return {grid,tooltip:{trigger:'axis',confine:true,renderMode:'richText'},xAxis:{type:'category',data:points.map(p=>labels[p.time])},yAxis:{type:'value',name:spec.unit},series};
  }
  function activation(c){
    const destinations=['七日内激活','未激活'];
    const links=c.items.flatMap(p=>{
      const records=c.timeRows.filter(r=>r.name===p.name);
      const active=records.reduce((n,r)=>n+r.count,0),base=records.reduce((n,r)=>n+r.base,0);
      return [active,base-active].map((value,i)=>({source:p.name,target:destinations[i],value}));
    });
    return {series:[{type:'sankey',orient:'horizontal',left:6,right:8,top:12,bottom:12,nodeWidth:10,nodeGap:22,
      data:[...c.groups.map((name,index)=>({name,depth:0,itemStyle:{opacity:c.state.group===null||index===c.state.group?1:.45}})),...destinations.map(name=>({name,depth:1}))],
      links,levels:[{depth:0,label:{position:'right'}},{depth:1,label:{position:'left'}}],
      label:{color:c.theme.t['text-1'],backgroundColor:c.theme.t.bg,padding:[3,5],borderRadius:3},
      lineStyle:{color:'gradient',opacity:.44},emphasis:{focus:'adjacency'},draggable:false}]};
  }
  function business(c){
    const {spec,items,theme,rows,state}=c;
    const selected=items.filter(p=>state.group===null||p.index===state.group);
    const data=selected.map(p=>({name:p.name,value:p.value}));
    const caption=spec.metric+'（'+spec.unit+'）';
    if(spec.chart==='journey')return ['同批访客的报名转化', {series:[{type:'funnel',top:12,bottom:12,left:'8%',width:'65%',label:{position:'right',color:theme.t['text-1']},data:UxDetails.stages(c)}]}];
    if(spec.trend==='forecast'&&state.time===null)return ['历史需求与未来两周外推',timeline(c)];
    if(spec.chart==='sankey'){
      return ['注册人数按激活结果分流',activation({...c,groups:selected.map(p=>p.name),items:selected,timeRows:rows})];
    }
    if(spec.chart==='funnel'){
      const count=key=>rows.reduce((total,r)=>total+r[key],0);
      return ['同批用户由激活到七日内付费的人数',{series:[{type:'funnel',top:20,bottom:20,left:'6%',width:'64%',max:count('base'),label:{position:'right',color:theme.t['text-1']},data:[{name:'激活',value:count('base')},{name:'付费',value:count('count')}]}]}];
    }
    if(['pie','donut','share','treemap'].includes(spec.chart)){
      const type=spec.chart==='treemap'?'treemap':'pie';
      const style=type==='pie'?{radius:spec.chart==='pie'?'64%':['33%','62%'],label:{formatter:'{b}',color:theme.t['text-1']},tooltip:{formatter:'{b} · {c} '+spec.unit}}:{breadcrumb:{show:false},roam:false,nodeClick:false};
      return [caption+' · 分组构成',{series:[{type,data,...style}]}];
    }
    if(['grouped','heat','schedule'].includes(spec.chart)){
      const times=c.times.filter(i=>state.time===null||state.time===i);
      const periodAxis={type:'category',data:times.map(i=>c.labels[i])};
      if(spec.chart==='grouped'){
        return [caption+' · 各期分组对比',{grid,legend:{},xAxis:periodAxis,yAxis:{type:'value'},series:selected.map(p=>({name:p.name,type:'bar',data:times.map(t=>spec.series[p.name][t])}))}];
      }
      const cells=rows.map(r=>[times.indexOf(r.time),selected.findIndex(p=>p.name===r.name),r.value]);
      return [caption+' · 按期间与'+spec.dimension+'排列',{grid,xAxis:periodAxis,yAxis:{type:'category',data:selected.map(p=>p.name)},visualMap:{show:false,min:0,max:Math.max(1,...rows.map(r=>r.value)),inRange:{color:[theme.t['bg-soft'],echarts.color.lerp(.45,[theme.t['bg-soft'],theme.t.accent])] }},series:[{type:'heatmap',data:cells,label:{show:true,color:theme.t['text-1']}}]}];
    }
    if(spec.chart==='radar'&&selected.length>=3){
      return [caption+' · 各轴采用相同的百分比刻度',{radar:{radius:'58%',indicator:selected.map(p=>({name:p.name,max:100}))},series:[{type:'radar',data:[{name:spec.metric,value:selected.map(p=>p.value)}]}]}];
    }
    if(c.state.time===null&&['line','steps','combo','cumulative','area'].includes(spec.trend))return [caption+' · 期间走势',timeline(c)];
    return [caption+' · '+spec.dimension+'对比',{grid,xAxis:{type:'value'},yAxis:{type:'category',inverse:true,data:selected.map(p=>p.name)},series:[{type:'bar',name:spec.metric,data,barMaxWidth:40}]}];
  }
  return {draw,grid,timeline,activation,business,seriesPalette};
})();
