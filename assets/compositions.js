// Each example authors its own markup. Children can be components, prose or nested groups.
const DemoCompositions = (() => {
  const column=(...parts)=>`<div class="demo-column">${parts.join('')}</div>`;
  const split=(kind,left,right)=>`<div class="demo-split split-${kind}">${left}${right}</div>`;
  const wide=(left,right)=>split('wide',left,right);
  const side=(left,right)=>split('side',left,right);
  const pair=(left,right)=>split('pair',left,right);
  const foot=({flow,records})=>column(flow,records);
  return {
    "swiss-grid": ({kpi,compare,trend,flow,records})=>column(
      `<div class="swiss-spread swiss-overview">${kpi}${compare}</div>`,
      `<div class="swiss-spread swiss-history">${trend}${flow}</div>`,records),
    "terminal-green": ({kpi,compare,trend,flow,records})=>column(kpi,`<div class="incident-console">${compare}${trend}</div>`,flow,records),
    "soft-pastel": p=>column(p.kpi,wide(p.trend,p.compare),p.flow,p.records),
    "bauhaus": p=>column(pair(p.kpi,p.compare),p.trend,foot(p)),
    "editorial-serif": p=>column(`<article class="editorial-spread"><div>${p.kpi}${p.compare}</div><aside>${p.trend}${p.flow}</aside></article>`,p.records),
    "tokyo-night": ({kpi,trend,compare,records,flow,architecture})=>column(kpi,
      `<div class="night-plots">${trend}${compare}</div>`,records,pair(flow,architecture)),
    "midcentury": ({kpi,compare,trend,flow,records})=>column(
      `<div class="catalogue-opening">${kpi}${compare}</div>`,trend,records,flow),
    "glassmorphism": ({kpi,trend,compare,flow,records})=>column(
      `<div class="glass-overview">${kpi}${trend}</div>`,compare,records,flow),
    "neo-brutalism": p=>column(wide(p.compare,p.kpi),pair(p.flow,p.trend),p.records),
    "arctic-cool": ({kpi,compare,trend,records,flow})=>column(kpi,`<div class="budget-station">${compare}${trend}</div>`,records,flow),
    "aurora": p=>column(`<div class="aurora-field">${p.trend}${p.kpi}</div>`,p.compare,foot(p)),
    "sharp-mono": p=>column(side(p.kpi,p.compare),p.trend,foot(p)),
    "gruvbox-dark": ({compare,trend,kpi,flow,records})=>column(
      compare,wide(trend,kpi),flow,records),
    "catppuccin-latte": ({kpi,compare,trend,architecture,records,flow})=>column(`<div class="latte-board">${kpi}${compare}</div>`,trend,records,flow,architecture),
    "magazine-bold": ({kpi,trend,compare,flow,records})=>column(
      `<div class="magazine-lead">${kpi}${trend}</div>`,compare,records,flow),
    "memphis-pop": p=>column(pair(p.compare,p.kpi),wide(p.trend,p.flow),p.records),
    "sunset-warm": ({kpi,compare,trend,records,flow})=>column(kpi,`<div class="sunset-charts">${compare}${trend}</div>`,records,flow),
    "rose-pine": ({kpi,trend,compare,records,flow})=>column(kpi,`<div class="studio-review">${compare}${trend}</div>`,records,flow),
    "cyberpunk-neon": ({compare,trend,kpi,records,flow})=>column(compare,`<div class="arena-history">${trend}${kpi}</div>`,records,flow),
    "retro-tv": ({kpi,trend,compare,records,flow})=>column(`<div class="tv-receiver">${trend}<div class="tv-programmes">${kpi}${compare}</div></div>`,records,flow),
    "vaporwave": ({kpi,trend,compare,records,flow})=>column(`<div class="record-sleeve">${kpi}${compare}</div>`,trend,records,flow),
    "corporate-clean": ({kpi,trend,compare,records,flow})=>column(kpi,`<div class="profit-bridge">${compare}${trend}</div>`,records,flow),
    "academic-paper": ({kpi,compare,trend,records,flow})=>column(`<article class="study-paper" aria-label="研究结果">${kpi}${compare}${trend}</article>`,records,flow),
    "news-broadcast": p=>column(p.kpi,p.compare,p.flow,p.records),
    "cartesian": ({kpi,compare,trend,records,flow})=>column(`<div class="measurement-plate">${compare}${kpi}</div>`,trend,records,flow),
    "signal": ({kpi,compare,trend,records,flow})=>column(`<div class="signal-dispatch">${trend}<aside>${kpi}${compare}</aside></div>`,records,flow),
    "raw-grid": p=>column(p.kpi,pair(p.compare,p.trend),p.records,p.flow),
    "editorial-forest": p=>column(wide(p.trend,p.kpi),p.compare,p.records,p.flow),
    "hud-sci-fi-fui": ({kpi,trend,compare,records,flow})=>column(`<div class="telemetry-bank">${kpi}${compare}</div>`,trend,records,flow),
    "neumorphism": ({kpi,trend,compare,records,flow})=>column(`<div class="practice-console">${kpi}${compare}</div>`,trend,records,flow),
    "brutalism": ({kpi,trend,compare,records,flow})=>column(`<div class="print-ledger">${kpi}${compare}</div>`,trend,records,flow),
    "retro-futurism": ({kpi,compare,trend,records,flow})=>column(`<div class="radio-deck">${kpi}${compare}</div>`,trend,records,flow),
    "bento-box-grid": parts=>UxScenes.compose(parts,"mosaic"),
    "organic-biophilic": parts=>UxScenes.compose(parts,'harvest'),
    "pixel-art": ({kpi,compare,trend,records,flow})=>column(`<div class="level-screen">${kpi}${compare}</div>`,trend,records,flow),
    "e-ink-paper": parts=>UxScenes.compose(parts,"edition"),
    "gen-z-chaos-maximalism": ({kpi,compare,trend,records,flow})=>column(`<div class="zine-spread"><div class="zine-clippings">${kpi}${compare}</div>${trend}</div>`,records,flow),
    "anti-polish-raw-aesthetic": ({kpi,compare,trend,records,flow})=>column(`<div class="workshop-opening"><div class="workshop-log">${kpi}${trend}</div>${compare}</div>`,records,flow),
    "chromatic-aberration-rgb-split": ({kpi,compare,trend,records,flow})=>column(`<div class="rgb-console"><div class="rgb-levels">${kpi}${compare}</div>${trend}</div>`,records,flow),
    "vintage-analog-retro-film": ({kpi,compare,trend,records,flow})=>column(`<div class="film-opening"><div class="film-score">${kpi}${compare}</div>${trend}</div>`,records,flow),
    "swiss-modern": p=>column(p.kpi,pair(p.compare,p.trend),p.records,p.flow)
  };
})();
