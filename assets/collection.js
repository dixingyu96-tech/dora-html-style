const themes = [
  {
    "id": "swiss-grid",
    "styleTags": ["极简"],
    "chartPalette": ["#D6001C","#111111","#505050","#777777","#949494"],
    "chartPaletteNote": "红色只强调主系列，其余系列用灰阶和不同点形区分。",
    "analysisScenario": "区域经营对标、设计机构项目复盘、跨团队绩效简报。适合把同口径指标放在统一基线上，快速读出排名与差距。",
    "overview": "瑞士网格与瑞士现代共用黑白网格、无衬线字和信号红。标题与图表可采用不对称分栏，文字和数字沿统一基线对齐",
    "direction": "设计行业展示、经营对标与运营汇报",
    "name": "瑞士网格",
    "group": "极简排版",
    "desc": "适合设计行业展示、经营对标与运营汇报。",
    "scenes": [
      "经营管理 · 区域销售对标",
      "渠道管理 · 渠道贡献比较",
      "绩效管理 · 目标进度"
    ],
    "rule": "粗体标题左对齐，粗黑横线划分栏目，细线分隔明细。用信号红突出主指标，其余序列使用灰阶；条形从同一基线起绘，表格数字按位对齐。",
    "t": {
      "bg": "#ffffff",
      "bg-soft": "#f4f4f4",
      "surface": "#ffffff",
      "surface-2": "#f4f4f4",
      "border": "#111111",
      "border-strong": "#111111",
      "text-1": "#111111",
      "text-2": "#444444",
      "text-3": "#888888",
      "accent": "#d6001c",
      "accent-2": "#111111",
      "accent-3": "#888888",
      "accent-ink": "#ffffff",
      "good": "#0f8a2f",
      "warn": "#d38a00",
      "bad": "#d6001c",
      "grad": "linear-gradient(135deg,#d6001c,#111)",
      "grad-soft": "linear-gradient(135deg,#f4f4f4,#fff)",
      "radius": "0",
      "radius-sm": "0",
      "radius-lg": "0",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','Helvetica Neue',Helvetica,'Noto Sans SC',sans-serif",
      "font-display": "'Inter','Helvetica Neue',Helvetica,sans-serif",
      "letter-tight": "-.04em"
    },
    "skillEntry": {
      "n": 1,
      "id": "swiss-grid",
      "name": "瑞士极简",
      "english": "Minimalism & Swiss Style",
      "skillId": "minimalism-and-swiss-style"
    },
    "former": {
      "id": "swiss-modern",
      "name": "瑞士现代",
      "english": "Swiss Modern",
      "group": "极简排版",
      "use": "几何排版",
      "overview": "黑白网格配红色几何强调，不对称布局仍保持精确对齐",
      "direction": "强调清晰层级、精确对照与几何秩序的展示",
      "desc": "适合强调清晰层级、精确对照与几何秩序的展示。",
      "rule": "标题左对齐，用粗黑横线分隔说明与指标。朱红色块突出首项指标，趋势用红线，比较用等高横条；表格靠细横线和等宽数字组织。",
      "scenes": [
        "物流履约 · 仓库出库",
        "生产调度 · 交付节奏",
        "运营管理 · 产能周报"
      ],
      "t": {
        "bg": "#ffffff",
        "surface": "#ffffff",
        "bg-soft": "#f2f2f2",
        "surface-2": "#f2f2f2",
        "border": "#b4b4b4",
        "border-strong": "#505050",
        "text-1": "#101010",
        "text-2": "#505050",
        "text-3": "#505050",
        "accent": "#be300f",
        "accent-2": "#343434",
        "accent-3": "#777777",
        "accent-ink": "#ffffff",
        "good": "#276345",
        "warn": "#875a16",
        "bad": "#993a40",
        "grad": "linear-gradient(135deg,#be300f,#343434)",
        "grad-soft": "#f2f2f2",
        "radius": "0px",
        "radius-sm": "0px",
        "radius-lg": "0px",
        "shadow": "none",
        "shadow-lg": "none",
        "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
        "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif"
      },
      "source": "frontend-slides",
      "skillEntry": {
        "n": 50,
        "id": "swiss-modern",
        "name": "瑞士现代主义 2.0",
        "english": "Swiss Modernism 2.0",
        "skillId": "swiss-modernism-2-0"
      }
    }
  },
  {
    "id": "terminal-green",
    "styleTags": ["科技","复古"],
    "chartPalette": ["#00FF88","#67FFD0","#B6FF6B","#48BD56","#A3CCB5"],
    "chartPaletteNote": "黑底保留荧光绿主轨，以偏青、偏黄和低饱和绿拉开通道，重合线辅以点划线。",
    "analysisScenario": "服务运维值班、构建日志分析、命令行工具使用监测。适合沿时间线追查异常，从状态读数下钻到事件记录。",
    "overview": "黑底、发光绿字和等宽排版还原命令行终端的观感",
    "direction": "命令行工具（CLI）、黑客文化与复古朋克主题",
    "name": "终端绿屏",
    "group": "科技暗色",
    "desc": "适合命令行工具（CLI）、黑客文化与复古朋克主题。",
    "scenes": [
      "系统运维 · 故障恢复",
      "云服务 · 服务可用性",
      "网络运维 · 告警排查"
    ],
    "rule": "用等宽字、命令行前缀和方括号状态。指标采用紧凑行距，折线使用细亮绿描边，轻微辉光仅作用于关键信号。",
    "t": {
      "bg": "#030a04",
      "bg-soft": "#041308",
      "surface": "#0a1b10",
      "surface-2": "#0d2614",
      "border": "rgba(0,255,120,.22)",
      "border-strong": "rgba(0,255,120,.42)",
      "text-1": "#8cff9a",
      "text-2": "#4bd17a",
      "text-3": "#2f8a4d",
      "accent": "#00ff88",
      "accent-2": "#67ffd0",
      "accent-3": "#b6ff6b",
      "accent-ink": "#0b1024",
      "good": "#00ff88",
      "warn": "#ffe066",
      "bad": "#ff6464",
      "grad": "linear-gradient(135deg,#00ff88,#67ffd0)",
      "grad-soft": "linear-gradient(135deg,#0a1b10,#0d2614)",
      "radius": "4px",
      "radius-sm": "2px",
      "radius-lg": "8px",
      "shadow": "0 0 30px rgba(0,255,136,.15)",
      "shadow-lg": "0 0 60px rgba(0,255,136,.28)",
      "font-sans": "'JetBrains Mono','IBM Plex Mono',monospace",
      "font-display": "'JetBrains Mono',monospace",
      "letter-tight": "-.01em"
    }
  },
  {
    "id": "soft-pastel",
    "styleTags": ["柔和","渐变"],
    "chartPalette": ["#BB527E","#5082B3","#BD8330","#8272AB","#48897B"],
    "chartPaletteNote": "沿用粉蓝杏的柔和关系；折线采用色板原色，面积填充使用同色低透明度。",
    "analysisScenario": "消费产品体验调研、门店服务等待分析、会员关怀。适合向非技术读者解释体验变化和人群差异。",
    "overview": "粉、蓝与奶油色柔和过渡，圆角卡片让产品亮点容易浏览",
    "direction": "面向消费者的产品发布和轻松话题",
    "name": "柔和马卡龙",
    "group": "柔和色彩",
    "desc": "适合面向消费者的产品发布和轻松话题。",
    "scenes": [
      "健康服务 · 门诊服务体验",
      "儿童教育 · 学习参与",
      "社区服务 · 服务反馈"
    ],
    "rule": "采用粉、蓝、杏色分区和宽松圆角卡片。用深梅色标注数值，在柔和底色上保留清晰层级。",
    "t": {
      "bg": "#fdf7fb",
      "bg-soft": "#fbeef3",
      "surface": "#ffffff",
      "surface-2": "#fdf0f5",
      "border": "rgba(120,70,110,.12)",
      "border-strong": "rgba(120,70,110,.22)",
      "text-1": "#3a1f33",
      "text-2": "#6b4d62",
      "text-3": "#a28a99",
      "accent": "#f49bb8",
      "accent-2": "#b5d5f0",
      "accent-3": "#f7d08a",
      "accent-ink": "#0b1024",
      "good": "#9dd9a3",
      "warn": "#f7d08a",
      "bad": "#ef9a9a",
      "grad": "linear-gradient(135deg,#f49bb8,#b5d5f0 55%,#c4a0e8)",
      "grad-soft": "linear-gradient(135deg,#fbeef3,#eaf4fc)",
      "radius": "24px",
      "radius-sm": "16px",
      "radius-lg": "32px",
      "shadow": "0 8px 28px rgba(244,155,184,.18)",
      "shadow-lg": "0 24px 70px rgba(181,213,240,.3)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "bauhaus",
    "styleTags": ["创意","复古"],
    "chartPalette": ["#D63C28","#214DAD","#DBAD18","#181818","#657880"],
    "chartPaletteNote": "红蓝黄承担主要几何色块，黑和蓝灰承接额外类别；黄柱在米白底上加深色轮廓。",
    "analysisScenario": "基础设计教学、艺术展览参与分析、创意课程作品评审。适合对照展区、媒材或课程群组的参与结构。",
    "overview": "圆、方形与红黄蓝三原色把信息组织成几何构成，能直观呈现形式、比例和对比",
    "direction": "设计分享、艺术史教学与产品美学展示",
    "name": "包豪斯",
    "group": "大胆几何",
    "desc": "适合设计分享、艺术史教学与产品美学展示。",
    "scenes": [
      "艺术教育 · 基础设计展",
      "创意设计 · 工作室项目展示",
      "艺术展览 · 观众参与"
    ],
    "rule": "用圆、半圆与矩形组织模块，采用黑色实线、直角卡片。红黄蓝区分数据系列，数字使用稳定的字重与间距。",
    "t": {
      "bg": "#f4efe3",
      "bg-soft": "#e8e2d1",
      "surface": "#ffffff",
      "surface-2": "#f4efe3",
      "border": "#111111",
      "border-strong": "#111111",
      "text-1": "#111111",
      "text-2": "#333333",
      "text-3": "#666666",
      "accent": "#e03c27",
      "accent-2": "#f4c430",
      "accent-3": "#1d4eaf",
      "accent-ink": "#000000",
      "good": "#1b8c3c",
      "warn": "#f4c430",
      "bad": "#e03c27",
      "grad": "linear-gradient(135deg,#e03c27 0 33%,#f4c430 33% 66%,#1d4eaf 66% 100%)",
      "grad-soft": "linear-gradient(135deg,#f4efe3,#e8e2d1)",
      "radius": "0",
      "radius-sm": "0",
      "radius-lg": "0",
      "shadow": "4px 4px 0 #111",
      "shadow-lg": "8px 8px 0 #111",
      "font-sans": "'Space Grotesk','Inter','Noto Sans SC',sans-serif",
      "font-display": "'Archivo Black',sans-serif",
      "letter-tight": "-.03em"
    }
  },
  {
    "id": "editorial-serif",
    "styleTags": ["极简","复古"],
    "chartPalette": ["#8A2A1C","#A8683E","#342B28","#547169","#7E7182"],
    "chartPaletteNote": "砖红先读，赭色、墨色与灰调辅色像纸面专色印刷，图例用短线配衬线图注。",
    "analysisScenario": "品牌内容复盘、深度报道阅读分析、出版选题评估。适合把编辑判断、读者数据与文字证据放在一起阅读。",
    "overview": "奶油色纸面搭配衬线标题和细栏线，长段文字与图注像杂志文章一样连续可读",
    "direction": "品牌故事与文字密度较高的长篇演讲",
    "name": "衬线编辑部",
    "group": "极简排版",
    "desc": "适合品牌故事与文字密度较高的长篇演讲。",
    "scenes": [
      "出版编辑 · 专题阅读",
      "文化传媒 · 深度报道",
      "品牌内容 · 刊物传播"
    ],
    "rule": "用带斜体的衬线大标题、报刊式栏线与短图注。主数据用砖红色，暖纸色页面保留宽页边距。",
    "t": {
      "bg": "#faf7f2",
      "bg-soft": "#f3efe6",
      "surface": "#ffffff",
      "surface-2": "#f7f2e8",
      "border": "rgba(40,28,18,.12)",
      "border-strong": "rgba(40,28,18,.24)",
      "text-1": "#1b1410",
      "text-2": "#5c4a3e",
      "text-3": "#8a7868",
      "accent": "#8a2a1c",
      "accent-2": "#c97a4a",
      "accent-3": "#1b1410",
      "accent-ink": "#ffffff",
      "good": "#3f7d4f",
      "warn": "#b07a1f",
      "bad": "#8a2a1c",
      "grad": "linear-gradient(135deg,#8a2a1c,#c97a4a)",
      "grad-soft": "linear-gradient(135deg,#faf7f2,#f3efe6)",
      "radius": "4px",
      "radius-sm": "2px",
      "radius-lg": "8px",
      "shadow": "0 2px 12px rgba(40,28,18,.06)",
      "shadow-lg": "0 20px 50px rgba(40,28,18,.14)",
      "font-sans": "'Playfair Display','Noto Serif SC',serif",
      "font-display": "'Playfair Display','Noto Serif SC',serif",
      "font-serif": "'Playfair Display','Noto Serif SC',serif",
      "letter-tight": "-.02em"
    },
    "skillEntry": {
      "n": 66,
      "id": "editorial-serif",
      "name": "杂志编辑网格",
      "english": "Editorial Grid / Magazine",
      "skillId": "editorial-grid-magazine"
    }
  },
  {
    "id": "tokyo-night",
    "styleTags": ["科技","渐变"],
    "chartPalette": ["#7AA2F7","#BB9AF7","#7DCFFF","#E0AF68","#9ECE6A"],
    "chartPaletteNote": "靛蓝底以冷蓝领读，淡紫与天青拉开走势，琥珀和草绿用于额外类别。",
    "analysisScenario": "基础设施容量评估、跨区链路性能、开发平台运行日报。适合在同一时间尺度上对照负载、延迟和异常时段。",
    "overview": "深靛底色搭配冷蓝与淡紫，适合并排阅读链路、日志和技术图表",
    "direction": "冷色调的技术分享与基础设施介绍",
    "name": "东京之夜",
    "group": "科技暗色",
    "desc": "适合冷色调的技术分享与基础设施介绍。",
    "scenes": [
      "云服务 · 请求链路",
      "网络工程 · 跨区延迟",
      "软件研发 · 性能诊断"
    ],
    "rule": "以靛蓝面板分隔区域，亮蓝表示主趋势，紫色用于对比。保留等宽数值和安静的深色网格。",
    "t": {
      "bg": "#1a1b26",
      "bg-soft": "#16161e",
      "surface": "#24283b",
      "surface-2": "#2f334d",
      "border": "rgba(192,202,245,.12)",
      "border-strong": "rgba(192,202,245,.24)",
      "text-1": "#c0caf5",
      "text-2": "#a9b1d6",
      "text-3": "#565f89",
      "accent": "#7aa2f7",
      "accent-2": "#bb9af7",
      "accent-3": "#7dcfff",
      "accent-ink": "#0b1024",
      "good": "#9ece6a",
      "warn": "#e0af68",
      "bad": "#f7768e",
      "grad": "linear-gradient(135deg,#7aa2f7,#bb9af7 55%,#f7768e)",
      "grad-soft": "linear-gradient(135deg,#24283b,#2f334d)",
      "radius": "12px",
      "radius-sm": "8px",
      "radius-lg": "20px",
      "shadow": "0 10px 30px rgba(0,0,0,.45)",
      "shadow-lg": "0 24px 62px rgba(0,0,0,.6)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "midcentury",
    "styleTags": ["复古","创意"],
    "chartPalette": ["#A87222","#2A7A7F","#C7502A","#697649","#645476"],
    "chartPaletteNote": "用芥末金、孔雀蓝绿与陶土色构成主要色块，橄榄和灰紫延续复古印刷感。",
    "analysisScenario": "家居设计系列评估、设计史展览、复古品牌经营回顾。适合像阅读产品图录一样比较不同系列的表现。",
    "overview": "奶油底搭配芥末黄、青绿和焦橙，几何轮廓呼应二十世纪中叶的家具与平面设计",
    "direction": "设计史、家居美学与复古品牌展示",
    "name": "世纪中叶",
    "group": "复古风格",
    "desc": "适合设计史、家居美学与复古品牌展示。",
    "scenes": [
      "家具零售 · 灯具与座椅经营",
      "照明设计 · 系列表现",
      "生活方式 · 家居选品"
    ],
    "rule": "采用粗几何轮廓与平面色块。米色底上的扇形、圆盘与错位矩形体现中世纪现代主义。",
    "t": {
      "bg": "#f3ead8",
      "bg-soft": "#ebdfc4",
      "surface": "#f9f2e0",
      "surface-2": "#e8dcbe",
      "border": "rgba(60,40,20,.18)",
      "border-strong": "rgba(60,40,20,.4)",
      "text-1": "#201810",
      "text-2": "#5a4830",
      "text-3": "#9a8868",
      "accent": "#d4902a",
      "accent-2": "#2a7a7f",
      "accent-3": "#c7502a",
      "accent-ink": "#0b1024",
      "good": "#5a7a3a",
      "warn": "#d4902a",
      "bad": "#c7502a",
      "grad": "linear-gradient(135deg,#d4902a,#c7502a 55%,#2a7a7f)",
      "grad-soft": "linear-gradient(135deg,#f4e0b6,#eac7a8)",
      "radius": "2px",
      "radius-sm": "0px",
      "radius-lg": "4px",
      "shadow": "4px 4px 0 rgba(40,25,10,.12)",
      "shadow-lg": "6px 6px 0 rgba(40,25,10,.2),0 10px 24px rgba(40,25,10,.14)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif",
      "font-display": "'Playfair Display','Noto Serif SC',serif"
    }
  },
  {
    "id": "glassmorphism",
    "styleTags": ["渐变","科技"],
    "chartPalette": ["#7DD3FC","#C084FC","#F0ABFC","#74E5CD","#F5BC82"],
    "chartPaletteNote": "在深蓝磨砂图板上使用不透明的冰蓝主线，以紫、粉等亮色分组，面积填充再降低透明度。",
    "analysisScenario": "数字产品发布、功能采用分析、协作工具体验复盘。适合从总体使用情况逐层查看功能表现和用户分群。",
    "overview": "半透明玻璃卡片叠在冷色光斑上，使单项功能和主视觉自然突出",
    "direction": "苹果式产品发布会与产品特性展示",
    "name": "玻璃拟态",
    "group": "渐变光效",
    "desc": "适合苹果式产品发布会与产品特性展示。",
    "scenes": [
      "数字产品 · 用户激活",
      "在线服务 · 用户活跃",
      "互联网产品 · 留存观察"
    ],
    "rule": "在深蓝底上放置冰蓝与淡紫球形光斑，让光斑穿过面板边缘。用磨砂玻璃的通透度与距离感表达层级。玻璃使用半透明填充、28px 背景模糊、顶部高光细边与柔和投影；卡片只在留白处交叠，确保数字清晰。",
    "t": {
      "bg": "#0b1024",
      "bg-soft": "#0e1530",
      "surface": "rgba(255,255,255,.06)",
      "surface-2": "rgba(255,255,255,.1)",
      "border": "rgba(255,255,255,.14)",
      "border-strong": "rgba(255,255,255,.28)",
      "text-1": "#f2f4ff",
      "text-2": "#c3c8e6",
      "text-3": "#8287a8",
      "accent": "#7dd3fc",
      "accent-2": "#c084fc",
      "accent-3": "#f0abfc",
      "accent-ink": "#0b1024",
      "good": "#86efac",
      "warn": "#fde68a",
      "bad": "#fca5a5",
      "grad": "linear-gradient(135deg,#7dd3fc,#c084fc 55%,#f0abfc)",
      "grad-soft": "linear-gradient(135deg,rgba(125,211,252,.18),rgba(192,132,252,.18))",
      "radius": "22px",
      "radius-sm": "14px",
      "radius-lg": "30px",
      "shadow": "0 20px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12)",
      "shadow-lg": "0 30px 80px rgba(0,0,0,.5)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    },
    "skillEntry": {
      "n": 3,
      "id": "glassmorphism",
      "name": "磨砂玻璃",
      "english": "Glassmorphism",
      "skillId": "glassmorphism"
    }
  },
  {
    "id": "neo-brutalism",
    "styleTags": ["创意"],
    "chartPalette": ["#FFD400","#FF5CA8","#3A7CFF","#19AE87","#8658BA"],
    "chartPaletteNote": "亮黄色块配黑描边，粉、蓝、绿、紫依次区分类别；细线和相邻色块用黑色标记或分界。",
    "analysisScenario": "创业路演、增长实验复盘、独立品牌发布。适合突出一个关键判断，再对照实验组、渠道或阶段贡献。",
    "overview": "厚黑描边、明黄色块和错位投影让主张直接醒目",
    "direction": "创业路演和态度鲜明的品牌表达",
    "name": "新野兽主义",
    "group": "大胆几何",
    "desc": "适合创业路演和态度鲜明的品牌表达。",
    "scenes": [
      "数字产品 · 付费转化",
      "独立品牌 · 新品活动",
      "创意营销 · 活动转化"
    ],
    "rule": "用厚黑边和无模糊偏移阴影塑造按钮与卡片，亮黄突出核心数据，粉色和蓝色区分对照组。",
    "t": {
      "bg": "#fffef0",
      "bg-soft": "#fffbd0",
      "surface": "#ffffff",
      "surface-2": "#fff38a",
      "border": "#000000",
      "border-strong": "#000000",
      "text-1": "#000000",
      "text-2": "#222222",
      "text-3": "#555555",
      "accent": "#ffd400",
      "accent-2": "#ff5ca8",
      "accent-3": "#3a7cff",
      "accent-ink": "#0b1024",
      "good": "#00b36b",
      "warn": "#ff9900",
      "bad": "#ff3a30",
      "grad": "linear-gradient(135deg,#ffd400,#ff5ca8)",
      "grad-soft": "linear-gradient(135deg,#fffbd0,#fff)",
      "radius": "6px",
      "radius-sm": "4px",
      "radius-lg": "10px",
      "shadow": "6px 6px 0 #000",
      "shadow-lg": "10px 10px 0 #000",
      "font-sans": "'Space Grotesk','Inter','Noto Sans SC',sans-serif",
      "font-display": "'Archivo Black','Space Grotesk',sans-serif",
      "letter-tight": "-.03em"
    },
    "skillEntry": {
      "n": 38,
      "id": "neo-brutalism",
      "name": "新粗野主义",
      "english": "Neubrutalism",
      "skillId": "neubrutalism"
    }
  },
  {
    "id": "arctic-cool",
    "styleTags": ["柔和","渐变"],
    "chartPalette": ["#1E6FB0","#218787","#536F90","#736490","#A36E49"],
    "chartPaletteNote": "冰白底以冷蓝实线领读，青绿虚线适合比较序列；少量暖褐用于额外类别。",
    "analysisScenario": "预算执行、资源配置评估、金融经营汇报。适合并读实绩、目标与偏差，清楚标明金额及统计期间。",
    "overview": "浅色面板配冰蓝、青色与石板灰，让数值和偏差容易比较",
    "direction": "需要冷静、理性表达的商业分析与金融汇报",
    "name": "极地冷调",
    "group": "柔和色彩",
    "desc": "适合需要冷静、理性表达的商业分析与金融汇报。",
    "scenes": [
      "企业财务 · 部门预算",
      "财务管理 · 成本偏差",
      "资产管理 · 配置对照"
    ],
    "rule": "用冰蓝底与石板灰标签形成理性层级，以青蓝序列绘制趋势，金额和单位紧邻对齐。",
    "t": {
      "bg": "#f2f6fb",
      "bg-soft": "#e7eef7",
      "surface": "#ffffff",
      "surface-2": "#edf3fa",
      "border": "rgba(40,70,110,.12)",
      "border-strong": "rgba(40,70,110,.24)",
      "text-1": "#0e1f33",
      "text-2": "#3a5778",
      "text-3": "#6b819b",
      "accent": "#1e6fb0",
      "accent-2": "#17b1b1",
      "accent-3": "#6f8aa6",
      "accent-ink": "#ffffff",
      "good": "#1aaf84",
      "warn": "#d19030",
      "bad": "#c5485a",
      "grad": "linear-gradient(135deg,#1e6fb0,#17b1b1 60%,#5fb9d6)",
      "grad-soft": "linear-gradient(135deg,#e7eef7,#dff3f3)",
      "radius": "14px",
      "radius-sm": "10px",
      "radius-lg": "22px",
      "shadow": "0 10px 28px rgba(40,70,110,.12)",
      "shadow-lg": "0 24px 60px rgba(40,70,110,.18)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "aurora",
    "styleTags": ["渐变","科技"],
    "chartPalette": ["#5EF2C6","#7AA2FF","#C984FF","#F19FC4","#F1CA78"],
    "chartPaletteNote": "深色画布上的薄荷、冷蓝与紫延续极光色带；多条线各用单一色相。",
    "analysisScenario": "数字产品首发、科技活动报名、发布期转化追踪。适合突出发布节点前后的增长趋势与阶段成果。",
    "overview": "薄荷绿与蓝紫光带掠过深色背景，能把视线引向一句标题或一项行动",
    "direction": "演示封面、行动号召（CTA）与结语页",
    "name": "极光流影",
    "group": "渐变光效",
    "desc": "适合演示封面、行动号召（CTA）与结语页。",
    "scenes": [
      "科技产品 · 上市增长",
      "游戏发行 · 首发参与",
      "数字娱乐 · 发布活动"
    ],
    "rule": "在午夜蓝画布上铺开从薄荷绿经冷蓝到紫色的极光光带。需要表达连续变化时，可让曲线沿时间轴渐变，下方以低透明度同色填充。让光带留在文字之外，次级信息以细分隔线排列。",
    "t": {
      "bg": "#06091c",
      "bg-soft": "#0a1130",
      "surface": "rgba(255,255,255,.05)",
      "surface-2": "rgba(255,255,255,.08)",
      "border": "rgba(180,220,255,.14)",
      "border-strong": "rgba(180,220,255,.28)",
      "text-1": "#e8f0ff",
      "text-2": "#b4c4e4",
      "text-3": "#6a7a9e",
      "accent": "#5ef2c6",
      "accent-2": "#7aa2ff",
      "accent-3": "#c984ff",
      "accent-ink": "#0b1024",
      "good": "#5ef2c6",
      "warn": "#ffd27a",
      "bad": "#ff8ab0",
      "grad": "linear-gradient(135deg,#5ef2c6,#7aa2ff 50%,#c984ff)",
      "grad-soft": "linear-gradient(135deg,rgba(94,242,198,.2),rgba(201,132,255,.2))",
      "radius": "20px",
      "radius-sm": "14px",
      "radius-lg": "28px",
      "shadow": "0 20px 60px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.08)",
      "shadow-lg": "0 30px 80px rgba(0,0,0,.55)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    },
    "skillEntry": {
      "n": 10,
      "id": "aurora",
      "name": "极光界面",
      "english": "Aurora UI",
      "skillId": "aurora-ui"
    }
  },
  {
    "id": "sharp-mono",
    "styleTags": ["极简","创意"],
    "chartPalette": ["#101010","#464646","#737373","#959595","#D32C14"],
    "chartPaletteNote": "黑到灰为主体，朱红作为少量强调；多线重叠时同时使用实线、虚线和空心标记。",
    "analysisScenario": "经营目标达成、绩效对标、战略行动复盘。适合用高反差突出目标差额及优先处理的项目。",
    "overview": "纯黑白、厚重标题与硬边阴影放大一句话或一个关键数字",
    "direction": "宣言式表达和强调视觉冲击力的展示",
    "name": "硬朗黑白",
    "group": "大胆几何",
    "desc": "适合宣言式表达和强调视觉冲击力的展示。",
    "scenes": [
      "品牌经营 · 营收目标",
      "绩效管理 · 目标差距",
      "企业管理 · 经营简报"
    ],
    "rule": "用超粗字、直角模块与硬阴影。通过条纹、线型和标注区分黑白系列。",
    "t": {
      "bg": "#ffffff",
      "bg-soft": "#ffffff",
      "surface": "#ffffff",
      "surface-2": "#000000",
      "border": "#000000",
      "border-strong": "#000000",
      "text-1": "#000000",
      "text-2": "#1a1a1a",
      "text-3": "#4a4a4a",
      "accent": "#000000",
      "accent-2": "#000000",
      "accent-3": "#ff2200",
      "accent-ink": "#ffffff",
      "good": "#008800",
      "warn": "#ff9900",
      "bad": "#ff0000",
      "grad": "linear-gradient(135deg,#000,#222)",
      "grad-soft": "linear-gradient(135deg,#fff,#eee)",
      "radius": "0",
      "radius-sm": "0",
      "radius-lg": "0",
      "shadow": "4px 4px 0 #000",
      "shadow-lg": "8px 8px 0 #000",
      "font-sans": "'Archivo Black','Inter','Noto Sans SC',sans-serif",
      "font-display": "'Archivo Black',sans-serif",
      "letter-tight": "-.04em"
    }
  },
  {
    "id": "gruvbox-dark",
    "styleTags": ["复古","科技"],
    "chartPalette": ["#FABD2F","#FE8019","#B8BB26","#83A598","#D3869B"],
    "chartPaletteNote": "暖灰底先用赭黄，辅以橙、橄榄和灰蓝；同图已有异常点时为异常保留独立符号。",
    "analysisScenario": "工程效能周报、开发工具使用分析、构建与发布复盘。适合比较流水线各阶段耗时，并追查反复出现的瓶颈。",
    "overview": "暖炭底、赭黄与橄榄绿配合等宽读数，呼应经典终端和编辑器配色",
    "direction": "终端工具、Vim 与类 Unix 系统社群的技术交流",
    "name": "复古暗棕",
    "group": "复古风格",
    "desc": "适合终端工具、Vim 与类 Unix 系统社群的技术交流。",
    "scenes": [
      "软件研发 · 构建耗时",
      "开发工具 · 发布流程",
      "工程效能 · 任务吞吐"
    ],
    "rule": "以暖棕灰做面板层级，等宽数字配赭黄高亮，橄榄绿折线与砖红异常点形成对照。",
    "t": {
      "bg": "#282828",
      "bg-soft": "#1d2021",
      "surface": "#3c3836",
      "surface-2": "#504945",
      "border": "rgba(235,219,178,.14)",
      "border-strong": "rgba(235,219,178,.28)",
      "text-1": "#ebdbb2",
      "text-2": "#d5c4a1",
      "text-3": "#928374",
      "accent": "#fabd2f",
      "accent-2": "#fe8019",
      "accent-3": "#b8bb26",
      "accent-ink": "#0b1024",
      "good": "#b8bb26",
      "warn": "#fabd2f",
      "bad": "#fb4934",
      "grad": "linear-gradient(135deg,#fe8019,#fabd2f 55%,#b8bb26)",
      "grad-soft": "linear-gradient(135deg,#3c3836,#504945)",
      "radius": "6px",
      "radius-sm": "4px",
      "radius-lg": "12px",
      "shadow": "0 10px 30px rgba(0,0,0,.5)",
      "shadow-lg": "0 24px 60px rgba(0,0,0,.65)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "catppuccin-latte",
    "styleTags": ["柔和","渐变"],
    "chartPalette": ["#8839EF","#1E66F5","#C14C9D","#168376","#B87913"],
    "chartPaletteNote": "奶灰底使用紫、蓝和莓粉区分主要系列，薄荷与赭金补足分类；浅紫留给面板填充。",
    "analysisScenario": "研发迭代复盘、协作任务积压、开发者工具运营。适合并读各状态的待办快照、处理节奏与历史变化。",
    "overview": "奶白底色与柔和紫蓝把技术信息分层，浅色界面保留开发工具的熟悉感",
    "direction": "面向开发者和技术爱好者的分享",
    "name": "拿铁浅调",
    "group": "柔和色彩",
    "desc": "适合面向开发者和技术爱好者的分享。",
    "scenes": [
      "产品研发 · 迭代积压",
      "内容制作 · 审稿进度",
      "设计协作 · 任务分配"
    ],
    "rule": "用浅灰蓝分层，紫色强调数据，柔和系列色绘图。圆角按钮和小标签保持轻巧。",
    "t": {
      "bg": "#eff1f5",
      "bg-soft": "#e6e9ef",
      "surface": "#ffffff",
      "surface-2": "#eef0f4",
      "border": "rgba(76,79,105,.14)",
      "border-strong": "rgba(76,79,105,.28)",
      "text-1": "#4c4f69",
      "text-2": "#6c6f85",
      "text-3": "#9ca0b0",
      "accent": "#8839ef",
      "accent-2": "#1e66f5",
      "accent-3": "#ea76cb",
      "accent-ink": "#ffffff",
      "good": "#40a02b",
      "warn": "#df8e1d",
      "bad": "#d20f39",
      "grad": "linear-gradient(135deg,#8839ef,#1e66f5 50%,#04a5e5)",
      "grad-soft": "linear-gradient(135deg,#eff1f5,#e6e9ef)",
      "radius": "14px",
      "radius-sm": "10px",
      "radius-lg": "22px",
      "shadow": "0 8px 24px rgba(76,79,105,.1)",
      "shadow-lg": "0 20px 56px rgba(76,79,105,.16)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "magazine-bold",
    "styleTags": ["创意"],
    "chartPalette": ["#D25217","#171411","#A53125","#3E7080","#8F7750"],
    "chartPaletteNote": "印刷橙突出主线，墨黑与砖红形成强对比，蓝灰和旧金用于次级系列。",
    "analysisScenario": "媒体传播复盘、品牌专题策划、杂志栏目评估。适合从主打选题切入，比较各内容的传播热度与受众反馈。",
    "overview": "超大衬线标题配橙色专栏，图像和引文像杂志跨页一样展开",
    "direction": "专栏文章、封面故事与品牌月刊",
    "name": "大胆杂志",
    "group": "极简排版",
    "desc": "适合专栏文章、封面故事与品牌月刊。",
    "scenes": [
      "品牌传播 · 封面故事",
      "时尚出版 · 专栏读者",
      "文化传媒 · 特刊传播"
    ],
    "rule": "使用有张力的衬线字级对比与杂志式栏线。橙色用于强调重要发现或图注。",
    "t": {
      "bg": "#f5efe2",
      "bg-soft": "#ebe4d2",
      "surface": "#fbf6e8",
      "surface-2": "#ede5d0",
      "border": "rgba(10,10,10,.16)",
      "border-strong": "#0a0a0a",
      "text-1": "#0a0a0a",
      "text-2": "#2a2a2a",
      "text-3": "#6a6458",
      "accent": "#ea5a1a",
      "accent-2": "#0a0a0a",
      "accent-3": "#c42a10",
      "accent-ink": "#0b1024",
      "good": "#2a6a2a",
      "warn": "#ea5a1a",
      "bad": "#c42a10",
      "grad": "linear-gradient(135deg,#ea5a1a,#c42a10)",
      "grad-soft": "linear-gradient(135deg,#fbe4d0,#f5d6c0)",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "2px",
      "shadow": "none",
      "shadow-lg": "6px 6px 0 var(--accent)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif",
      "font-serif": "'Playfair Display','Noto Serif SC',Georgia,serif",
      "font-display": "'Playfair Display','Noto Serif SC',Georgia,serif"
    }
  },
  {
    "id": "memphis-pop",
    "styleTags": ["创意","复古"],
    "chartPalette": ["#DA267B","#188B9E","#D19F00","#7454C1","#DE642A"],
    "chartPaletteNote": "玫红、蓝绿、明黄依次领读。保留平面填色，较亮的黄色图元加深色描边。",
    "analysisScenario": "潮流联名活动、年轻客群互动、创意市集运营。适合比较不同玩法、场次或合作品牌的参与热度。",
    "overview": "圆点、折线与鲜明撞色为标题和数字带来海报般的节奏",
    "direction": "面向年轻受众的潮流内容与品牌合作",
    "name": "孟菲斯波普",
    "group": "大胆几何",
    "desc": "适合面向年轻受众的潮流内容与品牌合作。",
    "scenes": [
      "创意营销 · 联名互动",
      "青年文化 · 独立市集",
      "演出活动 · 观众参与"
    ],
    "rule": "用散点与几何碎片营造活泼感，图形采用平面撞色与清晰的粗标题，数据区域保持干净。",
    "t": {
      "bg": "#fef6e8",
      "bg-soft": "#fdebc7",
      "surface": "#ffffff",
      "surface-2": "#fff1d1",
      "border": "#111111",
      "border-strong": "#111111",
      "text-1": "#111111",
      "text-2": "#333333",
      "text-3": "#666666",
      "accent": "#ff3d8b",
      "accent-2": "#37c2d7",
      "accent-3": "#ffcc00",
      "accent-ink": "#0b1024",
      "good": "#6ac04c",
      "warn": "#ffcc00",
      "bad": "#ff3d8b",
      "grad": "linear-gradient(135deg,#ff3d8b,#ffcc00 50%,#37c2d7)",
      "grad-soft": "linear-gradient(135deg,#fdebc7,#fff1d1)",
      "radius": "10px",
      "radius-sm": "6px",
      "radius-lg": "18px",
      "shadow": "5px 5px 0 #111",
      "shadow-lg": "9px 9px 0 #111",
      "font-sans": "'Space Grotesk','Inter','Noto Sans SC',sans-serif",
      "font-display": "'Archivo Black',sans-serif"
    },
    "skillEntry": {
      "n": 44,
      "id": "memphis-pop",
      "name": "孟菲斯设计",
      "english": "Memphis Design",
      "skillId": "memphis-design"
    }
  },
  {
    "id": "sunset-warm",
    "styleTags": ["柔和","渐变"],
    "chartPalette": ["#CE5B29","#B57921","#C54059","#9C625D","#507C80"],
    "chartPaletteNote": "以落日橙串联主要走势，琥珀与玫红区分相邻组，灰玫和湖蓝提供冷暖对照。",
    "analysisScenario": "目的地旅游、生活方式活动、节庆体验复盘。适合观察访问与消费节奏，解释不同时段或人群的偏好。",
    "overview": "珊瑚橙与琥珀色构成温暖渐变，适合衬托人物、成果和现场照片",
    "direction": "生活方式主题、颁奖场合与传递积极情绪的内容",
    "name": "落日暖橙",
    "group": "柔和色彩",
    "desc": "适合生活方式主题、颁奖场合与传递积极情绪的内容。",
    "scenes": [
      "旅游消费 · 游客开支",
      "度假酒店 · 住客体验",
      "餐饮服务 · 假日消费"
    ],
    "rule": "使用暖白留白和夕阳色序列。渐变集中在有分析意义的重点数据上。",
    "t": {
      "bg": "#fff7ef",
      "bg-soft": "#ffeedc",
      "surface": "#ffffff",
      "surface-2": "#fff2e0",
      "border": "rgba(120,60,20,.12)",
      "border-strong": "rgba(120,60,20,.22)",
      "text-1": "#2a160a",
      "text-2": "#6b4630",
      "text-3": "#a28572",
      "accent": "#e36a2d",
      "accent-2": "#f2a341",
      "accent-3": "#d94860",
      "accent-ink": "#0b1024",
      "good": "#5ea35a",
      "warn": "#f2a341",
      "bad": "#d94860",
      "grad": "linear-gradient(135deg,#d94860,#e36a2d 50%,#f2a341)",
      "grad-soft": "linear-gradient(135deg,#ffeedc,#ffe0d0)",
      "radius": "18px",
      "radius-sm": "12px",
      "radius-lg": "28px",
      "shadow": "0 12px 32px rgba(227,106,45,.16)",
      "shadow-lg": "0 24px 64px rgba(227,106,45,.22)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "rose-pine",
    "styleTags": ["柔和","科技"],
    "chartPalette": ["#EBBCBA","#C4A7E7","#9CCFD8","#F6C177","#79ACA0"],
    "chartPaletteNote": "深紫底用玫瑰粉作主线，淡紫和雾蓝并读，暖金与松绿补充类别。",
    "analysisScenario": "设计工作室交付复盘、创意资产管理、设计与研发协作。适合查看交付周期、验收状态和队列积压。",
    "overview": "玫瑰色、松绿色与柔暗底色让代码和设计稿出现在同一套配色里",
    "direction": "设计与开发交叉的话题及注重审美的技术分享",
    "name": "玫瑰松林",
    "group": "科技暗色",
    "desc": "适合设计与开发交叉的话题及注重审美的技术分享。",
    "scenes": [
      "设计工作室 · 创意资产交付",
      "品牌创意 · 设计评审",
      "内容制作 · 交付进度"
    ],
    "rule": "用低对比紫色面板与玫瑰色主系列，松绿色辅助。给图例充足间距，保持柔和平静。",
    "t": {
      "bg": "#191724",
      "bg-soft": "#1f1d2e",
      "surface": "#26233a",
      "surface-2": "#2a2740",
      "border": "rgba(224,222,244,.12)",
      "border-strong": "rgba(224,222,244,.24)",
      "text-1": "#e0def4",
      "text-2": "#c4b8d8",
      "text-3": "#6e6a86",
      "accent": "#ebbcba",
      "accent-2": "#c4a7e7",
      "accent-3": "#9ccfd8",
      "accent-ink": "#0b1024",
      "good": "#31748f",
      "warn": "#f6c177",
      "bad": "#eb6f92",
      "grad": "linear-gradient(135deg,#ebbcba,#c4a7e7 55%,#9ccfd8)",
      "grad-soft": "linear-gradient(135deg,#26233a,#2a2740)",
      "radius": "14px",
      "radius-sm": "10px",
      "radius-lg": "22px",
      "shadow": "0 10px 30px rgba(0,0,0,.4)",
      "shadow-lg": "0 22px 58px rgba(0,0,0,.55)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "cyberpunk-neon",
    "styleTags": ["科技","创意"],
    "chartPalette": ["#FF2BD6","#00F0FF","#F9F871","#A78BFA","#5BF49E"],
    "chartPaletteNote": "黑底以品红和电青构成主对照；使用黄线表示阈值时，跳过黄色分类项，图例注明阈值。",
    "analysisScenario": "电子竞技赛事、夜间演出运营、游戏社区活动。适合并读对阵或分组表现，标出关键轮次与转折点。",
    "overview": "霓虹粉和电光青照亮纯黑画布，发光等宽字带有鲜明的赛博气质",
    "direction": "黑客文化、地下文化与赛博主题分享",
    "name": "赛博霓虹",
    "group": "科技暗色",
    "desc": "适合黑客文化、地下文化与赛博主题分享。",
    "scenes": [
      "电竞 · 联赛对阵",
      "竞技游戏 · 战队表现",
      "游戏直播 · 观赛互动"
    ],
    "rule": "以霓虹粉和青定义两条主信号，黄色用于阈值。细发光描边配合等宽标签，密集数据区减少光晕。",
    "t": {
      "bg": "#000000",
      "bg-soft": "#0a0a12",
      "surface": "#0f0f1a",
      "surface-2": "#14141f",
      "border": "rgba(255,0,170,.25)",
      "border-strong": "rgba(0,240,255,.55)",
      "text-1": "#f5f7ff",
      "text-2": "#b4b8d4",
      "text-3": "#6b6e8a",
      "accent": "#ff2bd6",
      "accent-2": "#00f0ff",
      "accent-3": "#f9f871",
      "accent-ink": "#0b1024",
      "good": "#39ff14",
      "warn": "#f9f871",
      "bad": "#ff2bd6",
      "grad": "linear-gradient(135deg,#ff2bd6,#7a00ff 50%,#00f0ff)",
      "grad-soft": "linear-gradient(135deg,rgba(255,43,214,.18),rgba(0,240,255,.18))",
      "radius": "6px",
      "radius-sm": "3px",
      "radius-lg": "10px",
      "shadow": "0 0 0 1px rgba(255,43,214,.35),0 0 24px rgba(255,43,214,.35),0 0 48px rgba(0,240,255,.18)",
      "shadow-lg": "0 0 0 1px rgba(0,240,255,.5),0 0 40px rgba(0,240,255,.45),0 0 80px rgba(255,43,214,.3)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif",
      "font-display": "'JetBrains Mono','IBM Plex Mono',monospace"
    },
    "skillEntry": {
      "n": 41,
      "id": "cyberpunk-neon",
      "name": "赛博朋克",
      "english": "Cyberpunk UI",
      "skillId": "cyberpunk-ui"
    }
  },
  {
    "id": "retro-tv",
    "styleTags": ["复古","创意"],
    "chartPalette": ["#BC6517","#AB3725","#B18A29","#3A736E","#74577F"],
    "chartPaletteNote": "沿用节目单的琥珀、铁红与旧金；在深色显像管上用浅色点标和直接标签补足辨识度。",
    "analysisScenario": "电视栏目收视分析、经典节目策展、播出时段评估。适合沿节目表比较场次表现和观众变化。",
    "overview": "暖奶油色机壳、扫描线与琥珀色读数重现模拟电视画面",
    "direction": "怀旧叙事与二十世纪八九十年代主题",
    "name": "复古电视",
    "group": "复古风格",
    "desc": "适合怀旧叙事与二十世纪八九十年代主题。",
    "scenes": [
      "电视传媒 · 黄金时段收视",
      "音视频 · 节目编排",
      "文化传媒 · 经典节目专题"
    ],
    "rule": "为页眉和图表底板叠加轻微扫描线，采用琥珀强调和节目单式分区。小字区域保持纯净。",
    "t": {
      "bg": "#f5ecd7",
      "bg-soft": "#efe4c6",
      "surface": "#fbf5e2",
      "surface-2": "#efe3c2",
      "border": "rgba(120,70,20,.22)",
      "border-strong": "rgba(120,70,20,.45)",
      "text-1": "#2a1a08",
      "text-2": "#6b4a22",
      "text-3": "#a68656",
      "accent": "#e67e14",
      "accent-2": "#c73a1f",
      "accent-3": "#f2b544",
      "accent-ink": "#0b1024",
      "good": "#3e8940",
      "warn": "#e67e14",
      "bad": "#c73a1f",
      "grad": "linear-gradient(135deg,#c73a1f,#e67e14 55%,#f2b544)",
      "grad-soft": "linear-gradient(135deg,#fde6c4,#fbd9a0)",
      "radius": "10px",
      "radius-sm": "6px",
      "radius-lg": "16px",
      "shadow": "0 6px 0 rgba(80,40,0,.12),0 12px 28px rgba(80,40,0,.15)",
      "shadow-lg": "0 10px 0 rgba(80,40,0,.15),0 24px 50px rgba(80,40,0,.2)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif",
      "font-display": "'Playfair Display','Noto Serif SC',serif"
    }
  },
  {
    "id": "vaporwave",
    "styleTags": ["渐变","复古","创意"],
    "chartPalette": ["#FF6EC7","#00DDE8","#FFD166","#B894FF","#80E3B3"],
    "chartPaletteNote": "紫黑底由亮粉与青构成主对照，鹅黄、淡紫、薄荷依次补充，坐标与标签保持单影。",
    "analysisScenario": "音乐厂牌发行、流媒体播放分析、潮流文化活动。适合比较作品或艺人的传播曲线和循环收听表现。",
    "overview": "深紫空间里的粉红、青蓝光斑和条纹落日呼应蒸汽波唱片封面",
    "direction": "音乐、潮流艺术与蒸汽波美学展示",
    "name": "蒸汽波",
    "group": "渐变光效",
    "desc": "适合音乐、潮流艺术与蒸汽波美学展示。",
    "scenes": [
      "音乐平台 · 循环播放",
      "数字艺术 · 线上展演",
      "独立音乐 · 发行传播"
    ],
    "rule": "使用紫色背景、双色渐变图形和低对比透视网格。为关键数值提供纯色背板。",
    "t": {
      "good": "#83efc7",
      "bad": "#ff8cb5",
      "bg": "#1a0938",
      "bg-soft": "#261050",
      "surface": "rgba(255,255,255,.06)",
      "surface-2": "rgba(255,255,255,.1)",
      "border": "rgba(255,110,199,.28)",
      "border-strong": "rgba(0,245,255,.5)",
      "text-1": "#fdf0ff",
      "text-2": "#d4a8e8",
      "text-3": "#8a6ba8",
      "accent": "#ff6ec7",
      "accent-2": "#00f5ff",
      "accent-3": "#ffd166",
      "accent-ink": "#0b1024",
      "grad": "linear-gradient(135deg,#ff6ec7 0%,#c94fff 35%,#00f5ff 100%)",
      "grad-soft": "linear-gradient(135deg,rgba(255,110,199,.25),rgba(0,245,255,.25))",
      "radius": "18px",
      "radius-sm": "10px",
      "radius-lg": "28px",
      "shadow": "0 20px 60px rgba(255,110,199,.2),0 0 1px rgba(0,245,255,.6)",
      "shadow-lg": "0 30px 80px rgba(255,110,199,.3),0 0 2px rgba(0,245,255,.8)",
      "font-sans": "'Space Grotesk','Inter','Noto Sans SC',sans-serif",
      "font-display": "'Space Grotesk','Inter',sans-serif"
    },
    "skillEntry": {
      "n": 45,
      "id": "vaporwave",
      "name": "蒸汽波",
      "english": "Vaporwave",
      "skillId": "vaporwave"
    }
  },
  {
    "id": "corporate-clean",
    "styleTags": ["极简"],
    "chartPalette": ["#0A2540","#1D4ED8","#64748B","#258174","#996839"],
    "chartPaletteNote": "海军蓝与商务蓝用于稳定的主次级关系，石板灰、青绿和棕金补足业务线。",
    "analysisScenario": "董事会经营月报、金融保险业务复盘、B2B 销售分析。适合按业务线拆解收入、成本、利润及其变动来源。",
    "overview": "纯白画布配海军蓝标题和克制的边框，方便逐项核对业务数字",
    "direction": "董事会汇报、B2B 销售与金融保险业务展示",
    "name": "商务海军蓝",
    "group": "极简排版",
    "desc": "适合董事会汇报、B2B 销售与金融保险业务展示。",
    "scenes": [
      "企业财务 · 业务线损益",
      "经营管理 · 董事会汇报",
      "金融服务 · 分支机构经营"
    ],
    "rule": "用保守细边框与紧凑表格，海军蓝担当标题和主图表色。明确数据周期与计量单位。",
    "t": {
      "bg": "#ffffff",
      "bg-soft": "#f5f7fa",
      "surface": "#ffffff",
      "surface-2": "#f0f3f7",
      "border": "rgba(10,37,64,.12)",
      "border-strong": "rgba(10,37,64,.28)",
      "text-1": "#0a2540",
      "text-2": "#425466",
      "text-3": "#8898aa",
      "accent": "#0a2540",
      "accent-2": "#1d4ed8",
      "accent-3": "#64748b",
      "accent-ink": "#ffffff",
      "good": "#0e9f6e",
      "warn": "#d97706",
      "bad": "#dc2626",
      "grad": "linear-gradient(135deg,#0a2540,#1d4ed8)",
      "grad-soft": "linear-gradient(135deg,#f0f4fb,#e4ecf7)",
      "radius": "6px",
      "radius-sm": "4px",
      "radius-lg": "10px",
      "shadow": "0 1px 3px rgba(10,37,64,.08),0 4px 12px rgba(10,37,64,.05)",
      "shadow-lg": "0 4px 12px rgba(10,37,64,.1),0 16px 40px rgba(10,37,64,.08)",
      "font-sans": "'Inter','Noto Sans SC',sans-serif",
      "font-display": "'Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "academic-paper",
    "styleTags": ["极简"],
    "chartPalette": ["#1A3A7A","#252525","#8A1A1A","#47705D","#7C6788"],
    "chartPaletteNote": "墨蓝配炭黑和暗红，五组同时比较时给各组分配不同线型与点形，便于灰度印刷。",
    "analysisScenario": "临床服务研究、教学干预评估、学术会议结果汇报。适合在同一口径下呈现样本量、对照结果与研究局限。",
    "overview": "衬线正文、黑墨图注和细栏线沿用论文的阅读顺序",
    "direction": "学术报告、研究分享与会议论文展示",
    "name": "学术论文",
    "group": "极简排版",
    "desc": "适合学术报告、研究分享与会议论文展示。",
    "scenes": [
      "医疗研究 · 方案效果评估",
      "教学研究 · 干预效果",
      "实验研究 · 对照试验"
    ],
    "rule": "参考学术出版物的字级与图注，使用衬线正文。图表附上单位与样本量。",
    "t": {
      "bg": "#fdfcf8",
      "bg-soft": "#f7f5ed",
      "surface": "#ffffff",
      "surface-2": "#f5f3ea",
      "border": "rgba(20,20,20,.14)",
      "border-strong": "rgba(20,20,20,.35)",
      "text-1": "#0a0a0a",
      "text-2": "#333333",
      "text-3": "#707070",
      "accent": "#1a3a7a",
      "accent-2": "#0a0a0a",
      "accent-3": "#8a1a1a",
      "accent-ink": "#ffffff",
      "good": "#1a5a2a",
      "warn": "#8a6a1a",
      "bad": "#8a1a1a",
      "grad": "linear-gradient(135deg,#1a3a7a,#0a0a0a)",
      "grad-soft": "linear-gradient(135deg,#e8edf8,#f5f3ea)",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "0 1px 2px rgba(0,0,0,.1)",
      "font-sans": "'Latin Modern Roman','Playfair Display','Noto Serif SC',Georgia,serif",
      "font-serif": "'Latin Modern Roman','Playfair Display','Noto Serif SC',Georgia,serif",
      "font-display": "'Latin Modern Roman','Playfair Display','Noto Serif SC',Georgia,serif"
    }
  },
  {
    "id": "news-broadcast",
    "styleTags": ["创意"],
    "chartPalette": ["#CE202E","#212121","#BD8F00","#235DA3","#547D73"],
    "chartPaletteNote": "播报红和墨黑先传达主信息，金、蓝、青绿标识其他类别，图旁标注统计时间。",
    "analysisScenario": "公共事件通报、交通运行播报、媒体舆情追踪。适合先交代时间和最新变化，再展开事件过程与来源。",
    "overview": "新闻红竖条和醒目标题突出关键消息，硬边分区便于快速读数",
    "direction": "突发新闻、发布通稿与数据播报",
    "name": "新闻播报",
    "group": "大胆几何",
    "desc": "适合突发新闻、发布通稿与数据播报。",
    "scenes": [
      "新闻传媒 · 事件热度",
      "公共事务 · 事件传播",
      "舆情研究 · 媒体讨论"
    ],
    "rule": "用红色标记和粗体标题突出时效性，数据配上清晰的统计时间。",
    "t": {
      "bg": "#ffffff",
      "bg-soft": "#f4f4f4",
      "surface": "#ffffff",
      "surface-2": "#ececec",
      "border": "rgba(0,0,0,.14)",
      "border-strong": "#0a0a0a",
      "text-1": "#0a0a0a",
      "text-2": "#3a3a3a",
      "text-3": "#7a7a7a",
      "accent": "#e11d2d",
      "accent-2": "#0a0a0a",
      "accent-3": "#ffd100",
      "accent-ink": "#ffffff",
      "good": "#0e7c3a",
      "warn": "#ffd100",
      "bad": "#e11d2d",
      "grad": "linear-gradient(90deg,#e11d2d 0%,#e11d2d 100%)",
      "grad-soft": "linear-gradient(135deg,#fde5e7,#f4f4f4)",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "2px",
      "shadow": "none",
      "shadow-lg": "0 4px 0 var(--accent)",
      "font-sans": "'Oswald','Inter','Noto Sans SC',sans-serif",
      "font-display": "'Oswald','Inter','Noto Sans SC',sans-serif"
    }
  },
  {
    "id": "cartesian",
    "styleTags": ["极简"],
    "chartPalette": ["#6E594D","#586B61","#89714C","#527589","#8D6171"],
    "chartPaletteNote": "以铅褐与低饱和矿物色描绘测量系列。均值点和区间线保持相同的类别色。",
    "analysisScenario": "制造工序研究、投资论点验证、咨询白皮书。适合将观察值、同类样本区间和方法注记放在一起核查。",
    "name": "笛卡尔坐标",
    "english": "Cartesian",
    "group": "极简排版",
    "use": "研究与文化",
    "overview": "暖灰中性色与古典衬线字留出安静的阅读空间，图文可从容展开",
    "direction": "投资论点、深度研究、咨询白皮书与文化展陈",
    "desc": "适合投资论点、深度研究、咨询白皮书与文化展陈。",
    "rule": "用衬线标题和窄栏说明注明采样方法。指标像研究摘要，趋势保留单位与清晰刻度，组间比较用点图，明细写清批次与测量单位。",
    "scenes": [
      "工艺研发 · 试制计时",
      "实验研究 · 批次对照",
      "流程评估 · 周期测量"
    ],
    "t": {
      "bg": "#ede8e0",
      "surface": "#f5f2eb",
      "bg-soft": "#e8e0d6",
      "surface-2": "#e8e0d6",
      "border": "#c6baab",
      "border-strong": "#5a5149",
      "text-1": "#1a1a1a",
      "text-2": "#5a5149",
      "text-3": "#5a5149",
      "accent": "#6e594d",
      "accent-2": "#656d62",
      "accent-3": "#89714c",
      "accent-ink": "#ffffff",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#6e594d,#656d62)",
      "grad-soft": "#e8e0d6",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "Georgia,'Songti SC','SimSun',serif"
    },
    "source": "frontend-slides"
  },
  {
    "id": "signal",
    "styleTags": ["极简","复古"],
    "chartPalette": ["#C8A870","#98B5D7","#C89DB7","#8ABBB0","#D79778"],
    "chartPaletteNote": "在海军蓝证据页上以古金描绘主趋势，雾蓝、灰粉和低饱和辅色标识其他系列。",
    "analysisScenario": "董事会财务简报、投资人经营更新、政策执行进度报告。适合用一句期间判断领起趋势、比较和可追溯的明细。",
    "name": "信号简报",
    "english": "Signal",
    "group": "科技暗色",
    "use": "机构汇报",
    "overview": "深海军蓝、骨白与柔金色强调构成庄重的版面，适合陈述判断与证据",
    "direction": "投资人演示、董事会汇报、咨询交付与政策简报",
    "desc": "适合投资人演示、董事会汇报、咨询交付与政策简报。",
    "rule": "刊名与年月用小字号，奶油纸面上的衬线头条用古金斜体强调当期回款，导语说明环比变化。海军蓝内页并列趋势与客户贡献，明细回到浅纸色账页。",
    "scenes": [
      "企业资金 · 合同回款",
      "投资研究 · 现金流",
      "财务管理 · 管理层简报"
    ],
    "t": {
      "bg": "#1c2644",
      "surface": "#232f55",
      "bg-soft": "#2b385f",
      "surface-2": "#2b385f",
      "border": "#56637f",
      "border-strong": "#bac3d3",
      "text-1": "#f0ece3",
      "text-2": "#bac3d3",
      "text-3": "#bac3d3",
      "accent": "#e1bd81",
      "accent-2": "#98b5d7",
      "accent-3": "#c89db7",
      "accent-ink": "#171d2c",
      "good": "#a5dbbc",
      "warn": "#efcc92",
      "bad": "#f9b4af",
      "grad": "linear-gradient(135deg,#e1bd81,#98b5d7)",
      "grad-soft": "#2b385f",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "Georgia,'Songti SC','SimSun',serif"
    },
    "source": "frontend-slides"
  },
  {
    "id": "raw-grid",
    "styleTags": ["创意"],
    "chartPalette": ["#191919","#854746","#486046","#45668A","#997321"],
    "chartPaletteNote": "粗黑线领读，暗红、墨绿、钢蓝与赭黄用实色；色块边缘保留清楚的黑色分界。",
    "analysisScenario": "创始人路演、独立出版进度、创意提案复盘。适合让交付量、进度和待决事项在短时间内被读清。",
    "name": "粗线网格",
    "english": "Raw Grid",
    "group": "大胆几何",
    "use": "创业与创意",
    "overview": "粗黑边框和错位硬阴影分隔粉红与鼠尾草绿块面，让作品与数字都醒目",
    "direction": "创始人路演、独立产品发布、品牌提案与创作者作品集",
    "desc": "适合创始人路演、独立产品发布、品牌提案与创作者作品集。",
    "rule": "用粗黑框、直角和短硬阴影界定模块。粉红、淡绿卡面配黑字；趋势和对比使用黑色实线，比较标出实际数值，表格列界与标题对齐。",
    "scenes": [
      "独立媒体 · 编辑部发稿",
      "编辑运营 · 栏目产出",
      "创意社群 · 话题投稿"
    ],
    "t": {
      "bg": "#ffffff",
      "surface": "#ffffff",
      "bg-soft": "#e5edd6",
      "surface-2": "#e5edd6",
      "border": "#282828",
      "border-strong": "#333333",
      "text-1": "#0a0a0a",
      "text-2": "#333333",
      "text-3": "#333333",
      "accent": "#121212",
      "accent-2": "#854746",
      "accent-3": "#486046",
      "accent-ink": "#ffffff",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#121212,#854746)",
      "grad-soft": "#e5edd6",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif"
    },
    "source": "frontend-slides"
  },
  {
    "id": "editorial-forest",
    "styleTags": ["复古","柔和"],
    "chartPalette": ["#365433","#9C5068","#826936","#48767B","#765E4C"],
    "chartPaletteNote": "暖纸上以林绿组织主系列，灰玫与赭金呼应刊头，灰青与木褐延续自然色谱。",
    "analysisScenario": "自然展览观众分析、创意机构季报、文化项目研究回顾。适合用刊首观点串联观察数据、参与趋势和现场记录。",
    "name": "森林社论",
    "english": "Editorial Forest",
    "group": "复古风格",
    "use": "编辑与复盘",
    "overview": "森林绿、灰粉和暖奶油色配合衬线排版，给复盘和团队故事留出阅读节奏",
    "direction": "季度复盘、工作室动态、创意机构提案与研究回顾",
    "desc": "适合季度复盘、工作室动态、创意机构提案与研究回顾。",
    "rule": "说明像刊首语，用衬线标题引导阅读；玫瑰粉衬托核心指标，林绿色描绘趋势和比较。明细采用纸色表头与细分隔线，保留阅读留白。",
    "scenes": [
      "自然教育 · 展区参观",
      "生态展览 · 观众参与",
      "环境出版 · 专题阅读"
    ],
    "t": {
      "bg": "#efe7d4",
      "surface": "#f5eedc",
      "bg-soft": "#e0d6bf",
      "surface-2": "#e0d6bf",
      "border": "#afaf93",
      "border-strong": "#4b5541",
      "text-1": "#202c1d",
      "text-2": "#4b5541",
      "text-3": "#4b5541",
      "accent": "#365433",
      "accent-2": "#9c5068",
      "accent-3": "#826936",
      "accent-ink": "#ffffff",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#365433,#9c5068)",
      "grad-soft": "#e0d6bf",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "Georgia,'Songti SC','SimSun',serif"
    },
    "source": "frontend-slides"
  },
  {
    "id": "hud-sci-fi-fui",
    "styleTags": ["科技"],
    "chartPalette": ["#43F4EF","#70AFFF","#FFD38B","#AE9EFA","#91DFAC"],
    "chartPaletteNote": "深蓝黑底以青色作主信号、蓝色作参考，细线与刻度保持锐利；报警另用带标签的状态色。",
    "analysisScenario": "航天遥测、设备运行监控、仿真任务回放。适合把读数与计划值、采样时间和异常状态放在同一视野中。",
    "name": "科幻抬头显示",
    "english": "HUD / Sci-Fi FUI",
    "source": "ui-ux-pro-max",
    "group": "科技暗色",
    "use": "遥测与监控",
    "overview": "深色视野中悬浮着线框仪表，环形刻度标出量程，霓虹青读数与蓝色参考线区分观测值和坐标",
    "direction": "航天科技、科幻游戏、安全态势与设备运行监控",
    "desc": "适合航天遥测、设备运行监控与沉浸式科幻界面。",
    "rule": "以深蓝黑为底，使用细线框、角标和等宽数字。环形仪表注明分母与采样时段，图表标清单位。青色突出读数，蓝色作为参考，告警使用红色并附文字。辉光集中在仪表边缘，小字与明细保持清晰。",
    "scenes": [
      "天文观测 · 遥测回传",
      "设备运维 · 状态监测",
      "科幻游戏 · 系统仪表"
    ],
    "t": {
      "bg": "#04121b",
      "bg-soft": "#081e29",
      "surface": "#0b2330",
      "surface-2": "#103140",
      "border": "#2a5262",
      "border-strong": "#5491a0",
      "text-1": "#e1faff",
      "text-2": "#b2d4df",
      "text-3": "#96b9c6",
      "accent": "#43f4ef",
      "accent-2": "#70afff",
      "accent-3": "#ffd38b",
      "accent-ink": "#05212a",
      "good": "#78edc0",
      "warn": "#ffd38b",
      "bad": "#ff9097",
      "grad": "linear-gradient(115deg,#43f4ef,#70afff)",
      "grad-soft": "#103140",
      "radius": "2px",
      "radius-sm": "2px",
      "radius-lg": "4px",
      "shadow": "none",
      "shadow-lg": "0 0 18px #2decec15",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-mono": "'IBM Plex Mono','SFMono-Regular',Consolas,'PingFang SC',monospace",
      "font-display": "'IBM Plex Mono','SFMono-Regular',Consolas,'PingFang SC',monospace"
    },
    "skillEntry": {
      "n": 51,
      "id": "hud-sci-fi-fui",
      "name": "科幻抬头显示",
      "english": "HUD / Sci-Fi FUI",
      "skillId": "hud-sci-fi-fui"
    }
  },
  {
    "id": "neumorphism",
    "styleTags": ["柔和","科技"],
    "chartPalette": ["#596F97","#376A84","#986C51","#7B658D","#4C7C69"],
    "chartPaletteNote": "同色凸起面板配低饱和蓝灰、陶褐、灰紫与灰绿；以实线或点形承载数据。",
    "analysisScenario": "健康管理、运动训练记录、个人日常工作台。适合呈现单次或周期性活动的累积进度和完成情况。",
    "name": "新拟物",
    "english": "Neumorphism",
    "group": "柔和色彩",
    "overview": "新拟物用同色表面的明暗双阴影表现凸起与凹陷，吸收进阶柔和界面的清晰选中态与内容层级",
    "direction": "健康管理、运动记录与企业日常工作台",
    "presentation": {
      "scene": "instrument",
      "widget": "dial",
      "layout": "focus",
      "guide": "将指标嵌入带刻度的仪表盘，旁边直接标注读数对应的分组和期间。"
    },
    "rule": "按钮与面板共用底色，凸起用外阴影，按下用内阴影。选中项增加清晰轮廓，主数值使用高对比文字，单位和说明降低一个字级。将指标嵌入带刻度的仪表盘，旁边直接标注读数对应的分组和期间。",
    "t": {
      "bg": "#e1e7ed",
      "surface": "#f3f5f8",
      "bg-soft": "#e4e8ef",
      "surface-2": "#e4e8ef",
      "border": "#c1c6ce",
      "border-strong": "#687382",
      "text-1": "#475466",
      "text-2": "#687382",
      "text-3": "#687382",
      "accent": "#7587aa",
      "accent-2": "#3f6a83",
      "accent-3": "#986c51",
      "accent-ink": "#000000",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#7587aa,#3f6a83)",
      "grad-soft": "#e4e8ef",
      "radius": "18px",
      "radius-sm": "9px",
      "radius-lg": "18px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "健康管理",
    "scenes": [
      "健康管理 · 正念练习记录"
    ],
    "desc": "适合健康管理、运动记录与企业日常工作台。",
    "skillEntry": {
      "name": "新拟物",
      "english": "Neumorphism",
      "skillId": "neumorphism",
      "n": 2
    },
    "material": "dial",
    "former": {
      "id": "soft-ui-evolution",
      "name": "进阶柔和界面",
      "english": "Soft UI Evolution",
      "group": "柔和色彩",
      "overview": "保留柔和阴影，并加强选中状态与内容层级",
      "direction": "企业工作台、健康服务与日常管理",
      "presentation": {
        "scene": "instrument",
        "widget": "dial",
        "layout": "focus",
        "guide": "将指标嵌入带刻度的仪表盘，旁边直接标注读数对应的分组和期间。"
      },
      "rule": "使用柔和双阴影和清晰的选中轮廓，卡片用稳定层级承载更多信息。将指标嵌入带刻度的仪表盘，旁边直接标注读数对应的分组和期间。",
      "t": {
        "bg": "#e2ebf4",
        "surface": "#f3f7fb",
        "bg-soft": "#e0e9f3",
        "surface-2": "#e0e9f3",
        "border": "#b7c0c9",
        "border-strong": "#4b5d6f",
        "text-1": "#24394e",
        "text-2": "#4b5d6f",
        "text-3": "#4b5d6f",
        "accent": "#537fb9",
        "accent-2": "#346887",
        "accent-3": "#8f654a",
        "accent-ink": "#000000",
        "good": "#276345",
        "warn": "#875a16",
        "bad": "#993a40",
        "grad": "linear-gradient(135deg,#537fb9,#346887)",
        "grad-soft": "#e0e9f3",
        "radius": "18px",
        "radius-sm": "9px",
        "radius-lg": "18px",
        "shadow": "none",
        "shadow-lg": "none",
        "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
        "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
        "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
      },
      "source": "ui-ux-pro-max",
      "use": "企业工作台",
      "scenes": [
        "企业工作台 · 健康随访工作台"
      ],
      "desc": "适合企业工作台、健康服务与日常管理。",
      "skillEntry": {
        "name": "进阶柔和界面",
        "english": "Soft UI Evolution",
        "skillId": "soft-ui-evolution",
        "n": 19
      },
      "material": "dial"
    }
  },
  {
    "id": "brutalism",
    "styleTags": ["创意","极简"],
    "chartPalette": ["#151515","#0538ED","#555555","#787878","#867044"],
    "chartPaletteNote": "白纸上先用黑色比较发行量，电蓝延续可操作项；灰阶系列加直接标数或不同线型。",
    "analysisScenario": "独立刊物发行、艺术空间运营、作品集访问分析。适合以直接的数字和可点选清单核对渠道表现。",
    "name": "原生粗野主义",
    "english": "Brutalism",
    "group": "大胆几何",
    "overview": "裸露边框、默认链接与不对称排版保留网页的原始感",
    "direction": "独立出版、艺术项目与设计作品集",
    "presentation": {
      "scene": "press",
      "widget": "index",
      "layout": "edition",
      "guide": "用整页纸面、通栏刊头和带细线的条目组织各版数据。"
    },
    "rule": "保留裸露的粗框、直角和蓝色下划线，以黑白反差标出数值。用整页纸面、通栏刊头和带细线的条目组织各版数据。",
    "t": {
      "bg": "#fffdf1",
      "surface": "#fffef9",
      "bg-soft": "#e1e6f8",
      "surface-2": "#e1e6f8",
      "border": "#bbbab7",
      "border-strong": "#414140",
      "text-1": "#151515",
      "text-2": "#414140",
      "text-3": "#414140",
      "accent": "#0538ed",
      "accent-2": "#1b5198",
      "accent-3": "#8a5b3a",
      "accent-ink": "#ffffff",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#0538ed,#1b5198)",
      "grad-soft": "#e1e6f8",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "独立出版",
    "scenes": [
      "独立出版 · 独立刊物发行"
    ],
    "desc": "适合独立出版、艺术项目与设计作品集。",
    "skillEntry": {
      "name": "原生粗野主义",
      "english": "Brutalism",
      "skillId": "brutalism",
      "n": 4
    },
    "material": "raw"
  },
  {
    "id": "retro-futurism",
    "styleTags": ["复古","科技","渐变"],
    "chartPalette": ["#FB467F","#A5ADD6","#F2BF9B","#72D2CE","#B18AF3"],
    "chartPaletteNote": "午夜紫底用合成器亮粉开场，银蓝和杏色补充，再以青绿与电紫保持年代感。",
    "analysisScenario": "电子音乐节收听、复古游戏活动、合成器文化内容运营。适合沿会期或发布节奏比较频道和作品热度。",
    "name": "复古未来主义",
    "english": "Retro-Futurism",
    "group": "复古风格",
    "overview": "霓虹日落、透视网格与扫描线重现八十年代科幻",
    "direction": "电子游戏、电子音乐与怀旧娱乐",
    "presentation": {
      "scene": "horizon",
      "widget": "samples",
      "layout": "feature",
      "guide": "以环境色和多层地平线展开横幅，将可选时段沿横向展开。"
    },
    "rule": "以条纹日落、地平线和透视线组织页眉，曲线与小字保持锐利。以环境色和多层地平线展开横幅，将可选时段沿横向展开。",
    "t": {
      "bg": "#16102e",
      "surface": "#15122b",
      "bg-soft": "#311835",
      "surface-2": "#311835",
      "border": "#574d68",
      "border-strong": "#ceb6d7",
      "text-1": "#f9ddff",
      "text-2": "#ceb6d7",
      "text-3": "#ceb6d7",
      "accent": "#fb467f",
      "accent-2": "#a5add6",
      "accent-3": "#f2bf9b",
      "accent-ink": "#000000",
      "good": "#a5dbbc",
      "warn": "#efcc92",
      "bad": "#f9b4af",
      "grad": "linear-gradient(135deg,#fb467f,#a5add6)",
      "grad-soft": "#311835",
      "radius": "8px",
      "radius-sm": "4px",
      "radius-lg": "8px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "Georgia,'Songti SC','SimSun',serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "电子游戏",
    "scenes": [
      "电子游戏 · 合成器音乐节收听"
    ],
    "desc": "适合电子游戏、电子音乐与怀旧娱乐。",
    "skillEntry": {
      "name": "复古未来主义",
      "english": "Retro-Futurism",
      "skillId": "retro-futurism",
      "n": 11
    },
    "material": "sun"
  },
  {
    "id": "bento-box-grid",
    "styleTags": ["创意","极简"],
    "chartPalette": ["#578148","#397C79","#916340","#706595","#B26B51"],
    "chartPaletteNote": "浅色格面使用较深的叶绿、青绿、棕和灰紫；同类别跨不同大小的格子沿用原色。",
    "analysisScenario": "产品功能概览、创作团队资源分配、协作空间运营。适合同时查看多项独立指标，并让最需关注的变化占据较大画幅。",
    "name": "便当盒网格",
    "english": "Bento Box Grid",
    "group": "大胆几何",
    "overview": "大小不同的圆角模块在同一网格中紧密拼合",
    "direction": "产品工作台、作品展示与功能概览",
    "presentation": {
      "scene": "poster",
      "widget": "tiles",
      "layout": "mosaic",
      "guide": "把标题和各组读数排成大小不一的色块，用面积和位置建立阅读顺序。"
    },
    "rule": "大格容纳主趋势，小格容纳短读数，保持圆角和等宽沟槽。把标题和各组读数排成大小不一的色块，用面积和位置建立阅读顺序。",
    "t": {
      "bg": "#f1f0ea",
      "surface": "#f9f9f7",
      "bg-soft": "#eff3ec",
      "surface-2": "#eff3ec",
      "border": "#bebfbb",
      "border-strong": "#535850",
      "text-1": "#2c3229",
      "text-2": "#535850",
      "text-3": "#535850",
      "accent": "#a7c99a",
      "accent-2": "#4f807d",
      "accent-3": "#916340",
      "accent-ink": "#000000",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#a7c99a,#4f807d)",
      "grad-soft": "#eff3ec",
      "radius": "18px",
      "radius-sm": "9px",
      "radius-lg": "18px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "产品工作台",
    "scenes": [
      "产品工作台 · 创作空间资源使用"
    ],
    "desc": "适合产品工作台、作品展示与功能概览。",
    "skillEntry": {
      "name": "便当盒网格",
      "english": "Bento Box Grid",
      "skillId": "bento-box-grid",
      "n": 39
    },
    "material": "bento"
  },
  {
    "id": "organic-biophilic",
    "styleTags": ["柔和"],
    "chartPalette": ["#477F4F","#3E756F","#8F6943","#9B8443","#807095"],
    "chartPaletteNote": "以叶绿、溪水青和土褐组织自然序列，草籽金与灰紫区分附加物种或样本组。",
    "analysisScenario": "社区花园采收、生态项目进度、可持续品牌运营。适合追踪季节变化，并比较品种、地点或项目的贡献。",
    "name": "有机亲自然",
    "english": "Organic Biophilic",
    "group": "柔和色彩",
    "overview": "叶形、自然色调与舒展的曲线营造植物感",
    "direction": "生态品牌、可持续项目与健康生活",
    "presentation": {
      "scene": "field",
      "widget": "objects",
      "layout": "feature",
      "guide": "让有机轮廓与自然纹理延伸到画布，标题留白，分组如样本标签排列。"
    },
    "rule": "以绿叶曲线、苔绿与浅草色引导阅读，数据区保持素净。让有机轮廓与自然纹理延伸到画布，标题留白，分组如样本标签排列。",
    "t": {
      "bg": "#e3ebd7",
      "surface": "#f4f7ef",
      "bg-soft": "#e4eedf",
      "surface-2": "#e4eedf",
      "border": "#b9c4b9",
      "border-strong": "#4e6858",
      "text-1": "#274735",
      "text-2": "#4e6858",
      "text-3": "#4e6858",
      "accent": "#72a96c",
      "accent-2": "#3e756f",
      "accent-3": "#8f6943",
      "accent-ink": "#000000",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#72a96c,#3e756f)",
      "grad-soft": "#e4eedf",
      "radius": "18px",
      "radius-sm": "9px",
      "radius-lg": "18px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "Georgia,'Songti SC','SimSun',serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "生态品牌",
    "scenes": [
      "生态品牌 · 社区花园采收"
    ],
    "desc": "适合生态品牌、可持续项目与健康生活。",
    "skillEntry": {
      "name": "有机亲自然",
      "english": "Organic Biophilic",
      "skillId": "organic-biophilic",
      "n": 42
    },
    "material": "nature"
  },
  {
    "id": "pixel-art",
    "styleTags": ["复古","创意"],
    "chartPalette": ["#70E9A1","#78E1E1","#F3C584","#B49AFF","#FF91AB"],
    "chartPaletteNote": "深靛底采用薄荷绿、亮青、像素金等实色；用整格方块、阶梯线和不同点形区分系列。",
    "analysisScenario": "独立游戏关卡分析、街机活动、复古数码产品运营。适合展示关卡推进、通关表现和活动参与记录。",
    "name": "像素艺术",
    "english": "Pixel Art",
    "group": "复古风格",
    "overview": "低分辨率方格图形与阶梯边缘重现街机画面",
    "direction": "独立游戏、街机与怀旧数码产品",
    "presentation": {
      "scene": "arcade",
      "widget": "samples",
      "layout": "monitor",
      "guide": "以点阵画布、阶梯基座和时段柱列组成游戏记录面板。"
    },
    "rule": "使用整像素阶梯轮廓和等宽读数，图表保持清晰方格。以点阵画布、阶梯基座和时段柱列组成游戏记录面板。",
    "t": {
      "bg": "#232350",
      "surface": "#1f2146",
      "bg-soft": "#293951",
      "surface-2": "#293951",
      "border": "#605d64",
      "border-strong": "#d4c999",
      "text-1": "#fff1ad",
      "text-2": "#d4c999",
      "text-3": "#d4c999",
      "accent": "#70e9a1",
      "accent-2": "#78e1e1",
      "accent-3": "#f3c584",
      "accent-ink": "#000000",
      "good": "#a5dbbc",
      "warn": "#efcc92",
      "bad": "#f9b4af",
      "grad": "linear-gradient(135deg,#70e9a1,#78e1e1)",
      "grad-soft": "#293951",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "独立游戏",
    "scenes": [
      "独立游戏 · 像素街机关卡"
    ],
    "desc": "适合独立游戏、街机与怀旧数码产品。",
    "skillEntry": {
      "name": "像素艺术",
      "english": "Pixel Art",
      "skillId": "pixel-art",
      "n": 52
    },
    "material": "pixel"
  },
  {
    "id": "e-ink-paper",
    "styleTags": ["极简","复古"],
    "chartPalette": ["#222320","#43443F","#63645D","#81827A","#999A92"],
    "chartPaletteNote": "保持电子墨水的纸白灰阶。为五组数据配实线、虚线、点线或纹理，并直接标出类别。",
    "analysisScenario": "数字报刊阅读、长文产品使用分析、出版选题复盘。适合长时间核对阅读量、栏目差异和明细记录。",
    "name": "电子墨水与纸感",
    "english": "E-Ink / Paper",
    "group": "极简排版",
    "overview": "近乎单色的墨迹、细线和衬线字模拟纸面阅读",
    "direction": "数字阅读、新闻出版与写作工具",
    "presentation": {
      "scene": "press",
      "widget": "index",
      "layout": "edition",
      "guide": "用整页纸面、通栏刊头和带细线的条目组织各版数据。"
    },
    "rule": "纸白底上用墨色、线型和字重区分系列，保持低干扰的阅读节奏。用整页纸面、通栏刊头和带细线的条目组织各版数据。",
    "t": {
      "bg": "#f3f0e8",
      "surface": "#faf9f6",
      "bg-soft": "#e8e7e3",
      "surface-2": "#e8e7e3",
      "border": "#bcbbb8",
      "border-strong": "#4d4c48",
      "text-1": "#24241f",
      "text-2": "#4d4c48",
      "text-3": "#4d4c48",
      "accent": "#68675b",
      "accent-2": "#3b6069",
      "accent-3": "#8f5f3d",
      "accent-ink": "#ffffff",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#68675b,#3b6069)",
      "grad-soft": "#e8e7e3",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "Georgia,'Songti SC','SimSun',serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "数字阅读",
    "scenes": [
      "数字阅读 · 数字报刊阅读"
    ],
    "desc": "适合数字阅读、新闻出版与写作工具。",
    "skillEntry": {
      "name": "电子墨水与纸感",
      "english": "E-Ink / Paper",
      "skillId": "e-ink-paper",
      "n": 56
    },
    "material": "book"
  },
  {
    "id": "gen-z-chaos-maximalism",
    "styleTags": ["创意"],
    "chartPalette": ["#633FC9","#E44491","#8BA51A","#201636","#217DA2"],
    "chartPaletteNote": "奶白数据纸上先用紫与粉，酸绿在细线中压深；荧光绿贴纸可保留亮色填充与墨紫外框。",
    "analysisScenario": "青年潮流企划、时装内容传播、独立音乐社群运营。适合按栏目、创作者或活动比较参与和分享。",
    "name": "Z 世代混搭极繁",
    "english": "Gen Z Chaos / Maximalism",
    "group": "大胆几何",
    "overview": "冲突色彩、层叠贴纸和多方向文字制造拼贴感",
    "direction": "青年潮流、独立音乐与时装传播",
    "presentation": {
      "scene": "poster",
      "widget": "tiles",
      "layout": "mosaic",
      "guide": "把标题和各组读数排成大小不一的色块，用面积和位置建立阅读顺序。"
    },
    "rule": "拼贴色块和倾斜贴纸放在页眉，表格与坐标轴保持整齐。把标题和各组读数排成大小不一的色块，用面积和位置建立阅读顺序。",
    "t": {
      "bg": "#ff8dd2",
      "surface": "#fff9ee",
      "bg-soft": "#f0e5fb",
      "surface-2": "#f0e5fb",
      "border": "#c7bac6",
      "border-strong": "#52435e",
      "text-1": "#201636",
      "text-2": "#52435e",
      "text-3": "#52435e",
      "accent": "#caff29",
      "accent-2": "#633fc9",
      "accent-3": "#e44491",
      "accent-ink": "#201636",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#caff29,#633fc9)",
      "grad-soft": "#f0e5fb",
      "radius": "0px",
      "radius-sm": "0px",
      "radius-lg": "0px",
      "shadow": "3px 3px 0 #201636",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "青年潮流",
    "scenes": [
      "青年潮流 · 潮流企划互动"
    ],
    "desc": "适合青年潮流、独立音乐与时装传播。",
    "skillEntry": {
      "name": "Z 世代混搭极繁",
      "english": "Gen Z Chaos / Maximalism",
      "skillId": "gen-z-chaos-maximalism",
      "n": 57
    },
    "material": "collage"
  },
  {
    "id": "anti-polish-raw-aesthetic",
    "styleTags": ["创意","复古"],
    "chartPalette": ["#49463F","#986347","#67766D","#A08953","#82667A"],
    "chartPaletteNote": "石墨灰画主线，陶土、织物灰绿、纸纤维金与灰梅区分类别，点标可用不同材料纹理。",
    "analysisScenario": "手作市集交付、艺术工坊排期、独立出版制作。适合逐批追踪产出、品类差异与交付记录。",
    "name": "反精致手作",
    "english": "Anti-Polish / Raw Aesthetic",
    "group": "复古风格",
    "overview": "铅笔线、纸胶带与不规则边缘保留手工痕迹",
    "direction": "独立出版、手作品牌与艺术工坊",
    "presentation": {
      "scene": "press",
      "widget": "index",
      "layout": "edition",
      "guide": "用整页纸面、通栏刊头和带细线的条目组织各版数据。"
    },
    "rule": "用纸胶带、略不规则的描边和暖纸底形成手作感，数值按位对齐。用整页纸面、通栏刊头和带细线的条目组织各版数据。",
    "t": {
      "bg": "#e4d4b9",
      "surface": "#faf8f1",
      "bg-soft": "#efe8d8",
      "surface-2": "#efe8d8",
      "border": "#c6bca9",
      "border-strong": "#59544c",
      "text-1": "#322e28",
      "text-2": "#59544c",
      "text-3": "#59544c",
      "accent": "#986347",
      "accent-2": "#67766d",
      "accent-3": "#b19a64",
      "accent-ink": "#ffffff",
      "good": "#276345",
      "warn": "#875a16",
      "bad": "#993a40",
      "grad": "linear-gradient(135deg,#986347,#67766d)",
      "grad-soft": "#efe8d8",
      "radius": "2px",
      "radius-sm": "1px",
      "radius-lg": "2px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Kaiti SC','STKaiti','KaiTi','Songti SC','SimSun',serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "独立出版",
    "scenes": [
      "独立出版 · 手作集市交付"
    ],
    "desc": "适合独立出版、手作品牌与艺术工坊。",
    "skillEntry": {
      "name": "反精致手作",
      "english": "Anti-Polish / Raw Aesthetic",
      "skillId": "anti-polish-raw-aesthetic",
      "n": 59
    },
    "material": "sketch"
  },
  {
    "id": "chromatic-aberration-rgb-split",
    "styleTags": ["科技","创意","复古"],
    "chartPalette": ["#52E3ED","#FF5572","#A39AFF","#F3C26D","#83D7A5"],
    "chartPaletteNote": "深色底板先用亮青，再用通道红与紫；图线、标记和图例保持单影，色差留给标题。",
    "analysisScenario": "现场影像点播、游戏视频传播、夜间演出回看。适合比较节目或视频片段在发布周期内的热度。",
    "name": "色差与 RGB 分离",
    "english": "Chromatic Aberration / RGB Split",
    "group": "科技暗色",
    "overview": "红青通道错位勾出字形边缘，模拟影像故障",
    "direction": "音乐影像、游戏与夜间演出",
    "presentation": {
      "scene": "scope",
      "widget": "samples",
      "layout": "monitor",
      "guide": "在暗色信号场上设置连续采样轨道，显示时点、量值和选择状态。"
    },
    "rule": "仅在标题边缘分离红青色通道，小字、图线与实际读数保持单影。在暗色信号场上设置连续采样轨道，显示时点、量值和选择状态。",
    "t": {
      "bg": "#0a0c16",
      "surface": "#141824",
      "bg-soft": "#202739",
      "surface-2": "#202739",
      "border": "#394154",
      "border-strong": "#bdc7d7",
      "text-1": "#f4f7fb",
      "text-2": "#bdc7d7",
      "text-3": "#bdc7d7",
      "accent": "#ff5572",
      "accent-2": "#52e3ed",
      "accent-3": "#a39aff",
      "accent-ink": "#171d2c",
      "good": "#a5dbbc",
      "warn": "#efcc92",
      "bad": "#f9b4af",
      "grad": "linear-gradient(135deg,#ff5572,#52e3ed)",
      "grad-soft": "#202739",
      "radius": "2px",
      "radius-sm": "1px",
      "radius-lg": "2px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "音乐影像",
    "scenes": [
      "音乐影像 · 现场影像点播"
    ],
    "desc": "适合音乐影像、游戏与夜间演出。",
    "skillEntry": {
      "name": "色差与 RGB 分离",
      "english": "Chromatic Aberration / RGB Split",
      "skillId": "chromatic-aberration-rgb-split",
      "n": 67
    },
    "material": "type"
  },
  {
    "id": "vintage-analog-retro-film",
    "styleTags": ["复古","创意"],
    "chartPalette": ["#CB9965","#8EAFAA","#DFACB0","#E3CC97","#A8A0BC"],
    "chartPaletteNote": "深棕幕布使用赭金、褪色青绿和灰粉，奶油黄与烟紫补足类别，细颗粒留在画幅边缘。",
    "analysisScenario": "影展入场分析、摄影展观众研究、黑胶发行回顾。适合沿放映或发行日程，比较单元、作品与受众变化。",
    "name": "复古胶片",
    "english": "Vintage Analog / Retro Film",
    "group": "复古风格",
    "overview": "暖色偏移、胶片边框与漏光再现模拟影像",
    "direction": "摄影、电影放映与黑胶文化",
    "presentation": {
      "scene": "sequence",
      "widget": "frames",
      "layout": "feature",
      "guide": "将每一时段作为一帧，分格内同时给出期间、相对高度与实际读数。"
    },
    "rule": "以胶片齿孔、暖色偏移和画幅边框组织画面，数据置于干净背板。将每一时段作为一帧，分格内同时给出期间、相对高度与实际读数。",
    "t": {
      "bg": "#302c27",
      "surface": "#39352e",
      "bg-soft": "#474039",
      "surface-2": "#474039",
      "border": "#73695b",
      "border-strong": "#d8cbb6",
      "text-1": "#fff1d4",
      "text-2": "#d8cbb6",
      "text-3": "#d8cbb6",
      "accent": "#cb9965",
      "accent-2": "#8eafaa",
      "accent-3": "#dfacb0",
      "accent-ink": "#171d2c",
      "good": "#a5dbbc",
      "warn": "#efcc92",
      "bad": "#f9b4af",
      "grad": "linear-gradient(135deg,#cb9965,#8eafaa)",
      "grad-soft": "#474039",
      "radius": "2px",
      "radius-sm": "1px",
      "radius-lg": "2px",
      "shadow": "none",
      "shadow-lg": "none",
      "font-sans": "'Inter','PingFang SC','Microsoft YaHei',sans-serif",
      "font-display": "'Georgia','Songti SC','SimSun',serif",
      "font-mono": "'IBM Plex Mono',Consolas,'Microsoft YaHei',monospace"
    },
    "source": "ui-ux-pro-max",
    "use": "摄影",
    "scenes": [
      "摄影 · 胶片影展入场"
    ],
    "desc": "适合摄影、电影放映与黑胶文化。",
    "skillEntry": {
      "name": "复古胶片",
      "english": "Vintage Analog / Retro Film",
      "skillId": "vintage-analog-retro-film",
      "n": 68
    },
    "material": "film"
  }
];
const dashboardCases = {
  "swiss-grid": {
    "title": "区域销售贡献",
    "dimension": "区域",
    "metric": "净销售额",
    "unit": "万元",
    "mode": "sum",
    "period": "月",
    "chart": "bars",
    "concept": "同一笔成交按收货地区归属。净销售额扣除退款，比较区域份额时须使用同一期间的销售总额。",
    "steps": [
      [
        "成交入账",
        "按成交月份记录净额。"
      ],
      [
        "区域归集",
        "以收货地区汇总，识别销售贡献。"
      ],
      [
        "对账复核",
        "逐期核对区域净额。"
      ]
    ],
    "series": {
      "华东": [
        32,
        35,
        38,
        42,
        46,
        49
      ],
      "华南": [
        26,
        23,
        26,
        30,
        31,
        33
      ],
      "华北": [
        16,
        18,
        16,
        19,
        20,
        22
      ],
      "西部": [
        7,
        8,
        9,
        9,
        10,
        11
      ]
    },
    "trend": "columns",
    "summary": "headline"
  },
  "terminal-green": {
    "title": "边缘服务故障复盘",
    "dimension": "服务",
    "metric": "恢复耗时",
    "unit": "秒",
    "mode": "mean",
    "period": "日",
    "chart": "logs",
    "concept": "恢复耗时从首次探测失败计至连续探测通过。均值上升可能来自个别慢恢复事件，定位时应回看服务和发生日期。",
    "steps": [
      [
        "探测告警",
        "按告警发生日观察故障耗时。"
      ],
      [
        "切换恢复",
        "对照各服务完成故障转移的时间。"
      ],
      [
        "恢复复核",
        "核查一次演练从告警到恢复的耗时。"
      ]
    ],
    "series": {
      "网关": [
        32,
        36,
        41,
        35,
        33,
        31
      ],
      "缓存": [
        48,
        40,
        37,
        62,
        42,
        38
      ],
      "消息队列": [
        64,
        56,
        71,
        63,
        54,
        49
      ]
    },
    "trend": "steps",
    "summary": "console"
  },
  "soft-pastel": {
    "title": "门诊候诊观察",
    "dimension": "科室",
    "metric": "候诊时长",
    "unit": "分钟",
    "mode": "median",
    "period": "日",
    "chart": "dots",
    "concept": "候诊时间从签到到首次接诊。中位数对应排队人群的中间位置，能减少少数超长等待对典型体验的干扰。每条示例记录代表一次就诊。",
    "steps": [
      [
        "签到登记",
        "按签到日期观察候诊波动。"
      ],
      [
        "分科接诊",
        "按科室比较典型等待时长。"
      ],
      [
        "耗时核查",
        "回看匿名就诊样本。"
      ]
    ],
    "series": {
      "内科": [
        19,
        25,
        20,
        24,
        19,
        17
      ],
      "外科": [
        15,
        21,
        17,
        19,
        21,
        15
      ],
      "儿科": [
        22,
        30,
        24,
        29,
        24,
        22
      ],
      "眼科": [
        13,
        16,
        13,
        14,
        17,
        12
      ]
    },
    "trend": "calendar",
    "summary": "cards"
  },
  "bauhaus": {
    "title": "基础设计教学展 · 展区参与",
    "dimension": "展厅",
    "metric": "入场量",
    "unit": "人次",
    "mode": "sum",
    "period": "日",
    "chart": "pie",
    "concept": "这场教学展把基础设计课程分为造型、材料与色彩三个展厅。每次进入展厅记一人次，同一人参观多厅会分别计数。策展团队可据此比较六天的参与情况，安排讲解场次。",
    "steps": [
      [
        "入口检票",
        "按日归集入场事件。"
      ],
      [
        "展厅分流",
        "比较各展厅吸引的参观人次。"
      ],
      [
        "展务复核",
        "核对各展厅的每日入场记录。"
      ]
    ],
    "series": {
      "A 造型厅": [
        64,
        72,
        80,
        86,
        121,
        97
      ],
      "B 材料厅": [
        31,
        40,
        46,
        55,
        68,
        60
      ],
      "C 色彩厅": [
        18,
        20,
        24,
        36,
        42,
        40
      ]
    },
    "trend": "columns",
    "summary": "headline"
  },
  "editorial-serif": {
    "title": "专题深读月报",
    "dimension": "报道",
    "metric": "阅读时长",
    "unit": "秒",
    "mode": "median",
    "period": "周",
    "chart": "ranking",
    "concept": "一次阅读从打开正文计至离开。典型阅读时长取样本中位数，用于发现值得继续深挖的选题。",
    "steps": [
      [
        "刊发跟踪",
        "按周记录读者阅读行为。"
      ],
      [
        "专题评估",
        "比较不同选题的典型阅读深度。"
      ],
      [
        "样本复核",
        "查看文章对应的阅读样本。"
      ]
    ],
    "series": {
      "街角书店": [
        310,
        348,
        366,
        402,
        390,
        410
      ],
      "椅子手记": [
        210,
        222,
        249,
        258,
        244,
        265
      ],
      "山间采石": [
        180,
        191,
        209,
        231,
        225,
        240
      ]
    },
    "trend": "line",
    "summary": "statement"
  },
  "tokyo-night": {
    "title": "跨区请求延迟",
    "dimension": "链路环节",
    "metric": "采样耗时",
    "unit": "毫秒",
    "mode": "mean",
    "period": "日",
    "chart": "waterfall",
    "concept": "从边缘入口到数据库，逐日对照四个环节的采样耗时，定位等待集中在哪一段。",
    "steps": [
      [
        "请求采样",
        "按日期观察采样段的耗时。"
      ],
      [
        "链路分段",
        "找出耗时较长的调用环节。"
      ],
      [
        "追踪复核",
        "读取单段调用耗时记录。"
      ]
    ],
    "series": {
      "边缘入口": [
        8,
        7,
        8,
        9,
        7,
        8
      ],
      "API": [
        12,
        11,
        13,
        14,
        12,
        11
      ],
      "队列": [
        42,
        48,
        61,
        64,
        57,
        49
      ],
      "数据库": [
        10,
        8,
        9,
        11,
        9,
        8
      ]
    },
    "trend": "latency",
    "summary": "latency"
  },
  "midcentury": {
    "title": "家居品类订单",
    "dimension": "品类",
    "metric": "成交订单",
    "unit": "单",
    "mode": "sum",
    "period": "月",
    "chart": "treemap",
    "concept": "按付款月份记录订单，每笔订单只计入主商品所属品类。",
    "steps": [
      [
        "成交归类",
        "按付款月份追踪订单。"
      ],
      [
        "品类盘点",
        "比较各品类订单贡献。"
      ],
      [
        "台账核对",
        "检查品类月度成交数。"
      ]
    ],
    "series": {
      "灯具": [
        18,
        22,
        24,
        28,
        31,
        35
      ],
      "座椅": [
        15,
        16,
        18,
        14,
        21,
        24
      ],
      "边几": [
        8,
        6,
        9,
        11,
        10,
        12
      ]
    },
    "trend": "columns",
    "summary": "catalogue"
  },
  "glassmorphism": {
    "title": "新用户激活分析",
    "dimension": "获客渠道",
    "metric": "激活率",
    "unit": "%",
    "mode": "rate",
    "period": "周",
    "chart": "sankey",
    "concept": "按注册周追踪新用户，比较各渠道在七天内完成首次核心操作的比例。",
    "steps": [
      [
        "注册归群",
        "按注册周观察完整七日窗口。"
      ],
      [
        "首次激活",
        "比较各渠道完成核心操作的比例。"
      ],
      [
        "批次核查",
        "查看各批注册与激活人数。"
      ]
    ],
    "series": {
      "自然搜索": [
        61,
        65,
        67,
        69,
        72,
        75
      ],
      "内容推荐": [
        48,
        52,
        56,
        61,
        64,
        67
      ],
      "合作渠道": [
        55,
        51,
        54,
        59,
        57,
        61
      ]
    },
    "trend": "line",
    "summary": "activation"
  },
  "neo-brutalism": {
    "title": "付费转化追踪",
    "dimension": "渠道",
    "metric": "付费率",
    "unit": "%",
    "mode": "rate",
    "period": "周",
    "chart": "funnel",
    "concept": "以完成激活的用户为基数，观察随后七天内的首次付费。渠道转化率需要结合对应的激活人数解读。",
    "steps": [
      [
        "用户激活",
        "以激活周建立观察批次。"
      ],
      [
        "首次付费",
        "比较渠道的付费转化率。"
      ],
      [
        "批次对账",
        "核查付费人数和激活人数。"
      ]
    ],
    "series": {
      "社区活动": [
        14,
        18,
        20,
        21,
        24,
        25
      ],
      "搜索广告": [
        12,
        11,
        13,
        14,
        16,
        17
      ],
      "伙伴推荐": [
        22,
        24,
        21,
        27,
        29,
        31
      ]
    },
    "trend": "columns",
    "summary": "headline"
  },
  "arctic-cool": {
    "title": "部门预算执行",
    "dimension": "部门",
    "metric": "预算执行率",
    "unit": "%",
    "mode": "rate",
    "period": "月",
    "chart": "deviation",
    "concept": "预算执行率为实际支出除以同期预算。超过 100% 表示超支，查看超支幅度时须同时考虑各部门预算基数。",
    "steps": [
      [
        "预算下达",
        "按月对齐预算期间。"
      ],
      [
        "执行监测",
        "识别实际支出超过预算的部门。"
      ],
      [
        "账目复核",
        "核对支出和预算两项金额。"
      ]
    ],
    "series": {
      "采购": [
        88,
        90,
        91,
        86,
        89,
        92
      ],
      "物流": [
        98,
        102,
        106,
        109,
        108,
        104
      ],
      "市场": [
        95,
        105,
        112,
        116,
        114,
        119
      ]
    },
    "trend": "combo",
    "summary": "budget"
  },
  "aurora": {
    "title": "新品注册增长",
    "dimension": "来源",
    "metric": "新增注册",
    "unit": "人",
    "mode": "sum",
    "period": "日",
    "chart": "share",
    "concept": "新增注册按首次创建账户的日期计数，每人归入一个首次触达来源。趋势反映发布节奏，来源份额解释增长由谁贡献。",
    "steps": [
      [
        "首次触达",
        "按日读取新用户批次。"
      ],
      [
        "来源归因",
        "比较各入口的新增贡献。"
      ],
      [
        "注册核验",
        "复核去重后的渠道日统计。"
      ]
    ],
    "series": {
      "产品官网": [
        220,
        280,
        330,
        410,
        490,
        580
      ],
      "社区发布": [
        410,
        720,
        640,
        510,
        480,
        390
      ],
      "合作媒体": [
        110,
        140,
        250,
        370,
        510,
        690
      ]
    },
    "trend": "area",
    "summary": "headline"
  },
  "sharp-mono": {
    "title": "营收目标进度",
    "dimension": "业务线",
    "metric": "目标达成率",
    "unit": "%",
    "mode": "rate",
    "period": "月",
    "chart": "bullet",
    "concept": "实际收入与同期目标使用相同的确认口径。达成率按金额加权；低于 100% 意味着仍有目标缺口。",
    "steps": [
      [
        "目标拆分",
        "按月确定目标期间。"
      ],
      [
        "业绩跟踪",
        "比较业务线的营收目标完成度。"
      ],
      [
        "收入核查",
        "核对各期实际收入和目标。"
      ]
    ],
    "series": {
      "直营": [
        74,
        81,
        85,
        89,
        94,
        98
      ],
      "经销": [
        66,
        72,
        78,
        80,
        84,
        88
      ],
      "线上": [
        80,
        88,
        95,
        101,
        104,
        110
      ]
    },
    "trend": "columns",
    "summary": "headline"
  },
  "gruvbox-dark": {
    "title": "构建耗时剖面",
    "dimension": "构建步骤",
    "metric": "步骤耗时",
    "unit": "秒",
    "mode": "mean",
    "period": "周",
    "chart": "waterfall",
    "concept": "构建总耗时由串行步骤累加。分步计时可以识别最值得优化的环节；期间均值按记录中的步骤样本计算。",
    "steps": [
      [
        "启动构建",
        "按运行周观察步骤耗时。"
      ],
      [
        "阶段剖析",
        "按步骤比较采样耗时。"
      ],
      [
        "日志复核",
        "查看每次采样的阶段计时。"
      ]
    ],
    "series": {
      "拉取": [
        18,
        19,
        17,
        16,
        18,
        17
      ],
      "编译": [
        99,
        95,
        91,
        88,
        85,
        79
      ],
      "测试": [
        65,
        69,
        73,
        70,
        68,
        67
      ],
      "打包": [
        24,
        25,
        27,
        26,
        24,
        23
      ]
    },
    "trend": "steps",
    "summary": "statement"
  },
  "catppuccin-latte": {
    "title": "迭代任务积压",
    "dimension": "任务状态",
    "metric": "期末未完任务",
    "unit": "项",
    "mode": "stock",
    "period": "周",
    "chart": "lanes",
    "concept": "每周末按任务当时的状态做一次快照。积压是时点存量，期间指标取最后一周的快照，连续周数值可用于识别堵点。",
    "steps": [
      [
        "任务入池",
        "观察历周待处理规模。"
      ],
      [
        "流转评审",
        "比较期末各状态积压。"
      ],
      [
        "快照核查",
        "回看每周状态计数。"
      ]
    ],
    "series": {
      "待开始": [
        8,
        7,
        6,
        5,
        4,
        3
      ],
      "进行中": [
        6,
        7,
        6,
        5,
        5,
        4
      ],
      "待评审": [
        2,
        4,
        6,
        8,
        9,
        8
      ]
    },
    "trend": "columns",
    "summary": "backlog"
  },
  "magazine-bold": {
    "title": "封面故事传播报告",
    "dimension": "报道",
    "metric": "分享次数",
    "unit": "次",
    "mode": "sum",
    "period": "周",
    "chart": "ranking",
    "concept": "从首周到第六周，追踪三篇封面报道被读者主动分享的次数。",
    "steps": [
      [
        "封面上线",
        "按周追踪转发事件。"
      ],
      [
        "内容比较",
        "比较各专题的传播贡献。"
      ],
      [
        "明细校对",
        "核查每篇报道的周度分享数。"
      ]
    ],
    "series": {
      "城市早餐": [
        90,
        220,
        620,
        540,
        410,
        304
      ],
      "深夜书店": [
        80,
        140,
        230,
        190,
        165,
        151
      ],
      "海岸巡游": [
        64,
        81,
        150,
        170,
        123,
        110
      ]
    },
    "trend": "area",
    "summary": "feature"
  },
  "memphis-pop": {
    "title": "联名活动人气",
    "dimension": "活动",
    "metric": "互动量",
    "unit": "次",
    "mode": "sum",
    "period": "周",
    "chart": "podium",
    "concept": "互动量按点赞、评论和分享的事件计数，同一人可以多次参与。活动排名描述参与强度。",
    "steps": [
      [
        "话题上线",
        "观察互动发生的时间。"
      ],
      [
        "活动对照",
        "比较不同联名活动的互动量。"
      ],
      [
        "互动复核",
        "查看每场活动的周统计。"
      ]
    ],
    "series": {
      "唱片夜": [
        72,
        124,
        182,
        210,
        160,
        112
      ],
      "滑板日": [
        90,
        105,
        160,
        145,
        112,
        98
      ],
      "插画展": [
        62,
        78,
        105,
        135,
        92,
        68
      ]
    },
    "trend": "columns",
    "summary": "cards"
  },
  "sunset-warm": {
    "title": "周末游客消费结构",
    "dimension": "消费类别",
    "metric": "消费金额",
    "unit": "元",
    "mode": "sum",
    "period": "周",
    "chart": "donut",
    "concept": "按消费用途汇总抽样账单，同一笔支出只归入一个类别。类别占比衡量样本中的支出结构，取决于当期样本构成。",
    "steps": [
      [
        "账单采集",
        "按周汇总样本支出。"
      ],
      [
        "用途归类",
        "比较各类别在样本中的份额。"
      ],
      [
        "金额核对",
        "核查分类后的周度金额。"
      ]
    ],
    "series": {
      "住宿": [
        6200,
        5900,
        7100,
        7600,
        8000,
        7900
      ],
      "餐食": [
        3100,
        3300,
        3500,
        3900,
        4000,
        4050
      ],
      "交通": [
        1800,
        1910,
        2000,
        2110,
        2200,
        2300
      ],
      "其他": [
        900,
        1030,
        1210,
        1130,
        1400,
        1330
      ]
    },
    "trend": "area",
    "summary": "spending"
  },
  "rose-pine": {
    "title": "创意资产交付时效",
    "dimension": "资产类别",
    "metric": "验收延误",
    "unit": "天",
    "mode": "mean",
    "period": "周",
    "chart": "range",
    "concept": "验收延误为实际验收日晚于承诺日的天数，提前或准时记为零。分类型比较能识别反复影响交付的资产类别。",
    "steps": [
      [
        "交付承诺",
        "按验收周归档已结单批次。"
      ],
      [
        "到期验收",
        "比较资产类别的延误。"
      ],
      [
        "批次复核",
        "核查实测延误天数。"
      ]
    ],
    "series": {
      "图标库": [
        1,
        0,
        1,
        0,
        0,
        0
      ],
      "色板": [
        2,
        3,
        4,
        2,
        4,
        3
      ],
      "移动规范": [
        1,
        2,
        1,
        2,
        1,
        1
      ]
    },
    "trend": "lollipop",
    "summary": "review"
  },
  "cyberpunk-neon": {
    "title": "联赛胜率追踪",
    "dimension": "战队",
    "metric": "胜率",
    "unit": "%",
    "mode": "rate",
    "period": "周",
    "chart": "duel",
    "concept": "胜率以小局为单位，分母是该队的参赛局数。队伍在联赛中与不同对手交锋，两队的胜率可独立变化。",
    "steps": [
      [
        "赛程归档",
        "按比赛周记录赛果。"
      ],
      [
        "战队对照",
        "比较各队获胜的小局比例。"
      ],
      [
        "赛果复核",
        "核查周胜局与总局数。"
      ]
    ],
    "series": {
      "NOVA": [
        51,
        58,
        61,
        60,
        66,
        70
      ],
      "ECHO": [
        62,
        53,
        57,
        51,
        55,
        48
      ]
    },
    "trend": "teams",
    "summary": "match"
  },
  "retro-tv": {
    "title": "黄金时段收视表现",
    "dimension": "节目",
    "metric": "平均收视份额",
    "unit": "%",
    "mode": "mean",
    "period": "日",
    "chart": "ranking",
    "concept": "收视份额衡量播出时段内观看该节目的观众占当时电视观众的比例。示例按播出场次等权比较。",
    "steps": [
      [
        "节目播出",
        "追踪每日黄金档表现。"
      ],
      [
        "节目比较",
        "比较不同场次的收视份额。"
      ],
      [
        "场次复核",
        "查看各节目每日份额。"
      ]
    ],
    "series": {
      "新闻现场": [
        12,
        13,
        12,
        14,
        15,
        14
      ],
      "城市夜谈": [
        15,
        16,
        18,
        19,
        21,
        20
      ],
      "电影时光": [
        11,
        12,
        14,
        13,
        12,
        14
      ]
    },
    "trend": "lollipop",
    "summary": "broadcast"
  },
  "vaporwave": {
    "title": "循环播放周榜",
    "dimension": "单曲",
    "metric": "循环播放量",
    "unit": "次",
    "mode": "sum",
    "period": "周",
    "chart": "donut",
    "concept": "循环播放量统计同一听众再次播放单曲的事件。结合单曲份额与周趋势，可区分持续收听和短期爆红。",
    "steps": [
      [
        "播放入库",
        "按周收集重复播放。"
      ],
      [
        "曲目排名",
        "比较单曲重复播放的贡献。"
      ],
      [
        "播放复核",
        "核查曲目周度事件数。"
      ]
    ],
    "series": {
      "Night Drive": [
        320,
        430,
        512,
        641,
        690,
        615
      ],
      "Afterglow": [
        240,
        330,
        451,
        470,
        480,
        420
      ],
      "Neon Sky": [
        180,
        235,
        289,
        301,
        350,
        390
      ]
    },
    "trend": "area",
    "summary": "record"
  },
  "corporate-clean": {
    "title": "业务线经营损益",
    "dimension": "业务线",
    "metric": "经营利润",
    "unit": "万元",
    "mode": "sum",
    "period": "月",
    "chart": "bars",
    "concept": "经营利润是同期经营收入扣除对应成本费用后的余额。负数表示经营亏损，应结合所属业务线与月份排查。",
    "steps": [
      [
        "按月结账",
        "观察合计利润变化。"
      ],
      [
        "分部核算",
        "比较各业务线经营利润。"
      ],
      [
        "分账复核",
        "查看各分部当月利润记录。"
      ]
    ],
    "series": {
      "订阅": [
        33,
        38,
        40,
        45,
        46,
        49
      ],
      "实施": [
        4,
        6,
        8,
        7,
        9,
        9
      ],
      "硬件": [
        -5,
        -4,
        -3,
        -6,
        -2,
        -2
      ]
    },
    "trend": "columns",
    "summary": "profit"
  },
  "academic-paper": {
    "title": "门诊分流方案评估",
    "dimension": "分流方案",
    "metric": "候诊改善",
    "unit": "分钟",
    "mode": "mean",
    "period": "周",
    "chart": "range",
    "concept": "改善定义为配对观测中常规流程耗时减去分流后耗时，正值表示缩短。组间均值用于描述本样本，解释效果时还需考虑不确定性。",
    "steps": [
      [
        "配对采样",
        "按观察周整理配对记录。"
      ],
      [
        "方案比较",
        "比较各方案平均改善分钟数。"
      ],
      [
        "观测复核",
        "查看每个配对样本的差值。"
      ]
    ],
    "series": {
      "方案 A": [
        -0.5,
        0.3,
        0.6,
        0.1,
        0.8,
        0.4
      ],
      "方案 B": [
        0.5,
        0.8,
        1.1,
        0.6,
        1.4,
        0.9
      ],
      "方案 C": [
        1.4,
        1.8,
        1.1,
        1.7,
        2.1,
        1.9
      ]
    },
    "trend": "lollipop",
    "summary": "abstract"
  },
  "news-broadcast": {
    "title": "通车事件舆情观察",
    "dimension": "平台",
    "metric": "提及量",
    "unit": "条",
    "mode": "sum",
    "period": "时",
    "chart": "grouped",
    "concept": "提及量按公开内容的发布时间归档，每条内容按发布平台归属。短时上升说明讨论更密集，不能单凭数量判断情绪倾向。",
    "steps": [
      [
        "消息采集",
        "按小时追踪讨论热度。"
      ],
      [
        "平台聚类",
        "比较传播渠道的提及数。"
      ],
      [
        "发布复核",
        "核查平台分时计数。"
      ]
    ],
    "series": {
      "社交平台": [
        9,
        15,
        42,
        67,
        56,
        37
      ],
      "新闻网站": [
        4,
        7,
        14,
        22,
        18,
        10
      ],
      "城市论坛": [
        2,
        4,
        10,
        17,
        15,
        12
      ]
    },
    "trend": "columns",
    "summary": "headline"
  },
  "cartesian": {
    "title": "试制工序计时研究",
    "dimension": "工序",
    "metric": "完成耗时",
    "unit": "分钟",
    "mode": "mean",
    "period": "周",
    "concept": "各工序每周各取一个标准件计时，每条记录代表一次观测。指标为所选观测值的算术平均，可按工序比较同口径耗时。",
    "steps": [
      [
        "周度归集",
        "查看各周完成耗时。"
      ],
      [
        "工序对照",
        "比较同口径的工序数据。"
      ],
      [
        "明细核查",
        "核对所选期间与工序的记录。"
      ]
    ],
    "series": {
      "成型": [
        32,
        30,
        31,
        28,
        29,
        26
      ],
      "装配": [
        44,
        41,
        45,
        38,
        36,
        35
      ],
      "检验": [
        17,
        16,
        18,
        16,
        15,
        15
      ]
    },
    "chart": "range",
    "trend": "line",
    "summary": "measurement"
  },
  "signal": {
    "title": "合同回款月度简报",
    "dimension": "客户组",
    "metric": "到账回款",
    "unit": "万元",
    "mode": "sum",
    "period": "月",
    "concept": "以银行到账日归月，按合同所属客户组汇总。所选期间合计反映实际收款规模，可下钻到客户组逐月核对。",
    "steps": [
      [
        "月度归集",
        "查看各月到账回款。"
      ],
      [
        "客户组对照",
        "比较同口径的客户组数据。"
      ],
      [
        "明细核查",
        "核对所选期间与客户组的记录。"
      ]
    ],
    "series": {
      "战略客户": [
        75,
        68,
        82,
        79,
        91,
        98
      ],
      "成长客户": [
        38,
        43,
        41,
        52,
        49,
        58
      ],
      "渠道伙伴": [
        25,
        29,
        27,
        31,
        35,
        33
      ]
    },
    "chart": "bars",
    "trend": "area",
    "summary": "receipts"
  },
  "raw-grid": {
    "title": "编辑部发稿追踪",
    "dimension": "栏目",
    "metric": "发布篇数",
    "unit": "篇",
    "mode": "sum",
    "period": "周",
    "concept": "以文章首次正式发布的日期归周，每篇只属于一个主栏目。修订与转载不另计，明细可用于核对各栏目的供稿节奏。",
    "steps": [
      [
        "周度归集",
        "查看各周发布篇数。"
      ],
      [
        "栏目对照",
        "比较同口径的栏目数据。"
      ],
      [
        "明细核查",
        "核对所选期间与栏目的记录。"
      ]
    ],
    "series": {
      "城市": [
        12,
        14,
        11,
        16,
        18,
        17
      ],
      "设计": [
        8,
        11,
        9,
        13,
        10,
        14
      ],
      "现场": [
        16,
        15,
        18,
        17,
        21,
        20
      ]
    },
    "chart": "bars",
    "trend": "columns",
    "summary": "cards"
  },
  "editorial-forest": {
    "title": "自然展览观众月志",
    "dimension": "展区",
    "metric": "入场量",
    "unit": "人次",
    "mode": "sum",
    "period": "月",
    "concept": "按展区入口计数，每次进入记一人次。各展区加总表示参观人次，同一位观众游览多个展区会分别计数。",
    "steps": [
      [
        "月度归集",
        "查看各月入场量。"
      ],
      [
        "展区对照",
        "比较同口径的展区数据。"
      ],
      [
        "明细核查",
        "核对所选期间与展区的记录。"
      ]
    ],
    "series": {
      "林地": [
        320,
        350,
        418,
        475,
        502,
        530
      ],
      "湿地": [
        210,
        245,
        270,
        312,
        355,
        338
      ],
      "草甸": [
        180,
        200,
        225,
        268,
        296,
        315
      ]
    },
    "chart": "bars",
    "trend": "line",
    "summary": "headline"
  },
  "hud-sci-fi-fui": {
    "title": "天文台遥测接收",
    "dimension": "仪器",
    "metric": "有效帧数",
    "unit": "帧",
    "mode": "sum",
    "period": "时",
    "concept": "每小时每台仪器计划回传 200 帧。接收端按帧号去重，只计校验通过的帧。选择时段或仪器，可追溯总量变化来自哪一路。",
    "steps": [
      [
        "分时接收",
        "先看各时段合计收到的有效帧数。"
      ],
      [
        "仪器对照",
        "在同一时段比较三台仪器的回传量。"
      ],
      [
        "记录复核",
        "按仪器逐时核对接收记录。"
      ]
    ],
    "series": {
      "成像仪": [
        176,
        183,
        190,
        188,
        195,
        198
      ],
      "光谱仪": [
        168,
        174,
        159,
        181,
        185,
        192
      ],
      "测光仪": [
        183,
        186,
        188,
        179,
        191,
        186
      ]
    },
    "quota": 200,
    "chart": "links",
    "trend": "line",
    "summary": "telemetry"
  },
  "neumorphism": {
    "title": "正念练习记录",
    "dimension": "课程",
    "metric": "完成练习",
    "unit": "次",
    "period": "周",
    "series": {
      "呼吸": [
        82,
        91,
        88,
        102,
        98,
        112
      ],
      "专注": [
        54,
        57,
        65,
        68,
        63,
        74
      ],
      "入眠": [
        71,
        66,
        68,
        78,
        84,
        81
      ]
    },
    "chart": "courses",
    "trend": "line",
    "mode": "sum",
    "summary": "practice",
    "concept": "每行记录一个课程在一个时段的完成练习（次），各期按课程分别汇总。选择课程或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看完成练习随时间的变化。"
      ],
      [
        "课程对照",
        "在同一期间比较各课程。"
      ],
      [
        "核对明细",
        "逐行检查完成练习的记录。"
      ]
    ]
  },
  "brutalism": {
    "title": "独立刊物发行",
    "dimension": "渠道",
    "metric": "发行册数",
    "unit": "册",
    "period": "月",
    "series": {
      "书店": [
        130,
        144,
        116,
        172,
        154,
        181
      ],
      "展会": [
        80,
        22,
        95,
        36,
        118,
        70
      ],
      "邮寄": [
        49,
        58,
        66,
        63,
        72,
        85
      ]
    },
    "chart": "channels",
    "trend": "columns",
    "mode": "sum",
    "summary": "edition",
    "concept": "每行记录一个渠道在一个时段的发行册数（册），各期按渠道分别汇总。选择渠道或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看发行册数随时间的变化。"
      ],
      [
        "渠道对照",
        "在同一期间比较各渠道。"
      ],
      [
        "核对明细",
        "逐行检查发行册数的记录。"
      ]
    ]
  },
  "retro-futurism": {
    "title": "合成器音乐节收听",
    "dimension": "频道",
    "metric": "收听时长",
    "unit": "小时",
    "period": "日",
    "series": {
      "霓虹城": [
        310,
        332,
        301,
        385,
        412,
        439
      ],
      "夜行线": [
        220,
        246,
        254,
        239,
        281,
        299
      ],
      "回声谷": [
        154,
        162,
        149,
        190,
        205,
        198
      ]
    },
    "chart": "frequencies",
    "trend": "area",
    "mode": "sum",
    "summary": "airplay",
    "concept": "每行记录一个频道在一个时段的收听时长（小时），各期按频道分别汇总。选择频道或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看收听时长随时间的变化。"
      ],
      [
        "频道对照",
        "在同一期间比较各频道。"
      ],
      [
        "核对明细",
        "逐行检查收听时长的记录。"
      ]
    ]
  },
  "bento-box-grid": {
    "title": "创作空间资源使用",
    "dimension": "资源",
    "metric": "预约时长",
    "unit": "小时",
    "period": "周",
    "series": {
      "影棚": [
        74,
        80,
        77,
        89,
        83,
        95
      ],
      "剪辑室": [
        55,
        52,
        61,
        58,
        69,
        64
      ],
      "配音间": [
        31,
        35,
        33,
        42,
        38,
        46
      ]
    },
    "chart": "treemap",
    "trend": "columns",
    "mode": "sum",
    "summary": "cards",
    "concept": "每行记录一个资源在一个时段的预约时长（小时），各期按资源分别汇总。选择资源或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看预约时长随时间的变化。"
      ],
      [
        "资源对照",
        "在同一期间比较各资源。"
      ],
      [
        "核对明细",
        "逐行检查预约时长的记录。"
      ]
    ]
  },
  "organic-biophilic": {
    "title": "社区花园采收",
    "dimension": "作物",
    "metric": "采收重量",
    "unit": "千克",
    "period": "周",
    "series": {
      "叶菜": [
        48,
        56,
        53,
        61,
        58,
        65
      ],
      "番茄": [
        24,
        29,
        35,
        32,
        41,
        46
      ],
      "香草": [
        12,
        15,
        13,
        18,
        16,
        21
      ]
    },
    "chart": "bars",
    "trend": "area",
    "mode": "sum",
    "summary": "harvest",
    "concept": "叶菜、番茄与香草按周称重入账。选择作物或周次，可核对每一笔采收记录。",
    "steps": [
      [
        "查看走势",
        "先看采收重量随时间的变化。"
      ],
      [
        "作物对照",
        "在同一期间比较各作物。"
      ],
      [
        "核对明细",
        "逐行检查采收重量的记录。"
      ]
    ]
  },
  "pixel-art": {
    "title": "像素街机关卡",
    "dimension": "关卡",
    "metric": "通关次数",
    "unit": "次",
    "period": "日",
    "series": {
      "森林": [
        386,
        411,
        395,
        438,
        424,
        466
      ],
      "洞穴": [
        264,
        287,
        273,
        305,
        296,
        319
      ],
      "城堡": [
        147,
        159,
        152,
        178,
        166,
        192
      ]
    },
    "chart": "levels",
    "trend": "steps",
    "mode": "sum",
    "summary": "clears",
    "concept": "每行记录一个关卡在一个时段的通关次数（次），各期按关卡分别汇总。选择关卡或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看通关次数随时间的变化。"
      ],
      [
        "关卡对照",
        "在同一期间比较各关卡。"
      ],
      [
        "核对明细",
        "逐行检查通关次数的记录。"
      ]
    ]
  },
  "e-ink-paper": {
    "title": "数字报刊阅读",
    "dimension": "版面",
    "metric": "完读篇次",
    "unit": "篇次",
    "period": "日",
    "series": {
      "文化": [
        215,
        238,
        226,
        249,
        241,
        263
      ],
      "科学": [
        173,
        184,
        196,
        187,
        208,
        217
      ],
      "随笔": [
        126,
        137,
        129,
        148,
        140,
        157
      ]
    },
    "chart": "dots",
    "trend": "line",
    "mode": "sum",
    "summary": "cards",
    "concept": "每行记录一个版面在一个时段的完读篇次（篇次），各期按版面分别汇总。选择版面或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看完读篇次随时间的变化。"
      ],
      [
        "版面对照",
        "在同一期间比较各版面。"
      ],
      [
        "核对明细",
        "逐行检查完读篇次的记录。"
      ]
    ]
  },
  "gen-z-chaos-maximalism": {
    "title": "潮流企划互动",
    "dimension": "栏目",
    "metric": "分享次数",
    "unit": "次",
    "period": "日",
    "series": {
      "穿搭": [
        373,
        418,
        390,
        467,
        451,
        504
      ],
      "现场": [
        281,
        266,
        319,
        302,
        347,
        371
      ],
      "幕后": [
        136,
        152,
        144,
        168,
        160,
        183
      ]
    },
    "chart": "ranking",
    "trend": "line",
    "mode": "sum",
    "summary": "shares",
    "concept": "每行记录一个栏目在一个时段的分享次数（次），各期按栏目分别汇总。选择栏目或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看分享次数随时间的变化。"
      ],
      [
        "栏目对照",
        "在同一期间比较各栏目。"
      ],
      [
        "核对明细",
        "逐行检查分享次数的记录。"
      ]
    ]
  },
  "anti-polish-raw-aesthetic": {
    "title": "手作集市交付",
    "dimension": "品类",
    "metric": "交付件数",
    "unit": "件",
    "period": "周",
    "series": {
      "陶杯": [
        38,
        44,
        40,
        49,
        46,
        53
      ],
      "织物": [
        27,
        25,
        32,
        29,
        36,
        34
      ],
      "纸品": [
        51,
        58,
        54,
        64,
        61,
        69
      ]
    },
    "chart": "swatches",
    "trend": "line",
    "mode": "sum",
    "summary": "workshop",
    "concept": "每行记录一个品类在一个时段的交付件数（件），各期按品类分别汇总。选择品类或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看交付件数随时间的变化。"
      ],
      [
        "品类对照",
        "在同一期间比较各品类。"
      ],
      [
        "核对明细",
        "逐行检查交付件数的记录。"
      ]
    ]
  },
  "chromatic-aberration-rgb-split": {
    "title": "现场影像点播",
    "dimension": "节目",
    "metric": "点播次数",
    "unit": "次",
    "period": "日",
    "series": {
      "红移": [
        408,
        441,
        425,
        469,
        454,
        491
      ],
      "相位": [
        316,
        302,
        343,
        327,
        362,
        375
      ],
      "噪点": [
        194,
        209,
        201,
        224,
        216,
        237
      ]
    },
    "chart": "replayMeters",
    "trend": "line",
    "mode": "sum",
    "summary": "replays",
    "concept": "每行记录一个节目在一个时段的点播次数（次），各期按节目分别汇总。选择节目或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看点播次数随时间的变化。"
      ],
      [
        "节目对照",
        "在同一期间比较各节目。"
      ],
      [
        "核对明细",
        "逐行检查点播次数的记录。"
      ]
    ]
  },
  "vintage-analog-retro-film": {
    "title": "胶片影展入场",
    "dimension": "单元",
    "metric": "入场人次",
    "unit": "人次",
    "period": "日",
    "series": {
      "修复片": [
        116,
        123,
        113,
        137,
        129,
        144
      ],
      "纪录片": [
        82,
        76,
        90,
        85,
        98,
        103
      ],
      "短片集": [
        57,
        64,
        60,
        71,
        68,
        77
      ]
    },
    "chart": "reelMeters",
    "trend": "line",
    "mode": "sum",
    "summary": "screenings",
    "concept": "每行记录一个单元在一个时段的入场人次（人次），各期按单元分别汇总。选择单元或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看入场人次随时间的变化。"
      ],
      [
        "单元对照",
        "在同一期间比较各单元。"
      ],
      [
        "核对明细",
        "逐行检查入场人次的记录。"
      ]
    ]
  },
  "swiss-modern": {
    "title": "仓库出库周报",
    "dimension": "仓库",
    "metric": "出库单量",
    "unit": "单",
    "mode": "sum",
    "period": "周",
    "concept": "以完成出库扫描的日期归周。每单仅计一次，取消单不计入。比较各仓出库量时，可点击周次查看同周的明细。",
    "steps": [
      [
        "周度归集",
        "查看各周出库单量。"
      ],
      [
        "仓库对照",
        "比较同口径的仓库数据。"
      ],
      [
        "明细核查",
        "核对所选期间与仓库的记录。"
      ]
    ],
    "series": {
      "中心仓": [
        420,
        448,
        411,
        472,
        501,
        518
      ],
      "东区仓": [
        305,
        318,
        330,
        314,
        341,
        355
      ],
      "南区仓": [
        254,
        270,
        261,
        295,
        282,
        313
      ]
    },
    "chart": "bars",
    "trend": "line",
    "summary": "cards"
  },
  "soft-ui-evolution": {
    "title": "健康随访工作台",
    "dimension": "服务组",
    "metric": "完成随访",
    "unit": "次",
    "period": "周",
    "series": {
      "睡眠": [
        67,
        73,
        70,
        79,
        82,
        77
      ],
      "营养": [
        91,
        86,
        99,
        95,
        104,
        110
      ],
      "运动": [
        58,
        62,
        55,
        68,
        65,
        72
      ]
    },
    "chart": "courses",
    "trend": "line",
    "mode": "sum",
    "summary": "practice",
    "concept": "每行记录一个服务组在一个时段的完成随访（次），各期按服务组分别汇总。选择服务组或时段，可核对对应的图表与明细。",
    "steps": [
      [
        "查看走势",
        "先看完成随访随时间的变化。"
      ],
      [
        "服务组对照",
        "在同一期间比较各服务组。"
      ],
      [
        "核对明细",
        "逐行检查完成随访的记录。"
      ]
    ]
  }
};
const publishedPrompts = {
  "swiss-grid": "请采用「瑞士网格」（swiss-grid）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n区域经营对标、设计机构项目复盘、跨团队绩效简报。适合把同口径指标放在统一基线上，快速读出排名与差距。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #111111，正向用 #0f8a2f，负向用 #d6001c；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n白底铺极淡的十二栏竖线，栏线与正文分栏实际对齐。以粗黑横线定栏目、细灰线定行，采用 Helvetica 感无衬线体、左齐粗标题和按位对齐的数字。宽屏可将标题与统计期间非对称排版，窄屏依阅读顺序叠放。\n信号红 #D6001C 突出主读数和主趋势。排名从同一零点起绘，默认领先项用红，点选后红色跟随选中项，其余条用灰阶。构成图可用红色配灰阶，热力图以白到浅红表示量级。图表背景清淡，单位紧跟读数。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #ffffff，表面 #ffffff，主文字 #111111，次级文字 #444444。主色 #d6001c，主色底文字 #ffffff，辅助色 #111111、#888888。正文字体 'Inter','Helvetica Neue',Helvetica,'Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 41px / 22px，并排分析图的列间距 0px / 20px，分析卡内边距 14px 0px 0px / 14px 0px 0px。\n分析卡表面使用 transparent，border-top: 3px solid #111111；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n主标题使用 Inter, \"Helvetica Neue\", Helvetica, sans-serif，字重 800，桌面约 70px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "terminal-green": "请采用「终端绿屏」（terminal-green）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n服务运维值班、构建日志分析、命令行工具使用监测。适合沿时间线追查异常，从状态读数下钻到事件记录。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #8cff9a，正向用 #00ff88，负向用 #ff6464；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用近黑底和绿色等宽字排成一块连续终端，标题可用命令行前缀，小字给出上下文。用短标签、方括号状态、时间戳和细绿分隔线形成阅读顺序。\n指标沿同一读数带排列，日志与趋势共享面板边界；桌面可并排，窄屏纵排。细亮绿线显示趋势，轻微辉光集中在当前信号。长表按列对齐，状态同时写明文字。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #030a04，表面 #0a1b10，主文字 #8cff9a，次级文字 #4bd17a。主色 #00ff88，主色底文字 #0b1024，辅助色 #67ffd0、#b6ff6b。正文字体 'JetBrains Mono','IBM Plex Mono',monospace，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 2px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 0px / 0px，并排分析图的列间距 0px / 0px，分析卡内边距 20px / 12px。\n分析卡表面使用 transparent，border-top: 0；border-right: 1px solid rgba(0, 255, 120, 0.22)；border-bottom: 0；border-left: 0，box-shadow: none。\n独立趋势区参考 transparent 底、border: 0、box-shadow: none。\n主标题使用 \"JetBrains Mono\", monospace，字重 750，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "soft-pastel": "请采用「柔和马卡龙」（soft-pastel）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n消费产品体验调研、门店服务等待分析、会员关怀。适合向非技术读者解释体验变化和人群差异。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #3a1f33，正向用 #9dd9a3，负向用 #ef9a9a；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n采用粉、蓝、杏色分区和宽松圆角卡片。用深梅色标注数值，在柔和底色上保留清晰层级。 本示例采用粉色纸面上的淡紫圆弧，可结合实际行业选择同类图形，在留白处延续这一风格。\n背景 #fdf7fb，表面 #ffffff，主文字 #3a1f33，次级文字 #6b4d62。主色 #f49bb8，主色底文字 #0b1024，辅助色 #b5d5f0、#f7d08a。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 18px，趋势区 18px，明细区 18px，筛选控件 16px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 1px solid rgba(120, 70, 110, 0.12)，box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 750，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "bauhaus": "请采用「包豪斯」（bauhaus）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n基础设计教学、艺术展览参与分析、创意课程作品评审。适合对照展区、媒材或课程群组的参与结构。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #111111，正向用 #1b8c3c，负向用 #e03c27；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用圆、半圆与矩形组织模块，采用黑色实线、直角卡片。红黄蓝区分数据系列，数字使用稳定的字重与间距。 本示例采用原色矩形、四分之一圆和三角形，可结合实际行业选择同类图形，在留白处延续这一风格。\n背景 #f4efe3，表面 #ffffff，主文字 #111111，次级文字 #333333。主色 #e03c27，主色底文字 #000000，辅助色 #f4c430、#1d4eaf。正文字体 'Space Grotesk','Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #111111，box-shadow: #111111 3px 3px 0px 0px。\n主标题使用 \"Archivo Black\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "editorial-serif": "请采用「衬线编辑部」（editorial-serif）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n品牌内容复盘、深度报道阅读分析、出版选题评估。适合把编辑判断、读者数据与文字证据放在一起阅读。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #1b1410，正向用 #3f7d4f，负向用 #8a2a1c；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用带斜体的衬线大标题、报刊式栏线与短图注。主数据用砖红色，暖纸色页面保留宽页边距。\n背景 #faf7f2，表面 #ffffff，主文字 #1b1410，次级文字 #5c4a3e。主色 #8a2a1c，主色底文字 #ffffff，辅助色 #c97a4a、#1b1410。正文字体 'Playfair Display','Noto Serif SC',serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 2px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px 0px / 13px 0px。\n分析卡表面使用 transparent，border-top: 1px solid #5c4a3e；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n主标题使用 Georgia, \"Songti SC\", serif，字重 750，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "tokyo-night": "请采用「东京之夜」（tokyo-night）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n基础设施容量评估、跨区链路性能、开发平台运行日报。适合在同一时间尺度上对照负载、延迟和异常时段。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #c0caf5，正向用 #9ece6a，负向用 #f7768e；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n页首以深靛向灰紫微渐变，右侧铺低对比弧线，左侧用偏白粗标题与冰蓝小字。正文使用近黑靛色画布和安静的深色网格，图表坐落在略亮的靛蓝圆角面板中。\n关键数字用等宽字沿基线排列。主趋势用亮蓝实线与圆点，参照序列用淡紫虚线与菱形，图例写明两者口径。将可选的明细分组贴近对比图；选中后，趋势、读数和明细同步。手机上让主图先于分组对照。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #1a1b26，表面 #24283b，主文字 #c0caf5，次级文字 #a9b1d6。主色 #7aa2f7，主色底文字 #0b1024，辅助色 #bb9af7、#7dcfff。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 12px，趋势区 12px，明细区 12px，筛选控件 8px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 23px / 14px，并排分析图的列间距 23px / 14px，分析卡内边距 23px / 14px。\n分析卡表面使用 #24283b，border: 1px solid rgba(192, 202, 245, 0.12)，box-shadow: none。\n独立趋势区参考 transparent 底、border: 1px solid rgba(192, 202, 245, 0.12)、box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 680，桌面约 58px、手机约 32px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "midcentury": "请采用「世纪中叶」（midcentury）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n家居设计系列评估、设计史展览、复古品牌经营回顾。适合像阅读产品图录一样比较不同系列的表现。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #201810，正向用 #5a7a3a，负向用 #c7502a；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n奶油色纸面铺极淡颗粒；标题用焦橙色粗衬线字，眉题用青绿色小字。桌面在标题右侧用芥末黄圆盘、青绿扇形、焦橙错位矩形和短斜线构成抽象印刷图案；窄屏将它缩成说明下方的小装饰。此构图可直接用于不同业务。\n主指标可用深青绿实底与奶油白大数字。用直边色块、细棕边和轻微错位硬影组织次级组件；分类用易辨的形状和色样，在趋势、比较和图例中为同一类别保留同一颜色。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #f3ead8，表面 #f9f2e0，主文字 #201810，次级文字 #5a4830。主色 #d4902a，主色底文字 #0b1024，辅助色 #2a7a7f、#c7502a。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 2px，趋势区 2px，明细区 2px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 28px / 18px，并排分析图的列间距 28px / 18px，分析卡内边距 24px 0px / 15px 0px。\n分析卡表面使用 transparent，border-top: 2px solid rgba(60, 40, 20, 0.4)；border-right: 0px solid rgba(60, 40, 20, 0.4)；border-bottom: 0px solid rgba(60, 40, 20, 0.4)；border-left: 0px solid rgba(60, 40, 20, 0.4)，box-shadow: none。\n独立趋势区参考 #f9f2e0 底、border-top: 4px solid #c7502a；border-right: 0；border-bottom: 0；border-left: 0、box-shadow: none。\n主标题使用 \"Playfair Display\", \"Noto Serif SC\", serif，字重 700，桌面约 65px、手机约 34px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "glassmorphism": "请采用「玻璃拟态」（glassmorphism）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n数字产品发布、功能采用分析、协作工具体验复盘。适合从总体使用情况逐层查看功能表现和用户分群。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #f2f4ff，正向用 #86efac，负向用 #fca5a5；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n在午夜蓝画布边缘放置冰蓝、淡紫的折射光球，允许光球越出画面。标题落在暗面留白处，字面从白色过渡至淡冰蓝，说明使用清晰浅色。让同一片背景光延伸到数据面板后，在玻璃边缘看出清晰与朦胧的变化。\n用约 28px 的背景模糊、半透明渐变、顶部细高光与柔影构成磨砂玻璃；缺少模糊支持时加深面板底色。把主指标、计算依据和关联趋势放在一块连续玻璃面上。主趋势用冰蓝实线与浅填充，比较控件用淡紫标识选中。明细使用更深表面与固定表头；手机让指标和趋势上下排列，同一块玻璃连续承托两者。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #0b1024，表面 rgba(255,255,255,.06)，主文字 #f2f4ff，次级文字 #c3c8e6。主色 #7dd3fc，主色底文字 #0b1024，辅助色 #c084fc、#f0abfc。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 22px，趋势区 0px，明细区 22px，筛选控件 12px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 22px / 14px，并排分析图的列间距 22px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 rgba(22, 32, 58, 0.32)，border-top: 1px solid rgba(231, 237, 255, 0.42)；border-right: 1px solid rgba(207, 221, 255, 0.22)；border-bottom: 1px solid rgba(207, 221, 255, 0.22)；border-left: 1px solid rgba(207, 221, 255, 0.22)，box-shadow: rgba(2, 6, 23, 0.22) 0px 14px 34px 0px, rgba(255, 255, 255, 0.063) 0px 1px 0px 0px inset。\n独立趋势区参考 transparent 底、border: 0、box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 640，桌面约 63px、手机约 34px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "neo-brutalism": "请采用「新野兽主义」（neo-brutalism）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n创业路演、增长实验复盘、独立品牌发布。适合突出一个关键判断，再对照实验组、渠道或阶段贡献。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #000000，正向用 #00b36b，负向用 #ff3a30；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用厚黑边和无模糊偏移阴影塑造按钮与卡片，亮黄突出核心数据，粉色和蓝色区分对照组。\n背景 #fffef0，表面 #ffffff，主文字 #000000，次级文字 #222222。主色 #ffd400，主色底文字 #0b1024，辅助色 #ff5ca8、#3a7cff。正文字体 'Space Grotesk','Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 6px，趋势区 6px，明细区 6px，筛选控件 4px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #000000，box-shadow: #000000 3px 3px 0px 0px。\n主标题使用 \"Archivo Black\", \"Space Grotesk\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "arctic-cool": "请采用「极地冷调」（arctic-cool）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n预算执行、资源配置评估、金融经营汇报。适合并读实绩、目标与偏差，清楚标明金额及统计期间。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #0e1f33，正向用 #1aaf84，负向用 #c5485a；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n以浅冰蓝到薄荷青的柔和渐变铺满页首，深石板蓝标题左对齐。三项预算读数在同一白色横带中按基线对齐，单位靠近数值。偏差图使用共用的预算中线，以方向和带符号数值区分超支与结余。冷蓝柱和青色虚线分别表达单期实绩和滚动执行率。窄屏优先保留基准线和读数。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #f2f6fb，表面 #ffffff，主文字 #0e1f33，次级文字 #3a5778。主色 #1e6fb0，主色底文字 #ffffff，辅助色 #17b1b1、#6f8aa6。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 12px，趋势区 12px，明细区 12px，筛选控件 10px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 24px / 15px，并排分析图的列间距 24px / 15px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 1px solid #d5e3ee，box-shadow: rgba(51, 73, 104, 0.03) 0px 4px 15px 0px。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 680，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "aurora": "请采用「极光流影」（aurora）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n数字产品首发、科技活动报名、发布期转化追踪。适合突出发布节点前后的增长趋势与阶段成果。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #e8f0ff，正向用 #5ef2c6，负向用 #ff8ab0；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n在午夜蓝画布上铺开从薄荷绿经冷蓝到紫色的极光光带。需要表达连续变化时，可让曲线沿时间轴渐变，下方以低透明度同色填充。让光带留在文字之外，次级信息以细分隔线排列。\n背景 #06091c，表面 rgba(255,255,255,.05)，主文字 #e8f0ff，次级文字 #b4c4e4。主色 #5ef2c6，主色底文字 #0b1024，辅助色 #7aa2ff、#c984ff。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 18px，趋势区 18px，明细区 18px，筛选控件 14px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 rgba(255, 255, 255, 0.05)，border: 1px solid rgba(180, 220, 255, 0.14)，box-shadow: none。\n独立趋势区参考 transparent 底、border-top: 3px solid #5ef2c6；border-right: 0；border-bottom: 0；border-left: 0、box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 750，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "sharp-mono": "请采用「硬朗黑白」（sharp-mono）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n经营目标达成、绩效对标、战略行动复盘。适合用高反差突出目标差额及优先处理的项目。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #000000，正向用 #008800，负向用 #ff0000；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用超粗字、直角模块与硬阴影。通过条纹、线型和标注区分黑白系列。\n背景 #ffffff，表面 #ffffff，主文字 #000000，次级文字 #1a1a1a。主色 #000000，主色底文字 #ffffff，辅助色 #000000、#ff2200。正文字体 'Archivo Black','Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #000000，box-shadow: #000000 3px 3px 0px 0px。\n主标题使用 \"Archivo Black\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "gruvbox-dark": "请采用「复古暗棕」（gruvbox-dark）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n工程效能周报、开发工具使用分析、构建与发布复盘。适合比较流水线各阶段耗时，并追查反复出现的瓶颈。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #ebdbb2，正向用 #b8bb26，负向用 #fb4934；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n暖炭棕画布配米黄色文字，标题清晰左齐，用赭黄色小字提示上下文。深浅棕色面板与细暖灰边组成连续的分析区。\n赭黄等宽大数字承载主读数。展示可相加的阶段时，用赭黄、浅黄、橄榄绿、灰青色段拼成一条总量带，色段下对齐名称、单位和数值。趋势可用橄榄绿，砖红留给异常。窄屏标签自然分行，阶段顺序保持一致。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #282828，表面 #3c3836，主文字 #ebdbb2，次级文字 #d5c4a1。主色 #fabd2f，主色底文字 #0b1024，辅助色 #fe8019、#b8bb26。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 12px，趋势区 12px，明细区 12px，筛选控件 4px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 26px / 14px。\n分析卡表面使用 #3c3836，border: 1px solid rgba(235, 219, 178, 0.14)，box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 750，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "catppuccin-latte": "请采用「拿铁浅调」（catppuccin-latte）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n研发迭代复盘、协作任务积压、开发者工具运营。适合并读各状态的待办快照、处理节奏与历史变化。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #4c4f69，正向用 #40a02b，负向用 #d20f39；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用奶灰底与白色工作区承托技术信息。页首用深蓝灰粗体与紫色等宽栏目名；同一块浅紫色工作板内放主读数与可选择的状态泳道。以淡紫、淡蓝、淡粉分别标记状态，短划线计数，文字注明数量与快照日期。小屏让泳道随宽度重排。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #eff1f5，表面 #ffffff，主文字 #4c4f69，次级文字 #6c6f85。主色 #8839ef，主色底文字 #ffffff，辅助色 #1e66f5、#ea76cb。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 14px，趋势区 14px，明细区 14px，筛选控件 10px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 24px / 15px，并排分析图的列间距 24px / 15px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 1px solid rgba(76, 79, 105, 0.14)，box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 780，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "magazine-bold": "请采用「大胆杂志」（magazine-bold）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n媒体传播复盘、品牌专题策划、杂志栏目评估。适合从主打选题切入，比较各内容的传播热度与受众反馈。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #0a0a0a，正向用 #2a6a2a，负向用 #c42a10；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n像排一期专题杂志那样组织页面：奶油色纸底，墨黑超大粗衬线标题，字距紧凑，眉题与短粗横线用橙色专色。标题直接落在纸面上，右缘可局部裁切抽象的橙色印刷网点；窄屏时收缩装饰，让标题和导语自然换行。\n将真实数据写成导读：用一块橙底黑字的重点栏突出一个发现、主读数和比较口径，相邻趋势用墨线，橙点直接标出峰值或所选值。排行可排成可点选的目录，序号、名称、数值沿基线对齐。辅助图和表格用细栏线组织，移动端按导读、主图、明细的顺序阅读。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #f5efe2，表面 #fbf6e8，主文字 #0a0a0a，次级文字 #2a2a2a。主色 #ea5a1a，主色底文字 #0b1024，辅助色 #0a0a0a、#c42a10。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 27px / 18px，并排分析图的列间距 27px / 18px，分析卡内边距 12px 0px 0px / 12px 0px 0px。\n分析卡表面使用 transparent，border-top: 2px solid #0a0a0a；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n主标题使用 \"Playfair Display\", \"Noto Serif SC\", \"Songti SC\", STSong, SimSun, Georgia, serif，字重 900，桌面约 97px、手机约 32px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "memphis-pop": "请采用「孟菲斯波普」（memphis-pop）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n潮流联名活动、年轻客群互动、创意市集运营。适合比较不同玩法、场次或合作品牌的参与热度。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #111111，正向用 #6ac04c，负向用 #ff3d8b；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用散点与几何碎片营造活泼感，图形采用平面撞色与清晰的粗标题，数据区域保持干净。 本示例采用圆点与粗折线，可结合实际行业选择同类图形，在留白处延续这一风格。\n背景 #fef6e8，表面 #ffffff，主文字 #111111，次级文字 #333333。主色 #ff3d8b，主色底文字 #0b1024，辅助色 #37c2d7、#ffcc00。正文字体 'Space Grotesk','Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 10px，趋势区 10px，明细区 10px，筛选控件 6px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #111111，box-shadow: #111111 3px 3px 0px 0px。\n主标题使用 \"Archivo Black\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "sunset-warm": "请采用「落日暖橙」（sunset-warm）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n目的地旅游、生活方式活动、节庆体验复盘。适合观察访问与消费节奏，解释不同时段或人群的偏好。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #2a160a，正向用 #5ea35a，负向用 #d94860；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n以浅杏、暖橙和珊瑚色叠出横向天际线，可用柔和日轮、远近色带表现日落层次。标题一侧叠暖白渐隐遮罩，用深棕大字和清晰的说明；换行业时可沿用抽象光色背景。\n指标沿浅杏色带排列，趋势以暖橙线和向下淡出的填充表现。分类比较用长度与直接标数表达；图例、说明和明细放在干净的暖白表面，少量圆角与柔和边界分区。手机上让长说明自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #fff7ef，表面 #ffffff，主文字 #2a160a，次级文字 #6b4630。主色 #e36a2d，主色底文字 #0b1024，辅助色 #f2a341、#d94860。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 18px，趋势区 18px，明细区 18px，筛选控件 12px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 23px / 15px。\n分析卡表面使用 #ffffff，border: 1px solid rgba(120, 60, 20, 0.12)，box-shadow: rgba(164, 86, 23, 0.063) 0px 5px 20px 0px。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 780，桌面约 63px、手机约 31px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "rose-pine": "请采用「玫瑰松林」（rose-pine）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n设计工作室交付复盘、创意资产管理、设计与研发协作。适合查看交付周期、验收状态和队列积压。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #e0def4，正向用 #31748f，负向用 #eb6f92；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n页首用深茄紫到烟紫的轻微渐变铺底，柔和玫瑰色衬线标题与说明左对齐，右侧留白。像设计审阅稿一样排版，数字与取值单位贴近，留白舒展。主读数与均值点用玫瑰色，观测区间用松青色细线，保留文字和端点。流程放在分析之后，明细表面保持素净。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #191724，表面 #26233a，主文字 #e0def4，次级文字 #c4b8d8。主色 #ebbcba，主色底文字 #0b1024，辅助色 #c4a7e7、#9ccfd8。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 14px，趋势区 14px，明细区 14px，筛选控件 10px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 23px / 14px，并排分析图的列间距 23px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #242133，border: 1px solid rgba(224, 222, 244, 0.12)，box-shadow: none。\n主标题使用 Georgia, \"Songti SC\", SimSun, serif，字重 520，桌面约 64px、手机约 32px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "cyberpunk-neon": "请采用「赛博霓虹」（cyberpunk-neon）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n电子竞技赛事、夜间演出运营、游戏社区活动。适合并读对阵或分组表现，标出关键轮次与转折点。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #f5f7ff，正向用 #39ff14，负向用 #ff2bd6；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n近黑画布上以暗紫、暗青光场形成纵深。页首可用抽象透视光带向一侧收束，标题置于暗面，粗字边缘仅作轻微粉青错位。光带可用渐变或内嵌图形绘制。\n两组可比较对象分别用霓虹粉和青，并用名称与点形辅助辨认。发光集中于短边、数据点和选中组件，正文与表格保持锐利。黄色虚线仅用于有业务依据的阈值，同时说明阈值含义。窄屏对照组件纵向排列。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #000000，表面 #0f0f1a，主文字 #f5f7ff，次级文字 #b4b8d4。主色 #ff2bd6，主色底文字 #0b1024，辅助色 #00f0ff、#f9f871。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 6px，趋势区 6px，明细区 6px，筛选控件 3px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 26px / 15px，并排分析图的列间距 20px / 14px，分析卡内边距 24px / 14px。\n分析卡表面使用 transparent，border: 1px solid #39354b，box-shadow: none。\n主标题使用 \"JetBrains Mono\", \"IBM Plex Mono\", monospace，字重 750，桌面约 70px、手机约 32px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "retro-tv": "请采用「复古电视」（retro-tv）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n电视栏目收视分析、经典节目策展、播出时段评估。适合沿节目表比较场次表现和观众变化。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #2a1a08，正向用 #3e8940，负向用 #c73a1f；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n页首保留暖奶油机壳色，赭红衬线标题配窄通风栅纹。让主图成为圆角显像管，底板用深暖棕、低对比静态扫描线和琥珀读数。旁边用节目单式行列排对比项和选择状态；小屏把选择栏移至屏幕下。辅助图表、正文与明细用干净纸面。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #f5ecd7，表面 #fbf5e2，主文字 #2a1a08，次级文字 #6b4a22。主色 #e67e14，主色底文字 #0b1024，辅助色 #c73a1f、#f2b544。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 10px，趋势区 22px / 29px，明细区 10px，筛选控件 6px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 23px / 14px，并排分析图的列间距 23px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #fbf5e2，border: 1px solid rgba(120, 70, 20, 0.22)，box-shadow: none。\n独立趋势区参考 transparent 底、border: 5px solid #6a5542、box-shadow: #160e08 0px 0px 24px 0px inset。\n主标题使用 Georgia, \"Songti SC\", SimSun, serif，字重 800，桌面约 65px、手机约 33px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "vaporwave": "请采用「蒸汽波」（vaporwave）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n音乐厂牌发行、流媒体播放分析、潮流文化活动。适合比较作品或艺人的传播曲线和循环收听表现。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #fdf0ff，正向用 #83efc7，负向用 #ff8cb5；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n以深紫到梅红光场营造唱片封面气氛，标题侧边放裁切条纹日轮和低对比透视网格。标题字面从浅粉过渡至青蓝，移动端弱化装饰。关键数字用实色紫底，主次分区像唱片封套与曲目清单；排名、名称、数量对齐，选中项用青色标记。趋势用粉青渐变，表格采用深紫实底。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #1a0938，表面 rgba(255,255,255,.06)，主文字 #fdf0ff，次级文字 #d4a8e8。主色 #ff6ec7，主色底文字 #0b1024，辅助色 #00f5ff、#ffd166。正文字体 'Space Grotesk','Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 10px，趋势区 10px，明细区 10px，筛选控件 10px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 23px / 14px，并排分析图的列间距 23px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #291540，border: 1px solid #684777，box-shadow: none。\n主标题使用 \"Space Grotesk\", Inter, \"Noto Sans SC\", sans-serif，字重 760，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "corporate-clean": "请采用「商务海军蓝」（corporate-clean）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n董事会经营月报、金融保险业务复盘、B2B 销售分析。适合按业务线拆解收入、成本、利润及其变动来源。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #0a2540，正向用 #0e9f6e，负向用 #dc2626；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用纯白底、海军蓝无衬线标题和短蓝横线建立董事会报告的阅读层级。先以同一基线呈现净额与可相加的构成，单位紧跟数字，再展示分部对比和期间走势。正负条共用零线并标注带符号的数值，亏损再配警示色。用淡蓝灰表头、细边和右对齐等宽数字方便核算；小屏优先保留单位、合计与选择状态。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #ffffff，表面 #ffffff，主文字 #0a2540，次级文字 #425466。主色 #0a2540，主色底文字 #ffffff，辅助色 #1d4ed8、#64748b。正文字体 'Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 5px，趋势区 5px，明细区 5px，筛选控件 4px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 23px / 14px，并排分析图的列间距 23px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 1px solid #d6dee6，box-shadow: none。\n主标题使用 Inter, \"Noto Sans SC\", sans-serif，字重 700，桌面约 48px、手机约 30px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "academic-paper": "请采用「学术论文」（academic-paper）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n临床服务研究、教学干预评估、学术会议结果汇报。适合在同一口径下呈现样本量、对照结果与研究局限。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #0a0a0a，正向用 #1a5a2a，负向用 #8a1a1a；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n按研究论文的阅读方式排版：浅纸底，居中衬线标题，说明承接研究对象与口径。结果摘要用完整句子给出样本量、关键数值与单位，另起一行交代计算方法。\n图表采用克制配色、细轴线和清晰图注。多幅图按阅读顺序编号，图题说明观测量，表格使用细横线与对齐的数字。桌面可并排阅读相关图，手机按图号纵排。只有数据支持时才描述统计差异。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #fdfcf8，表面 #ffffff，主文字 #0a0a0a，次级文字 #333333。主色 #1a3a7a，主色底文字 #ffffff，辅助色 #0a0a0a、#8a1a1a。正文字体 'Latin Modern Roman','Playfair Display','Noto Serif SC',Georgia,serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px 0px / 13px 0px。\n分析卡表面使用 transparent，border-top: 1px solid #333333；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n主标题使用 Georgia, \"Songti SC\", serif，字重 750，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "news-broadcast": "请采用「新闻播报」（news-broadcast）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n公共事件通报、交通运行播报、媒体舆情追踪。适合先交代时间和最新变化，再展开事件过程与来源。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #0a0a0a，正向用 #0e7c3a，负向用 #e11d2d；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用红色标记和粗体标题突出时效性，数据配上清晰的统计时间。\n背景 #ffffff，表面 #ffffff，主文字 #0a0a0a，次级文字 #3a3a3a。主色 #e11d2d，主色底文字 #ffffff，辅助色 #0a0a0a、#ffd100。正文字体 'Oswald','Inter','Noto Sans SC',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #0a0a0a，box-shadow: #0a0a0a 3px 3px 0px 0px。\n主标题使用 Oswald, Inter, \"Noto Sans SC\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "cartesian": "请采用「笛卡尔坐标」（Cartesian）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n制造工序研究、投资论点验证、咨询白皮书。适合将观察值、同类样本区间和方法注记放在一起核查。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #1a1a1a，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n以暖石色纸面、细宋体或古典衬线标题和灰褐色发丝线构成建筑研究图录。页首边缘以低对比度的规尺弧线提示制图感。用一张素净图版呈现测量区间与均值点，侧栏记录样本量、单位与极值，数字用衬线字。选择工序可查观测记录，小屏让图版与图注依次排列。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #ede8e0，表面 #f5f2eb，主文字 #1a1a1a，次级文字 #5a5149。主色 #6e594d，主色底文字 #ffffff，辅助色 #656d62、#89714c。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 24px / 15px，并排分析图的列间距 24px / 15px，分析卡内边距 20px / 13px。\n分析卡表面使用 #f5f2eb，border-top: 1px solid #c6baab；border-right: 0px solid #c6baab；border-bottom: 0px solid #c6baab；border-left: 0px solid #c6baab，box-shadow: none。\n主标题使用 \"Playfair Display\", Georgia, \"Songti SC\", SimSun, serif，字重 400，桌面约 65px、手机约 33px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "signal": "请采用「信号简报」（Signal）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n董事会财务简报、投资人经营更新、政策执行进度报告。适合用一句期间判断领起趋势、比较和可追溯的明细。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #f0ece3，正向用 #a5dbbc，负向用 #f9b4af；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n按机构财经刊物排版。用奶油色纸面承托简短刊名与等宽年月。把当期事实写成一句头条，墨色衬线正体陈述主题，深古金斜体强调数字和单位。导语用所选客户和上期实绩解释变化，样本首期注明起点。筛选紧随导语。转到带极淡方格的海军蓝证据页，主栏用细金线展示趋势并标注所选月份；旁栏列期间总额和客户贡献，复核明细回到浅纸色。小屏将头条的数字与单位一起换行，趋势、旁栏与账目依次展开。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #1c2644，表面 #232f55，主文字 #f0ece3，次级文字 #bac3d3。主色 #e1bd81，主色底文字 #171d2c，辅助色 #98b5d7、#c89db7。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 24px / 15px，并排分析图的列间距 24px / 15px，分析卡内边距 20px / 13px。\n分析卡表面使用 #202c48，border-top: 1px solid #49546b；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n独立趋势区参考 transparent 底、border: 0、box-shadow: none。\n主标题使用 \"Source Serif 4\", Georgia, \"Songti SC\", SimSun, serif，字重 550，桌面约 79px、手机约 38px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "raw-grid": "请采用「粗线网格」（Raw Grid）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n创始人路演、独立出版进度、创意提案复盘。适合让交付量、进度和待决事项在短时间内被读清。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #0a0a0a，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用粗黑框、直角和短硬阴影界定模块。粉红、淡绿卡面配黑字；趋势和对比使用黑色实线，比较标出实际数值，表格列界与标题对齐。\n背景 #ffffff，表面 #ffffff，主文字 #0a0a0a，次级文字 #333333。主色 #121212，主色底文字 #ffffff，辅助色 #854746、#486046。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #333333，box-shadow: #333333 3px 3px 0px 0px。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "editorial-forest": "请采用「森林社论」（Editorial Forest）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n自然展览观众分析、创意机构季报、文化项目研究回顾。适合用刊首观点串联观察数据、参与趋势和现场记录。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #202c1d，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n把页首做成铺满整个看板宽度的深林绿刊头，背景延伸至上沿和左右边缘，内边距只留给文字。用玫瑰粉衬线大标题、暖白刊首语和一道细线建立层次。\n下方转为浅纸色阅读区。趋势以林绿细线呈现，核心指标可落在玫瑰粉色块上；图题、注释、表头与明细用编辑排版的字级和细分隔线组织。手机保留通栏刊头，并将图文栏顺序展开。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #efe7d4，表面 #f5eedc，主文字 #202c1d，次级文字 #4b5541。主色 #365433，主色底文字 #ffffff，辅助色 #9c5068、#826936。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px 0px / 13px 0px。\n分析卡表面使用 transparent，border-top: 1px solid #4b5541；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n主标题使用 Georgia, \"Songti SC\", serif，字重 500，桌面约 65px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "hud-sci-fi-fui": "请采用「科幻抬头显示」（HUD / Sci-Fi FUI）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n航天遥测、设备运行监控、仿真任务回放。适合把读数与计划值、采样时间和异常状态放在同一视野中。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #e1faff，正向用 #78edc0，负向用 #ff9097；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n深蓝黑画布上，页首直接排标题、说明和采样上下文。将细青描边、框角、刻度与局部辉光用在承载数据的仪表、指标和图表组件上。标题四周保持开放。\n以青色刻度环显示当前范围的接收完成率，紧邻给出有效帧、计划帧与差额。各路仪器以计划量作满格基准，用分段光条显示有效回传。背景的低对比坐标线仅辅助定位，明细用实色表头和等宽数值；窄屏按总表、各路仪器和分时趋势依次展开。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #04121b，表面 #0b2330，主文字 #e1faff，次级文字 #b2d4df。主色 #43f4ef，主色底文字 #05212a，辅助色 #70afff、#ffd38b。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 2px，趋势区 2px，明细区 2px，筛选控件 2px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #0b2330，border: 1px solid #5491a0，box-shadow: none。\n主标题使用 \"IBM Plex Mono\", SFMono-Regular, Consolas, \"PingFang SC\", monospace，字重 750，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "neumorphism": "请采用「新拟物」（Neumorphism）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n健康管理、运动训练记录、个人日常工作台。适合呈现单次或周期性活动的累积进度和完成情况。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #475466，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n从左上方照亮冷灰蓝同色面板。主读数、趋势、比较、流程、架构和明细，以及组件预览，都采用一致的左上浅高光与右下柔影，形成清晰的凸起表面。较小控件使用较短的同向投影，选中时向内凹并显示深色轮廓。表格保持连续的阅读面与清晰行线。筛选紧随页首说明自然换行。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #e1e7ed，表面 #f3f5f8，主文字 #475466，次级文字 #687382。主色 #7587aa，主色底文字 #000000，辅助色 #3f6a83、#986c51。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 18px，趋势区 18px，明细区 18px，筛选控件 10px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #e1e7ed，border: 1px solid transparent，box-shadow: rgba(172, 183, 198, 0.53) 6px 6px 13px 0px, rgba(255, 255, 255, 0.85) -6px -6px 13px 0px。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif，字重 650，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "brutalism": "请采用「原生粗野主义」（Brutalism）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n独立刊物发行、艺术空间运营、作品集访问分析。适合以直接的数字和可点选清单核对渠道表现。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #151515，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n使用纸白底、超粗黑字、直角和裸露的黑色分栏线，像一张直接发布到网页上的独立刊物发行单。左侧用大数字刊出发行合计，右侧清单按册数排序，渠道名使用带下划线的蓝色链接式按钮。黑色柱形图保留刻度；黑底白字表头与等宽数字方便核账。窄屏沿黑线分段纵排。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #fffdf1，表面 #fffef9，主文字 #151515，次级文字 #414140。主色 #0538ed，主色底文字 #ffffff，辅助色 #1b5198、#8a5b3a。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #ffffff，border: 2px solid #151515，box-shadow: none。\n主标题使用 Arial, \"Microsoft YaHei\", sans-serif，字重 900，桌面约 76px、手机约 35px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "retro-futurism": "请采用「复古未来主义」（Retro-Futurism）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n电子音乐节收听、复古游戏活动、合成器文化内容运营。适合沿会期或发布节奏比较频道和作品热度。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #f9ddff，正向用 #a5dbbc，负向用 #f9b4af；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n让页首像八十年代合成器演出的海报：居中斜体大字，主标题和副词组错落排列，字面带银粉高光，条纹日落与收束的透视线退在字后。下方像广播设备，累计时长为亮粉读数，频道榜如可点选的调谐预设。扫描纹理限于海报，长表保持锐利。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #16102e，表面 #15122b，主文字 #f9ddff，次级文字 #ceb6d7。主色 #fb467f，主色底文字 #000000，辅助色 #a5add6、#f2bf9b。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 8px，趋势区 8px，明细区 8px，筛选控件 4px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #15122b，border: 1px solid #574d68，box-shadow: none。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif, sans-serif，字重 900，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "bento-box-grid": "请采用「便当盒网格」（Bento Box Grid）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n产品功能概览、创作团队资源分配、协作空间运营。适合同时查看多项独立指标，并让最需关注的变化占据较大画幅。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #2c3229，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n大格容纳主趋势，小格容纳短读数，保持圆角和等宽沟槽。把标题和各组读数排成大小不一的色块，用面积和位置建立阅读顺序。\n背景 #f1f0ea，表面 #f9f9f7，主文字 #2c3229，次级文字 #535850。主色 #a7c99a，主色底文字 #000000，辅助色 #4f807d、#916340。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 18px，趋势区 18px，明细区 18px，筛选控件 9px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #f9f9f7，border: 2px solid #535850，box-shadow: #535850 3px 3px 0px 0px。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif，字重 880，桌面约 72px、手机约 36px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "organic-biophilic": "请采用「有机亲自然」（Organic Biophilic）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n社区花园采收、生态项目进度、可持续品牌运营。适合追踪季节变化，并比较品种、地点或项目的贡献。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #274735，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n标题用深林绿通栏，米白衬线大字左对齐。右缘只留一两片低对比、边缘舒展的抽象叶影，桌面透明度约 0.3，手机约 0.2。可用 CSS 或内嵌 SVG 绘制，叶影止于文字之外。\n阅读区用米白纸色与细微纸纹。可把主读数放在浅草绿底上，以不对称的柔和圆弧过渡到素净的趋势图区。曲线、点和直标数值用深苔绿；分类标签、数量条与图例保持同色。细边、轻影、充足留白，手机上让指标先于图表。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #e3ebd7，表面 #f4f7ef，主文字 #274735，次级文字 #4e6858。主色 #72a96c，主色底文字 #000000，辅助色 #3e756f、#8f6943。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 20px，趋势区 20px，明细区 20px，筛选控件 16px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 23px / 14px，并排分析图的列间距 23px / 14px，分析卡内边距 27px / 15px。\n分析卡表面使用 #fcfbf4，border: 1px solid #d2d7c5，box-shadow: rgba(49, 75, 51, 0.035) 0px 4px 14px 0px。\n独立趋势区参考 transparent 底、border: 0、box-shadow: none。\n主标题使用 Georgia, \"Songti SC\", SimSun, serif，字重 600，桌面约 63px、手机约 33px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "pixel-art": "请采用「像素艺术」（Pixel Art）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n独立游戏关卡分析、街机活动、复古数码产品运营。适合展示关卡推进、通关表现和活动参与记录。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #fff1ad，正向用 #a5dbbc，负向用 #f9b4af；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n以街机关卡牌开场：像素旗标注明当前关卡，奶黄标题采用整像素硬投影，薄荷色存档条接续正文。计分板用等宽大数字，关卡比较用离散方格条和精确次数，走势用阶梯线。边缘作直角台阶，选中项保留清楚的轮廓与名称，正文和表格保持清晰。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #232350，表面 #1f2146，主文字 #fff1ad，次级文字 #d4c999。主色 #70e9a1，主色底文字 #000000，辅助色 #78e1e1、#f3c584。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #1f2146，border: 2px solid #605d64，box-shadow: #70e9a1 3px 3px 0px 0px。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif, sans-serif，字重 900，桌面约 55px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "e-ink-paper": "请采用「电子墨水与纸感」（E-Ink / Paper）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n数字报刊阅读、长文产品使用分析、出版选题复盘。适合长时间核对阅读量、栏目差异和明细记录。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #24241f，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n纸白底上用墨色、线型和字重区分系列，保持低干扰的阅读节奏。用整页纸面、通栏刊头和带细线的条目组织各版数据。\n背景 #f3f0e8，表面 #faf9f6，主文字 #24241f，次级文字 #4d4c48。主色 #68675b，主色底文字 #ffffff，辅助色 #3b6069、#8f5f3d。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px 0px / 13px 0px。\n分析卡表面使用 transparent，border-top: 1px solid #4d4c48；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n主标题使用 Georgia, \"Songti SC\", serif，字重 780，桌面约 51px、手机约 28px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "gen-z-chaos-maximalism": "请采用「Z 世代混搭极繁」（Gen Z Chaos / Maximalism）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n青年潮流企划、时装内容传播、独立音乐社群运营。适合按栏目、创作者或活动比较参与和分享。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #201636，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n以青年独立刊物的拼贴海报组织页面。亮粉画布边缘露出印刷网点与一小块裁切的混合媒材图案。标题按语义拆成两三组剪贴字，让粗黑大字、反白墨紫字块与斜体描边字错落咬合，保留整句的阅读顺序。说明与筛选顺排在刊头下。用荧光绿齿边票根呈现主读数，分类榜用带序号的彩色纸条，趋势像由胶带固定的奶白图纸，配紫色折线和描边菱形点。仅让纸边与装饰倾斜，坐标、表格和数值水平对齐。手机上收小装饰并依次排放票根、栏目榜和趋势图。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #ff8dd2，表面 #fff9ee，主文字 #201636，次级文字 #52435e。主色 #caff29，主色底文字 #201636，辅助色 #633fc9、#e44491。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #fff9ee，border: 1px solid #201636，box-shadow: #201636 3px 3px 0px 0px。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif，字重 1000，桌面约 84px、手机约 32px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "anti-polish-raw-aesthetic": "请采用「反精致手作」（Anti-Polish / Raw Aesthetic）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n手作市集交付、艺术工坊排期、独立出版制作。适合逐批追踪产出、品类差异与交付记录。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #322e28，正向用 #276345，负向用 #993a40；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n把仪表板排成一份正在使用的工作手记。牛皮纸托底，内页为带细微纸纤维与装订孔的暖白纸。标题直接写在纸上，选用手写感楷体，以略有偏斜的陶土红复笔圈出一个关键词。说明与筛选像笔记的下一行。用黑墨大数字记合计，铅笔折线与空心圆点记录走势，旁贴一张淡黄色品类清单。可按业务挑选少量材料色样，颜色、纹理和文字共同标识类别，等比排线条和右对齐数字表达实际数值。纸胶带与轻微偏斜留在纸边，正文、坐标和表格水平排版。窄屏依次展开读数、走势、清单与明细。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #e4d4b9，表面 #faf8f1，主文字 #322e28，次级文字 #59544c。主色 #986347，主色底文字 #ffffff，辅助色 #67766d、#b19a64。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 0px，趋势区 0px，明细区 0px，筛选控件 1px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 18px 0px / 12px 0px。\n分析卡表面使用 transparent，border-top: 1px dashed #c6bca9；border-right: 0；border-bottom: 0；border-left: 0，box-shadow: none。\n独立趋势区参考 transparent 底、border: 0、box-shadow: none。\n主标题使用 \"Kaiti SC\", STKaiti, KaiTi, \"Songti SC\", SimSun, serif，字重 700，桌面约 59px、手机约 29px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "chromatic-aberration-rgb-split": "请采用「色差与 RGB 分离」（Chromatic Aberration / RGB Split）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n现场影像点播、游戏视频传播、夜间演出回看。适合比较节目或视频片段在发布周期内的热度。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #f4f7fb，正向用 #a5dbbc，负向用 #f9b4af；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n把页首做成暂停的模拟录像片头。播放三角与大标题共用一条基线，白色主字两侧露出窄幅红青通道，只将一条很薄的字形横切片轻微错位。片头外缘叠加失焦镜头光弧和稀薄扫描纹，说明与实际筛选在标题下自然衔接。保持静止，手机上缩小字缘偏移并收窄光弧。以等宽大数字显示总量，分类对比可用共同刻度的分段色条配名称和精确读数，趋势用单条青色实线注明焦点值。分析图和滚动明细用实色暗底，坐标、数据、控件和正文均保持单影。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #0a0c16，表面 #141824，主文字 #f4f7fb，次级文字 #bdc7d7。主色 #ff5572，主色底文字 #171d2c，辅助色 #52e3ed、#a39aff。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 2px，趋势区 2px，明细区 2px，筛选控件 1px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #141824，border: 1px solid #30374b，box-shadow: none。\n主标题使用 Inter, \"PingFang SC\", \"Microsoft YaHei\", sans-serif，字重 900，桌面约 73px、手机约 29px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。",
  "vintage-analog-retro-film": "请采用「复古胶片」（Vintage Analog / Retro Film）视觉风格，生成一份用于数据分析的中文 Dashboard。\n\n业务问题\n影展入场分析、摄影展观众研究、黑胶发行回顾。适合沿放映或发行日程，比较单元、作品与受众变化。请根据我提供的数据、受众和目标确定分析问题。需要自拟数据时，标明“示例数据”。\n\n分析内容\n围绕业务问题给出关键指标、趋势、比较和可核查的明细。说明文本解释数据粒度、单位、定义和统计口径。业务结果和图表应能从同一份数据计算得出。\n\n组件能力\n为普通段落、KPI 卡、Apache ECharts 图表、表格、流程图和架构图提供一致的主题样式。KPI 默认态用正文色 #fff1d4，正向用 #a5dbbc，负向用 #f9b4af；用文字或符号补充状态。正负反映业务含义，例如等待时间下降可以标记为改善。ECharts 使用完整构建，可按数据选用任意内置系列或组合，在主题中定义图例、坐标、标签、提示框和交互色。流程图呈现步骤与分支，架构图呈现层级与依赖。按分析任务调用这些组件，同一主题也可以生成完全不同的页面结构。\n\n自由构图\n主题定义配色、字体、材质、线条和组件状态。业务示例中的分栏、顺序、图型、尺寸和组件数量仅属于这一份示例。请根据此次行业、内容与读者任务，从空白画布自行决定组件的取舍、数量、大小、位置、嵌套关系与阅读路径。你可以直接在主图中标注指标，把比较与趋势融为一张图。所采用的模块直接平铺展示，明细表使用固定表头和自适应最大高度，可滚动查看当前筛选范围内的全部记录。按各屏幕的可读空间重新组织内容，相关交互保持统计口径一致。\n\n视觉语言\n保留以下色彩关系、字形、材质和图形处理。文中提到的业务名称、指标、图型、分栏位置与阅读顺序仅作应用示例，可随新任务替换。\n用一格横向底片组织页首。齿孔沿左侧片边排列，衬线片名直接显影在画面上，琥珀色日期戳反映当前统计区间。深棕画幅带细微胶片颗粒，右侧仅留一束斜向暖光。说明与筛选接在片名下方。用奶油色等宽数字呈现主指标，分类比较采用共同刻度的胶片条格，配以单元名称、精确数值和低饱和的赭金、青绿、灰粉。趋势用暖金折线和焦点标记，数据区与明细使用干净的深棕实色底板。窄屏收小片边并按片头、读数、片格、走势的顺序重排。 标题、说明和筛选共用连续的页首背景。筛选紧随说明排布，通过留白与字级建立层次，材质集中在可操作控件上，窄屏自然换行。\n将筛选放在标题和说明下方，标题右侧留给日期、留白或上述装饰。装饰以本页内嵌资源实现。若使用饼图或环图，图例写类别，数值和单位放在交互提示中，扇区省略百分比标签。\n背景 #302c27，表面 #39352e，主文字 #fff1d4，次级文字 #d8cbb6。主色 #cb9965，主色底文字 #171d2c，辅助色 #8eafaa、#dfacb0。正文字体 'Inter','PingFang SC','Microsoft YaHei',sans-serif，中文使用同类系统字体回退。\n\n组件与留白规格\n组件圆角：分析卡 1px，趋势区 1px，明细区 1px，筛选控件 0px。\n间距按可用宽度伸缩。以下为约 1280px 桌面 / 390px 手机视口的参考值，内边距采用 CSS padding 顺序。主内容模块纵向间隔 20px / 14px，并排分析图的列间距 20px / 14px，分析卡内边距 20px / 13px。\n分析卡表面使用 #39352e，border: 1px solid #63594b，box-shadow: #1b1917 0px 3px 0px 0px。\n主标题使用 Georgia, \"Songti SC\", SimSun, serif，字重 600，桌面约 67px、手机约 31px。表格单元格内边距参考 8px（桌面）与 8px（手机）。\n\n交付\n输出可直接打开的单文件 HTML，内嵌 CSS 和 JavaScript，使用 CSS 变量管理主题。保持数值、单位与统计口径一致。为图形提供文字摘要，为交互控件提供可访问名称和键盘焦点。"
};
