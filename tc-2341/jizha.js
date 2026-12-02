/* ===== 叽喳 · the whole internet arrives ===== */
ICON.jz='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#ff8200"/><path d="M11 24c0-7 7-12 13-11c5 1 6 6 2 9c-3 2-8 2-9 6c-1 3 2 4 4 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="14" r="2" fill="#fff"/></svg>';
DB.jz={posts:[],hot:{},users:{}};
const JZU=id=>Object.assign({},U(id),DB.jz.users[id]||{});
const num=n=>n>=10000?(n/10000).toFixed(1).replace('.0','')+'万':String(n);

const JZ={
 css:`<style>.jz{background:#f2f2f5;min-height:100%;font-size:13px}.jz .top{background:#fff;border-bottom:2px solid #ff8200;display:flex;align-items:center;gap:14px;padding:6px 14px;flex-wrap:wrap}
 .jz .lg{display:flex;align-items:center;gap:6px;font:700 22px "Microsoft YaHei",sans-serif;color:#ff8200}.jz .top form{display:flex;gap:3px}.jz .top input{width:200px;padding:2px 5px;border:1px solid #ccc}
 .jz .nav{display:flex;gap:12px;color:#666}.jz .nav button{background:none;border:0;color:#333}.jz .nav button.on{color:#ff8200;font-weight:700}
 .jz .wrap{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:12px;max-width:900px;margin:0 auto;padding:12px}@media(max-width:700px){.jz .wrap{grid-template-columns:minmax(0,1fr)}}
 .jz .card{background:#fff;border:1px solid #e6e6e6;border-radius:3px;padding:12px;margin-bottom:10px}
 .jz .ph{display:flex;gap:9px;align-items:center}.jz .ph .nm{font-weight:700;color:#eb7350}.jz .v{display:inline-block;background:#ffc000;color:#fff;border-radius:50%;width:14px;height:14px;font-size:10px;text-align:center;line-height:14px;margin-left:3px}
 .jz .v.b{background:#3d9aff}.jz .tm{color:#999;font-size:11px}.jz .tx{margin:8px 0;line-height:1.7;font-size:14px}.jz .tx b{color:#eb7350;font-weight:400}
 .jz .pic{max-width:240px;border:1px solid #eee;cursor:zoom-in;margin:4px 0}
 .jz .bar{display:flex;border-top:1px solid #f0f0f0;margin-top:8px}.jz .bar button{flex:1;background:none;border:0;padding:6px;color:#808080}.jz .bar button.on{color:#ff8200}
 .jz .hot li{display:flex;gap:8px;padding:6px 2px;border-bottom:1px solid #f3f3f3;align-items:center}.jz .hot .rk{width:18px;text-align:center;color:#ff8200;font-weight:700}.jz .hot .rk.t{color:#f33}
 .jz .hot .hv{margin-left:auto;color:#999;font-size:11px}.jz .tg{font-size:10px;color:#fff;padding:0 3px;border-radius:2px}.jz .tg.bao{background:#d8000a}.jz .tg.re{background:#ff8200}.jz .tg.xin{background:#ff3852}
 .jz .cm{display:flex;gap:8px;padding:7px 0;border-bottom:1px solid #f5f5f5}.jz .cm .ct{flex:1;min-width:0}.jz .cm .lk{color:#999;font-size:11px;white-space:nowrap}
 .jz .tc{background:#ff8200;color:#fff;font-size:10px;padding:0 4px;margin-right:4px;border-radius:2px}.jz .dim{opacity:.55}
 .jz .prof{background:linear-gradient(120deg,#ffcf8a,#ff9a5a);color:#fff;padding:18px;display:flex;gap:14px;align-items:center;border-radius:3px;margin-bottom:10px}
 .jz .more{text-align:center;color:#888;padding:8px;background:#fafafa}</style>`,
 head(sel){return this.css+`<div class="jz"><div class="top"><div class="lg">${ICON.jz.replace('<svg','<svg width="28" height="28"')}叽喳</div>
  <form data-q="jz:s:"><input placeholder="大家都在搜：#985女大学生#" aria-label="叽喳搜索"><button class="sb">搜索</button></form>
  <div class="nav"><button data-go="jz:hot" class="${sel==='hot'?'on':''}">热搜</button><button data-go="jz:feed" class="${sel==='feed'?'on':''}">首页</button><button data-go="jz:u:me">我</button></div></div>`},
 side(){const h=DB.jz.hot[GAME.day]||[];return `<div><div class="card"><b>叽喳热搜</b><ol class="hot" style="list-style:none;margin:6px 0 0;padding:0">${h.slice(0,10).map((x,i)=>`<li><span class="rk ${i<3?'t':''}">${i+1}</span><button class="a" style="color:#333;text-decoration:none" data-go="jz:tag:${x[0]}">${esc(x[0])}</button>${x[2]?`<span class="tg ${x[2]}">${{bao:'爆',re:'热',xin:'新'}[x[2]]}</span>`:''}<span class="hv">${x[1]}</span></li>`).join('')}</ol></div>
  <div class="card" style="color:#999;font-size:11px">叽喳 · 随时随地分享身边的新鲜事<br>京ICP证XXXXXX号</div></div>`},
 post(p,full){const u=JZU(p.u);const liked=GAME.likes.has('jz-'+p.id);
  return `<div class="card"><div class="ph">${avatar(p.u,'av')}<div><button class="a nm" style="text-decoration:none" data-go="jz:u:${p.u}">${esc(u.n)}</button>${u.v?`<span class="v ${u.v==='b'?'b':''}">V</span>`:''}<div class="tm">${p.time||DB.newsDate(p.day)+' '+(p.hm||'20:14')} 来自 ${p.via||'叽喳 iPhone客户端'}</div></div></div>
  <div class="tx">${p.t.replace(/#([^#]+)#/g,'<b>#$1#</b>')}</div>${p.img?`<img class="pic" src="${IMG(p.img)}" data-zoom="${IMG(p.img)}" alt="">`:''}
  ${p.en?`<span class="en">${p.en}</span>`:''}
  <div class="bar"><button data-jz="rp" data-id="${p.id}">转发 ${num(p.rp||0)}</button><button data-go="jz:p:${p.id}">评论 ${num(p.cm||(p.comments||[]).length)}</button><button data-jz="like" data-id="${p.id}" class="${liked?'on':''}">👍 ${num((p.lk||0)+(liked?1:0))}</button><button data-jz="shot" data-id="${p.id}" data-img="${p.img||''}">✂</button></div>
  <div style="text-align:right">${GAME.pinBtn('jz-'+p.id,(p.pinText||u.n+'：'+p.t.replace(/<[^>]+>/g,'')).slice(0,80),'叽喳 · '+u.n,p.clue)}</div>
  ${full?this.comments(p):''}</div>`},
 comments(p){const cs=(p.commentsFn?p.commentsFn():p.comments||[]).slice().sort((a,b)=>(b[2]||0)-(a[2]||0));
  return `<div style="margin-top:8px"><b>评论</b> <span class="tm">按热度</span>${cs.map((c,i)=>`<div class="cm ${c[4]?'dim':''}">${avatar(c[0],'av xs')}<div class="ct"><button class="a" style="color:#eb7350;text-decoration:none" data-go="jz:u:${c[0]}">${esc(JZU(c[0]).n)}</button>：${i===0?'<span class="tc">TOP 热评</span>':''}${c[1]}${c[3]?'<div>'+GAME.pinBtn('jzc-'+p.id+i,JZU(c[0]).n+'：'+c[1].replace(/<[^>]+>/g,''),'叽喳评论 · '+JZU(p.u).n,c[3])+'</div>':''}</div><span class="lk">👍 ${num(c[2]||0)}</span></div>`).join('')}
  ${p.cm>cs.length?`<div class="more">还有 ${num(p.cm-cs.length)} 条评论没有显示……</div>`:''}</div>`},
 vis(p){return p.day<=GAME.day&&(!p.until||GAME.day<=p.until)&&!(p.del&&p.del())},
 render(r){const [k,...rest]=r.split(':');const a=rest.join(':');const D=GAME.day;
  if(D<2&&k!=='u')return {title:'叽喳',url:'http://www.jizha.com/',html:this.css+'<div class="jz"><div class="more" style="padding:40px">叽喳 · 敬请期待</div></div>'};
  const ps=DB.jz.posts.filter(p=>this.vis(p));
  if(k==='hot'){const h=DB.jz.hot[D]||[];return {title:'叽喳热搜榜',url:'http://s.jizha.com/top/summary',html:this.head('hot')+`<div class="wrap"><div><div class="card"><b style="font-size:16px">实时热搜</b> <span class="tm">${DB.newsDate(D)} 23:38 更新</span><ol class="hot" style="list-style:none;margin:8px 0 0;padding:0">${h.map((x,i)=>`<li><span class="rk ${i<3?'t':''}">${i+1}</span><button class="a" style="color:#333;text-decoration:none;font-size:14px" data-go="jz:tag:${x[0]}">${esc(x[0])}</button>${x[2]?`<span class="tg ${x[2]}">${{bao:'爆',re:'热',xin:'新'}[x[2]]}</span>`:''}<span class="hv">${x[1]}</span></li>`).join('')}</ol></div></div>${this.side()}</div></div>`}}
  if(k==='feed')return {title:'叽喳 - 首页',url:'http://www.jizha.com/',html:this.head('feed')+`<div class="wrap"><div>${ps.slice().sort((x,y)=>y.day-x.day||(y.lk||0)-(x.lk||0)).map(p=>this.post(p)).join('')}</div>${this.side()}</div></div>`};
  if(k==='tag'){const list=ps.filter(p=>(p.tags||[]).some(t=>a.includes(t)||t.includes(a.replace(/#/g,'')))).sort((x,y)=>(y.lk||0)-(x.lk||0));
   return {title:a+' - 叽喳话题',url:'http://s.jizha.com/weibo?q='+a,html:this.head('')+`<div class="wrap"><div><div class="card" style="background:linear-gradient(120deg,#fff3e6,#fff)"><b style="font-size:18px;color:#ff8200">${esc(a)}</b><div class="tm">阅读 ${(DB.jz.hot[D]||[]).find(x=>x[0]===a)?.[1]||'3.2万'} · 讨论 ${num(list.reduce((s,p)=>s+(p.cm||0),0))}</div></div>${list.map(p=>this.post(p)).join('')||'<div class="card">暂无相关叽喳。</div>'}</div>${this.side()}</div></div>`}}
  if(k==='p'){const p=DB.jz.posts.find(x=>x.id===a);if(!p||!this.vis(p))return {title:'叽喳',url:'http://www.jizha.com/',html:this.head('')+`<div class="wrap"><div class="card">${L('抱歉，此叽喳已被作者删除。','This post has been deleted by its author.')}</div></div></div>`};
   return {title:JZU(p.u).n+'的叽喳',url:'http://www.jizha.com/'+p.u+'/'+p.id,html:this.head('')+`<div class="wrap"><div>${this.post(p,true)}</div>${this.side()}</div></div>`}}
  if(k==='u'){const id=a;const u=JZU(id);const mine=ps.filter(p=>p.u===id).sort((x,y)=>y.day-x.day);
   return {title:u.n+'的叽喳',url:'http://www.jizha.com/u/'+id,html:this.head(id==='me'?'me':'')+`<div class="wrap"><div><div class="prof">${avatar(id,'av')}<div><b style="font-size:18px">${esc(u.n)}</b>${u.v?`<span class="v ${u.v==='b'?'b':''}">V</span>`:''}<div>${esc(u.vt||u.sig||'')}</div><div style="font-size:12px;margin-top:4px">关注 ${u.follow||128}　粉丝 ${u.fans||'86'}　叽喳 ${u.count||mine.length}</div><div style="font-size:11px;opacity:.85">${u.reg?'注册时间：'+u.reg:''}</div></div></div>
   ${id==='me'?`<div class="card">${(GAME.myJz||[]).map(r=>`<div style="padding:4px 0;border-bottom:1px solid #eee">转发了：<button class="a" data-go="jz:p:${r}">${esc((DB.jz.posts.find(p=>p.id===r)||{t:''}).t.replace(/<[^>]+>/g,'').slice(0,40))}</button></div>`).join('')||'你还没有发过叽喳。'}</div>`:''}
   ${mine.map(p=>this.post(p)).join('')}${u.uprofPin?`<div class="card">${GAME.pinBtn('jzu-'+id,u.uprofPin,'叽喳 · '+u.n+'的主页',u.uprofClue)}</div>`:''}</div>${this.side()}</div></div>`}}
  if(k==='s'){const q=a.replace(/#/g,'').toLowerCase();const list=ps.filter(p=>p.t.toLowerCase().includes(q)||JZU(p.u).n.toLowerCase().includes(q)||(p.tags||[]).some(t=>t.toLowerCase().includes(q)));
   return {title:a+' - 叽喳搜索',url:'http://s.jizha.com/weibo?q='+a,html:this.head('')+`<div class="wrap"><div><div class="card">找到 ${list.length} 条结果</div>${list.map(p=>this.post(p)).join('')}</div>${this.side()}</div></div>`}}
  return {title:'叽喳',url:'http://www.jizha.com/',html:this.head('')+'</div>'};
 },
 act(x){const k=x.dataset.jz,id=x.dataset.id;const p=DB.jz.posts.find(q=>q.id===id);
  if(k==='like'){const key='jz-'+id;if(GAME.likes.has(key))GAME.likes.delete(key);else GAME.likes.add(key);APPS.ie()}
  if(k==='rp'){GAME.reposts++;(GAME.myJz=GAME.myJz||[]).push(id);GAME.balloon('叽喳','转发成功',2000);x.classList.add('on')}
  if(k==='shot')GAME.shoot('叽喳_'+JZU(p.u).n.slice(0,6),x.dataset.img)},
};
const _render=SITES.render.bind(SITES);
SITES.render=function(r){if(r.startsWith('jz:'))return JZ.render(r.slice(3));if(r==='copies')return COPIES();return _render(r)};
document.addEventListener('click',e=>{const x=e.target.closest('[data-jz]');if(x){e.stopPropagation();JZ.act(x)}},true);
function COPIES(){const accs=['情感观察站','校园那些事','每日吃瓜君','热点速递','八卦小助手','瓜田李下','今日头条君','大学生日报','恋爱研究所','吃瓜第一线','校园热点','深夜八卦'];
 return {title:'985女大学生白嫖男生三个月_寻寻搜索',url:'http://www.xunxun.com/s?wd=985女大学生白嫖男生三个月',html:`<div class="res"><div class="cnt">寻寻为您找到相关结果约 37 个（1小时内）</div>
 ${accs.map((a,i)=>`<div class="r"><span class="a">985女大学生白嫖男生三个月：奶茶、礼物、游戏代打，最后一句"只是朋友"……</span><div>${a} · ${i*4+3}分钟前 · 叽喳</div><div class="u">jizha.com/${a}</div></div>`).join('')}
 <p style="color:#888">…… 以及另外 25 条内容完全相同的结果</p><div>${GAME.pinBtn('copies','37个账号在1小时内发了一模一样的"爆料"','寻寻搜索','c6')}</div></div>`}}
APPS.open=(o=>function(k){if(k==='jz')return this.ie('jz:hot');return o.call(this,k)})(APPS.open);
