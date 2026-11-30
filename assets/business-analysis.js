const BusinessAnalysis = (() => {
  const rounded = value=>Number(value.toFixed(2));
  const total = (rows,key)=>rows.reduce((result,row)=>result+row[key],0);
  const legend={type:'scroll',bottom:0};
  const category=data=>({type:'category',data});
  const grid={...ChartView.grid,top:22,bottom:8};

  function breakdown(context,groups,rateNames){
    const {spec,outcome}=context;
    const names=groups.map(group=>group.name);
    const records=groups.map(group=>group.records);
    if(spec.mode==='rate'){
      return {
        title:spec.metric+'的分子与分母',description:rateNames.join(' / ')+'，分别按所选期间合计。',
        option:{grid:{...grid,bottom:32},legend,xAxis:{type:'value'},yAxis:category(names),
          series:['count','base'].map((key,index)=>({name:rateNames[index],type:'bar',data:records.map(batch=>total(batch,key)),barMaxWidth:16}))}
      };
    }
    if(spec.mode==='mean'||spec.mode==='median'){
      const values=groups.flatMap(group=>group.records.map(row=>({
        name:context.labels[row.time]+' · '+row.name,value:[rounded(row.value),group.name]
      })));
      return {
        title:spec.metric+'观测分布',description:'每个点是一条期间明细，横轴单位为'+spec.unit+'。同值点可能重合。',
        option:{grid,xAxis:{type:'value'},yAxis:category(names),
          series:[{type:'scatter',name:spec.metric,symbolSize:11,data:values,itemStyle:{opacity:.7}}]}
      };
    }
    const values=groups.map(group=>({name:group.name,value:rounded(outcome(group.records))}));
    const snapshot=spec.mode==='stock';
    const note=snapshot?'取所选末期快照':'按所选期间合计';
    if(values.some(item=>item.value<0)||!values.some(item=>item.value>0)){
      return {title:spec.metric+'分项净额',description:note+'，按正负方向显示，单位为'+spec.unit+'。',
        option:{grid,xAxis:{type:'value'},yAxis:category(names),series:[{type:'bar',name:spec.metric,data:values,barMaxWidth:22}]}};
    }
    return {title:(snapshot?'期末':'累计')+spec.metric+'构成',description:note+'，查看各'+spec.dimension+'占当前合计的比例。',
      option:{legend,series:[{name:spec.metric,type:'pie',center:['50%','43%'],radius:['35%','62%'],
        label:{show:false},tooltip:{formatter:'{b} · {c} '+spec.unit},data:values}]}};
  }

  function charts(context,all,rateNames){
    const {rows,spec,state,times,labels,outcome,theme}=context;
    const selectedTimes=times.filter(time=>state.time===null||time===state.time);
    const groups=context.groups.filter((name,index)=>state.group===null||state.group===index)
      .map(name=>({name,records:rows.filter(row=>row.name===name)}));
    const names=groups.map(group=>group.name);
    const ticks=selectedTimes.map(time=>labels[time]);
    const cells=rows.map(row=>[selectedTimes.indexOf(row.time),names.indexOf(row.name),rounded(row.value)]);
    const values=cells.map(cell=>cell[2]);
    const min=Math.min(...values),max=Math.max(...values);
    const matrix={
      title:spec.dimension+'与期间交叉分析',description:'色深表示'+spec.metric+'的高低，格内为实际值（'+spec.unit+'）。',
      option:{grid,xAxis:category(ticks),yAxis:category(names),
        visualMap:{show:false,min,max:max===min?min+1:max,inRange:{color:[theme.t.surface,echarts.color.lerp(.45,[theme.t.surface,theme.t.accent])]}},
        series:[{name:spec.metric,type:'heatmap',data:cells,label:{show:true,fontSize:10,color:theme.t['text-1'],formatter:item=>item.value[2]}}]}
    };
    const history=all.filter(row=>names.includes(row.name));
    const changes=selectedTimes.map(time=>{
      const before=history.filter(row=>row.time===time-1);
      return before.length?rounded(outcome(history.filter(row=>row.time===time))-outcome(before)):null;
    });
    const changeUnit=spec.unit==='%'?'个百分点':spec.unit;
    const movement={title:spec.metric+'逐期变化',description:'与上一'+spec.period+'相比的差额（'+changeUnit+'）。'+
        (changes.every(value=>value===null)?'所选期间缺少上期记录。':'首期无上期记录时留空。'),
      option:{grid,xAxis:category(ticks),yAxis:{type:'value'},
        series:[{type:'bar',name:'较上期变化（'+changeUnit+'）',barMaxWidth:34,data:changes}]}};
    const composition=breakdown(context,groups,rateNames);
    if(theme.id==='midcentury'||theme.id==='organic-biophilic'){
      const palette=[theme.t.accent,theme.t['accent-2'],theme.t['accent-3']];
      composition.option.color=names.map(name=>palette[context.groups.indexOf(name)]);
    }
    if(theme.id==='swiss-grid'){
      movement.option.yAxis.splitLine={lineStyle:{color:'#ddd'}};
    }
    return [composition,movement,matrix];
  }
  return {charts};
})();
