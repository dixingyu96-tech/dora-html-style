const UxDetails = (() => {
  // Funnel cohorts are keyed by source and signup week, like the main table.
  const cohorts={
    '搜索':[[381,407,390,434,423,462],[156,168,160,181,174,195]],
    '推荐':[[231,260,275,269,287,303],[103,119,128,122,135,147]],
    '社群':[[142,165,157,183,176,192],[70,84,80,97,90,103]]
  };
  function stages(c){
    const totals=[0,0,0];
    for(const row of c.rows){
      const [visits,trials]=cohorts[row.name];
      totals[0]+=visits[row.time];
      totals[1]+=trials[row.time];
      totals[2]+=row.value;
    }
    return ['访问','试听','报名'].map((name,i)=>({name,value:totals[i]}));
  }
  function journey(c){
    const data=stages(c);
    const bars=data.map(({name,value},i)=>'<div><i style="width:'+100*value/data[0].value+'%"></i><span>'+name+' '+value+' 人'+(i?' · 流失 '+(data[i-1].value-value)+' 人':'')+'</span></div>').join('');
    return '<div class="ux-funnel">'+bars+'</div>'+choices(c);
  }
  function choices(c){
    return '<div class="period-picks">'+c.groups.map((name,i)=>'<button '+c.groupAttr(i)+'>'+name+'</button>').join('')+'</div>';
  }
  function context(c){
    const {theme,state,points,labels,spec}=c;
    const current=points.find(p=>p.time===state.time)||points.at(-1);
    const reading=labels[current.time]+' · '+current.value.toLocaleString('zh-CN')+' '+spec.unit;
    const group=c.groups[state.group]||'全部'+spec.dimension;
    let body='';
    switch(theme.skillEntry.n){
      case 31: {
        const next=points[(points.indexOf(current)+1)%points.length];
        const threshold=[1000,650,400][state.group]||2050;
        body='<b>采样回放</b><span>'+reading+' · '+(current.value>threshold?'超过阈值':'正常')+'（阈值 '+threshold+' 条）</span><button class="dash-action" data-time="'+next.time+'">下一时点 →</button>';
        break;
      }
      case 32:
        body='<b>订单下钻</b><span>全部订单 / '+group+(state.time===null?'':' / '+labels[state.time])+'</span>'+choices(c);
        break;
      case 43:
        body='<b>哪些任务的回答被采纳了？</b><span>选择一类任务，查看对应的采纳量和使用趋势。</span>'+choices(c);
        break;
      case 18: case 63:
        body='<b>'+(theme.skillEntry.n===63?'指令转写示例':'设备回执')+'</b><span>“查看'+group+'的执行记录” · '+reading+'</span>'+choices(c);
        break;
      case 37:
        body=c.items.map(item=>'<button class="ux-stage" '+c.groupAttr(item.index)+'><span>'+item.name+'</span><b>'+c.units(item.value)+'</b></button>').join('');
        break;
      default:return '';
    }
    return '<section class="ux-context">'+body+'</section>';
  }
  return {context,stages,journey};
})();
