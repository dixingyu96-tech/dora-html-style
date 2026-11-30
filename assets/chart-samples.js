// These independent datasets exercise each series supported by the bundled full build.
const ChartSamples = (() => {
  const types={line:'折线图',bar:'柱形图',pie:'饼图',scatter:'散点图',effectScatter:'涟漪散点图',radar:'雷达图',heatmap:'热力图',sankey:'桑基图',funnel:'漏斗图',gauge:'仪表盘',treemap:'矩形树图',sunburst:'旭日图',tree:'树图',graph:'关系图',chord:'和弦图',boxplot:'箱线图',candlestick:'K 线图',parallel:'平行坐标',pictorialBar:'象形柱图',themeRiver:'主题河流图',map:'地图',lines:'线路图',custom:'自定义系列'};
  const months=['一月','二月','三月','四月','五月','六月'];
  const product=['标准版','专业版','团队版'];
  const values=[24,31,28,42,39,48];
  const costs=[14,16,19,21,22,24];
  const shares=product.map((name,i)=>({name,value:[54,32,14][i]}));
  const hierarchy={name:'全部订单',children:[{name:'线上',children:[{name:'官网',value:42},{name:'应用',value:23}]},{name:'线下',children:[{name:'门店',value:25},{name:'展会',value:10}]}]};
  const nodes=['北仓','东仓','南仓'].map(name=>({name}));
  const links=[[0,1,32],[0,2,18],[1,2,24]].map(([s,t,value])=>({source:nodes[s].name,target:nodes[t].name,value}));
  const coordinates=[[.5,1.5],[1.5,1.1],[.6,.5]];
  const regions=[[[0,1],[1.1,1],[1.1,2],[0,2],[0,1]],[[1.1,0],[2,0],[2,2],[1.1,2],[1.1,0]],[[0,0],[1.1,0],[1.1,1],[0,1],[0,0]]];
  function option(type,t){
    const ink=t['text-1'],labels={color:ink};
    const cart=(xAxis,yAxis,series)=>({grid:ChartView.grid,xAxis,yAxis,series});
    const monthsAxis={type:'category',data:months},countAxis={type:'value',name:'订单（单）'};
    const series=(type,data,extra={})=>[{type,data,...extra}];
    switch(type){
      case 'line':case 'bar':case 'pictorialBar':
        return ['月度订单量（单）',cart(monthsAxis,countAxis,series(type,values,{name:'订单',barMaxWidth:45,...(type==='pictorialBar'?{symbol:'roundRect',symbolRepeat:true,symbolSize:[18,5],symbolMargin:2}:{})}))];
      case 'scatter':case 'effectScatter':
        return ['每个点代表一周，横轴为投放费用（万元），纵轴为新增订单（单）',cart({type:'value',name:'万元' },countAxis,series(type,values.map((v,i)=>[costs[i],v]),{symbolSize:13,showEffectOn:'emphasis'}))];
      case 'pie':return ['三个版本的订单构成（单）',{series:series(type,shares,{radius:['35%','62%'],label:{...labels,formatter:'{b}'},tooltip:{formatter:'{b} · {c} 单'}})}];
      case 'radar':return ['两个季度的服务评分，各维度满分 100 分',{legend:{bottom:0},radar:{radius:'61%',indicator:['响应','稳定','服务','体验','交付'].map(name=>({name,max:100}))},series:series(type,[{name:'第一季度',value:[72,86,67,82,75]},{name:'第二季度',value:[86,89,80,78,89]}])}];
      case 'heatmap':return ['三个版本各月的订单强度（单）',{...cart(monthsAxis,{type:'category',data:product},series(type,values.flatMap((v,i)=>product.map((_,j)=>[i,j,Math.round(v*(1-j*.23))])),{label:{show:true,color:ink}})),visualMap:{show:false,min:0,max:50,inRange:{color:[t['bg-soft'],echarts.color.lerp(.45,[t['bg-soft'],t.accent]) ]}}}];
      case 'sankey':case 'chord':case 'graph':{
        const config={links,label:{show:true,...labels},emphasis:{focus:'adjacency'},lineStyle:{color:'source',opacity:.5}};
        if(type==='graph')Object.assign(config,{layout:'circular',symbolSize:34,edgeSymbol:['none','arrow'],label:{position:'bottom',show:true,...labels}});
        if(type==='sankey')Object.assign(config,{left:'9%',right:'17%',top:25,bottom:25});
        if(type==='chord')config.radius=['43%','65%'];
        return ['仓库间调拨批次，连线表示调拨方向',{series:series(type,nodes,config)}];
      }
      case 'funnel':return ['同一批用户从访问到付费的留存人数',{series:series(type,[{name:'访问',value:1200},{name:'注册',value:660},{name:'付费',value:264}],{top:15,bottom:15,left:'6%',width:'66%',minSize:'0%',max:1200,label:{position:'right',...labels}})}];
      case 'gauge':return ['设备正常运行时间占比',{series:series(type,[{value:92,name:'可用率'}],{radius:'80%',progress:{show:true,width:12},axisLine:{lineStyle:{width:12}},axisLabel:{color:ink},title:{color:ink},detail:{formatter:'{value}%',color:ink,fontSize:24}})}];
      case 'tree':return ['订单渠道及其下属来源',{series:series(type,[hierarchy],{left:'11%',right:'20%',top:10,bottom:10,symbolSize:9,label:{...labels,position:'top'},leaves:{label:{position:'right',...labels}}})}];
      case 'treemap':case 'sunburst':return ['订单按渠道及来源分解（单）',{series:series(type,hierarchy.children,{radius:['12%','85%'],label:{show:true,color:'#111',backgroundColor:'#ffffffdc',padding:3},breadcrumb:{show:false},roam:false,nodeClick:false})}];
      case 'boxplot':return ['四周交付时长分布（天），箱体为四分位距',{...cart({type:'category',data:['第一周','第二周','第三周','第四周']},{type:'value',name:'天'},series(type,[[2,3,4,5,8],[1,3,5,6,9],[2,4,5,7,10],[1,2,3,5,7]]))}];
      case 'candlestick':return ['月度价格区间（元），每根 K 线包含开盘、收盘、最低和最高价',cart(monthsAxis,{type:'value',scale:true,name:'元'},series(type,[[23,26,21,28],[26,24,22,30],[24,29,23,31],[29,32,28,35],[32,30,26,34],[30,36,28,38]],{itemStyle:{color:t.good,color0:t.bad,borderColor:t.good,borderColor0:t.bad}}))];
      case 'parallel':return ['三家门店的多维表现，每条线代表一家门店',{parallel:{left:'12%',right:'12%',bottom:24},parallelAxis:['订单（单）','利润（万）','满意度（分）'].map((name,dim)=>({dim,name,nameTextStyle:labels,axisLabel:labels})),series:series(type,[[52,24,85],[36,20,92],[71,31,78]])}];
      case 'themeRiver':return ['标准版和专业版的订单量随月份变化（单）',{singleAxis:{type:'time',left:45,right:28,axisLabel:{color:ink,formatter:'{M}月'}},series:series(type,values.flatMap((v,i)=>[[Date.UTC(2026,i,1),v,'标准版'],[Date.UTC(2026,i,1),costs[i],'专业版']]),{label:{show:false}})}];
      case 'lines':case 'map':{
        if(!echarts.getMap('atlas-plan'))echarts.registerMap('atlas-plan',{type:'FeatureCollection',features:regions.map((coords,i)=>({type:'Feature',properties:{name:nodes[i].name},geometry:{type:'Polygon',coordinates:[coords]}}))});
        const geo={map:'atlas-plan',aspectScale:1,roam:true,label:{show:true,...labels},itemStyle:{borderColor:t['text-2'],areaColor:t['bg-soft']},emphasis:{label:labels,itemStyle:{areaColor:t['accent-2']}}};
        if(type==='map')return ['示意分区的库存（件），可缩放查看仓区',{series:series(type,nodes.map((n,i)=>({...n,value:[340,210,165][i]})),geo),visualMap:{show:false,min:0,max:400,inRange:{color:[t['bg-soft'],t.accent]}}}];
        return ['示意园区的仓间运输路线，箭头指向收货仓',{geo,series:series(type,[[0,1],[0,2],[1,2]].map(([a,b])=>({name:nodes[a].name+' → '+nodes[b].name,coords:[coordinates[a],coordinates[b]]})),{coordinateSystem:'geo',symbol:['circle','arrow'],symbolSize:9,lineStyle:{color:t.accent,width:3,curveness:.12}})}];
      }
      case 'custom':return ['三项工单的处理时间区间（小时）',cart({type:'value',name:'小时',max:12},{type:'category',data:['入库','分拣','复核']},series(type,[[0,1,5],[1,4,9],[2,8,11]],{encode:{x:[1,2],y:0},renderItem(params,api){const a=api.coord([api.value(1),api.value(0)]),b=api.coord([api.value(2),api.value(0)]);return {type:'rect',shape:{x:a[0],y:a[1]-8,width:b[0]-a[0],height:16,r:4},style:{fill:t.accent}}}}))];
    }
  }
  return {types,option};
})();
