const DemoHeadings = (() => {
  const integratedFilters=new Set([
    'vintage-analog-retro-film',
    'chromatic-aberration-rgb-split',
    'anti-polish-raw-aesthetic',
    'gen-z-chaos-maximalism',
    'catppuccin-latte','arctic-cool','pitch-deck-vc','cartesian','signal',
    'pastel-geometry','hud-sci-fi-fui','neumorphism','brutalism','flat-design',
    'dark-mode-oled','retro-futurism','liquid-glass','pixel-art','executive-dashboard'
  ]);
  const editions={
    'swiss-grid':['销售统计 / 区域索引','grid'], 'swiss-modern':['履约统计 / 仓网索引','grid'],
    'terminal-green':['ops / incident.log','console'], 'soft-pastel':['门诊手记','petal'],
    'bauhaus':['基础造型 · 教学展图录','forms'], 'blueprint':['改造工程 / 工时测绘','draft'],
    'editorial-serif':['深度报道 · 阅读观察','press'], 'minimal-white':['结账研究','plain'],
    'tokyo-night':['性能观测','night'], 'midcentury':['经营分析','catalogue'],
    'glassmorphism':['产品工作区 / 激活概览','glass'], 'neo-brutalism':['增长实验 / 付费追踪','block'],
    'arctic-cool':['预算观测站','frost'], 'japanese-minimal':['茶事记','quiet'],
    'aurora':['新品发行 · 注册观察','light'], 'sharp-mono':['营收考核 / 目标对照','block'],
    'gruvbox-dark':['工程效能 · 构建分析','build'], 'catppuccin-latte':['迭代工作台 · 待办队列','workspace'],
    'dracula':['test / coverage','console'], 'magazine-bold':['封面故事 · 传播观察','magazine'],
    'memphis-pop':['联名现场','forms'], 'sunset-warm':['旅行观察 · 消费调查','sunset'],
    'nord':['集群遥测 / CPU','trace'], 'rainbow-gradient':['节庆报名处','light'],
    'solarized-light':['课程教务记录','ledger'], 'catppuccin-mocha':['review / queue','workspace'],
    'rose-pine':['创意交付 · 验收记录','press'], 'cyberpunk-neon':['NOVA / ECHO　联赛观测','arena'],
    'y2k-chrome':['新品货架 / 库存快照','chrome'], 'retro-tv':['收视调查 · 晚间节目档','screen'],
    'vaporwave':['循环播放 / 本周唱片','sleeve'], 'corporate-clean':['经营管理报表','ledger'],
    'academic-paper':['临床服务研究 · 观察结果','paper'], 'news-broadcast':['交通新闻 / 舆情简报','broadcast'],
    'pitch-deck-vc':['经营简报 / 资金使用','brief'], 'xiaohongshu-white':['创作笔记 · 收藏观察','note'],
    'engineering-whiteprint':['接口测绘 / 阶段计时','draft'], 'blue-professional':['经营月报 / 区域业绩','brief'],
    'monochrome':['经营账簿 / 费用科目','ledger'], 'cartesian':['试制研究 · 工序测量','draft'],
    'signal':['财务通讯 / 合同回款','press'], 'cobalt-grid':['资源台账 / 项目工时','draft'],
    'pastel-geometry':['校园借阅站','petal'], 'raw-grid':['编辑台 / 出版记录','block'],
    'editorial-forest':['自然展览 · 观众月志','press'], 'hud-sci-fi-fui':['天文台 / 遥测链路','hud']
  };
  const channels={
    2:'正念手记',19:'随访记录',4:'独立出版 / 发行档案',5:'虚拟展厅 · 导览台',6:'创意节 / 舞台现场',
    7:'夜班工作站 / render',8:'公共服务 · 办结记录',9:'创作工坊 / 作品档案',11:'电子音乐节 · 频道录音',
    12:'团队协作 / 交付清单',13:'录音控制台 / 棚时',14:'桌面工作区 · 工具使用',15:'互动放映室 / 分镜记录',
    16:'协作收件箱 / 审批回执',17:'无障碍阅读 · 馆藏借阅',18:'智能家居 · 执行回执',
    28:'仓网运营 / 履约台账',29:'场馆客流 / 时段矩阵',30:'经营委员会 · 利润简报',31:'边缘监控 / 采样日志',
    32:'门店分析 / 区域索引',33:'获客实验 / 渠道对照',34:'需求规划 / 预测窗口',35:'体验课 / 报名旅程',
    36:'现金日记账',37:'商机管道 / 阶段快照',39:'创作空间 / 资源分区',42:'社区花园 · 采收手记',
    43:'知识助手 / 回答采纳',46:'设计审阅 / 队列层级',47:'建筑开放周 · 预约名录',48:'海报放映 / 动态字样',
    49:'海岸档案 · 修复纪事',52:'街机记录 / 通关存档',55:'空间展览 · 展区导航',56:'数字报刊 · 阅读版',
    57:'潮流企划 / 分享现场',58:'生态样本 / 生境记录',59:'手作工坊 · 交付札记',60:'触感实验室 · 装置记录',
    61:'农场手册 · 出货单',62:'互动展览 / 观察镜',63:'座舱助手 · 语音回执',64:'家具样本室 · 材质档案',
    65:'新碟发行 / 试听记录',67:'现场影像 / 信号回看',68:'影展放映簿 · 场次记录',86:'团队工作区 / 文档协作',
    87:'商家后台 / 配送履约',88:'媒体工作区 / 导出队列',89:'设计工作区 / 审稿记录',90:'桌面资料库 / 归档'
  };
  function channel(demo){return channels[demo.skillEntry?.n]||editions[demo.id]?.[0]||demo.use}
  const reportLayouts={
    grid:'grid',draft:'draft',matrix:'draft',forecast:'draft',catalogue:'catalogue',night:'night',glass:'glass',
    press:'editorial',magazine:'magazine',paper:'editorial',sunset:'sunset',note:'editorial',
    quiet:'quiet',plain:'quiet',field:'quiet',conversation:'quiet',
    ledger:'ledger',account:'ledger',drill:'ledger',directory:'ledger',workspace:'ledger',
    console:'log',trace:'log',scope:'log',arcade:'log',hud:'hud',build:'build',
    forms:'poster',block:'poster',poster:'poster',broadcast:'poster',sequence:'sequence',screen:'sequence',
    compare:'comparison',brief:'brief',frost:'brief',arena:'arena'
  };
  function layout(theme,demo){
    if(theme.id==='vintage-analog-retro-film')return theme.id;
    if(theme.id==='chromatic-aberration-rgb-split')return theme.id;
    if(theme.id==='anti-polish-raw-aesthetic')return theme.id;
    if(theme.id==='gen-z-chaos-maximalism')return theme.id;
    if(['dark-mode-oled','retro-futurism','liquid-glass','pixel-art','executive-dashboard'].includes(theme.id))return theme.id;
    if(['neumorphism','brutalism','flat-design','pastel-geometry'].includes(theme.id))return theme.id;
    if(['rainbow-gradient','rose-pine','retro-tv','vaporwave','corporate-clean','catppuccin-latte','arctic-cool','pitch-deck-vc','cartesian','signal'].includes(demo.id))return demo.id;
    if(demo.id==='organic-biophilic')return 'garden';
    if(demo.id==='terminal-green')return 'terminal';
    const treatment=theme.presentation?.scene||editions[demo.id][1];
    return reportLayouts[treatment]||'gallery';
  }
  function header({spec,times,labels,state,points,groups,fmt},demo){
    const [section,mode]=editions[demo.id];
    if(demo.id==='signal'){
      const month=state.time??times.at(-1);
      const amount=points.find(point=>point.time===month).value;
      const names=state.group===null?groups:[groups[state.group]];
      const scope=state.group===null?'全部客户':groups[state.group];
      const prior=names.reduce((total,name)=>total+(spec.series[name][month-1]??0),0);
      const change=amount-prior;
      const comparison=month===0?'本月为样本起点。':change===0?'与上月持平。':`较上月${change>0?'增加':'减少'} ${fmt(Math.abs(change))} 万元。`;
      return `<header class="signal-mast">
        <div class="signal-imprint"><span>${spec.title}</span><small>2026 / ${String(month+1).padStart(2,'0')}　·　示例数据</small></div>
        <h2>${month+1} 月回款<span class="signal-comma">，</span><em>${fmt(amount)} 万元</em></h2>
        <p class="signal-lede">${scope}按银行到账日归集，${comparison}</p></header>`;
    }
    if(demo.id==='swiss-grid'||demo.id==='swiss-modern'){
      const interval=times.map(time=>String(time+1).padStart(2,'0'));
      return `<header class="dash-header swiss-mast"><div class="swiss-edition"><span>${section}</span><span>2026 · 示例数据</span></div>
        <h2>${spec.title}</h2><div class="swiss-dates" aria-label="统计区间 ${labels[times[0]]}至${labels[times.at(-1)]}"><span>${spec.period==='月'?'统计月份':'统计周次'}</span><strong>${interval[0]}–${interval.at(-1)}</strong></div>
        <p class="dash-description">${spec.concept}</p></header>`;
    }
    return '<header class="dash-header masthead" data-edition="'+mode+'"><div class="dash-heading"><small>'+section+' · 示例数据</small><h2>'+spec.title+'</h2></div><p class="dash-description">'+spec.concept+'</p></header>';
  }
  return {header,channel,layout,integratedFilters};
})();
