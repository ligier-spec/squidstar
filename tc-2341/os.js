/* ===== Nebula XP: the computer itself ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=(zh,en)=>en?`${zh}<span class="en">${en}</span>`:zh;
const IMG=n=>`img/${n}.jpg`;

const GAME={
 day:1,days:{},z:10,timers:[],
 pins:new Map(),          // id -> {text,src,clue,mark}
 shots:[],                // {name,img}
 flags:{},                // story flags (choices)
 likes:new Set(),reposts:0,reports:0,
 clock:{h:23,m:38},
 CLUES:{},                // id -> {name}
 boot(){
  $('#power').onclick=()=>{$('#boot').classList.add('hide');const w=$('#welcome');w.classList.remove('hide');
   setTimeout(()=>{w.classList.add('hide');this.startDay(1)},1400)};
  $('#start').onclick=e=>{e.stopPropagation();this.menu()};
  document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('#menu').classList.add('hide')});
  $('#trT').onchange=e=>document.body.classList.toggle('tr',e.target.checked);
  this.icons();
 },
 /* ---------- days ---------- */
 startDay(d){
  this.timers.forEach(t=>{clearInterval(t);clearTimeout(t)});this.timers=[];
  this.day=d;const D=this.days[d];
  document.querySelectorAll('.win').forEach(w=>w.remove());this.tasks();
  const it=$('#inter');$('#iT').textContent='第 '+d+' 天';
  $('#iS').innerHTML=D?L(D.date,D.dateEn):'未完待续 · to be continued';
  it.classList.remove('hide');
  setTimeout(()=>{it.classList.add('hide');
   if(!D){$('#iT').textContent='Day '+d+' 制作中';$('#iS').textContent='妈咪正在努力赶工 · coming soon';it.classList.remove('hide');return}
   this.clock={h:23,m:38};this.tick();
   APPS.dayStart(d);
   this.icons();
  },2200);
 },
 tick(){const c=$('#clock');const f=()=>{c.textContent=`${this.clock.h}:${String(this.clock.m).padStart(2,'0')}`};f();
  const iv=setInterval(()=>{if(this.clock.m<41){this.clock.m++;f();if(this.clock.m===41)APPS.at2341&&APPS.at2341(this.day)}},45000);this.timers.push(iv)},
 nextDay(){if(this.day<5)this.startDay(this.day+1)},
 /* ---------- desktop ---------- */
 icons(){
  const I=(id,svg,n,badge)=>`<button class="ic" data-open="${id}">${svg}<span>${n}</span>${badge?`<span class="badge">${badge}</span>`:''}</button>`;
  const n=[...this.pins.values()].length;
  $('#icons').innerHTML=[
   I('pc',ICON.pc,'我的电脑'),I('ie',ICON.ie,'网上冲浪'),I('jj',ICON.jj,'啾啾2010'),I('dd',ICON.dd,'弹弹视频'),I('bin',ICON.bin,'回收站'),
   I('notes',ICON.note,'线索本',n||''),I('shots',ICON.folder,'我的截图'),I('doc:memo',ICON.doc,'备忘录.txt'),I('doc:jiantao',ICON.doc,'检讨.doc'),I('doc:lunwen',ICON.doc,'期末论文_最终版_真的最终版.doc'),I('doc:bat',ICON.bat,'一键清理系统垃圾.bat')].join('');
  $('#icons').querySelectorAll('[data-open]').forEach(b=>b.ondblclick=b.onclick=()=>APPS.open(b.dataset.open));
 },
 menu(){const m=$('#menu');
  m.innerHTML=`<div class="mh"><img src="${IMG('av_shiba')}" alt="">小透明</div>
  <div class="mi">${[['ie',ICON.ie,'网上冲浪'],['jj',ICON.jj,'啾啾2010'],['dd',ICON.dd,'弹弹视频'],['notes',ICON.note,'线索本'],['shots',ICON.folder,'我的截图']].map(x=>`<button data-o="${x[0]}">${x[1].replace('<svg','<svg width="22" height="22"')}${x[2]}</button>`).join('')}</div>
  <div class="mf"><button id="sd"><span class="rnd" style="background:radial-gradient(circle at 35% 30%,#f9a,#d22)">⏻</span>关闭计算机，明天再看</button></div>`;
  m.classList.toggle('hide');
  m.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{m.classList.add('hide');APPS.open(b.dataset.o)});
  m.querySelector('#sd').onclick=()=>{m.classList.add('hide');
   if(this.day>=5)return;const t=$('#inter');$('#iT').textContent='正在关机…';$('#iS').textContent='Windows is shutting down';t.classList.remove('hide');
   setTimeout(()=>{t.classList.add('hide');this.nextDay()},1600)};
 },
 /* ---------- windows ---------- */
 win(id,title,icon,w,h,html){
  let el=document.getElementById('w-'+id);
  if(!el){el=document.createElement('div');el.className='win';el.id='w-'+id;
   const n=document.querySelectorAll('.win').length;
   const W=Math.min(w,innerWidth-10),H=Math.min(h,innerHeight-40);
   el.style.cssText=`width:${W}px;height:${H}px;left:${Math.max(4,Math.min(90+n*26,innerWidth-W-6))}px;top:${Math.max(4,Math.min(10+n*22,innerHeight-H-36))}px`;
   el.innerHTML=`<div class="tb">${icon.replace('<svg','<svg class="ti"')}<b></b><button aria-label="最小化">_</button><button class="x" aria-label="关闭">×</button></div><div class="body"></div>`;
   $('#wins').append(el);this.drag(el);
   el.addEventListener('pointerdown',()=>this.focus(el));
   el.querySelector('.x').onclick=e=>{e.stopPropagation();el.remove();this.tasks();APPS.closed&&APPS.closed(id)};
   el.querySelector('.tb button').onclick=e=>{e.stopPropagation();el.classList.add('hide');this.tasks()};
  }
  el.classList.remove('hide');el.querySelector('.tb b').textContent=title;
  if(html!==undefined)el.querySelector('.body').innerHTML=html;
  this.focus(el);this.tasks();return el.querySelector('.body');
 },
 body(id){const e=document.getElementById('w-'+id);return e&&e.querySelector('.body')},
 focus(el){document.querySelectorAll('.win').forEach(x=>x.classList.remove('act'));el.classList.add('act');el.style.zIndex=++this.z;this.tasks()},
 drag(el){const tb=el.querySelector('.tb');let on=0,sx,sy,ox,oy;
  tb.addEventListener('pointerdown',e=>{if(e.target.closest('button')||innerWidth<=760)return;on=1;sx=e.clientX;sy=e.clientY;ox=el.offsetLeft;oy=el.offsetTop;tb.setPointerCapture(e.pointerId)});
  tb.addEventListener('pointermove',e=>{if(!on)return;el.style.left=(ox+e.clientX-sx)+'px';el.style.top=Math.max(0,oy+e.clientY-sy)+'px'});
  tb.addEventListener('pointerup',()=>on=0)},
 tasks(){$('#tasks').innerHTML=[...document.querySelectorAll('.win')].map(w=>`<button data-w="${w.id}" class="${w.classList.contains('act')&&!w.classList.contains('hide')?'on':''}">${esc(w.querySelector('.tb b').textContent)}</button>`).join('');
  $('#tasks').querySelectorAll('button').forEach(b=>b.onclick=()=>{const w=document.getElementById(b.dataset.w);w.classList.remove('hide');this.focus(w)})},
 /* ---------- feedback ---------- */
 balloon(title,text,ms=4200){const b=document.createElement('div');b.className='balloon';b.innerHTML=`<b>${title}</b>${text}`;document.body.append(b);setTimeout(()=>b.remove(),ms)},
 view(src){const v=document.createElement('div');v.className='viewer';v.innerHTML=`<img src="${src}" alt="">`;v.onclick=()=>v.remove();document.body.append(v)},
 /* ---------- pins / clues / screenshots ---------- */
 pinBtn(id,text,src,clue){const on=this.pins.has(id);return `<button class="pin${on?' on':''}" data-pin="${esc(id)}" data-text="${esc(text)}" data-src="${esc(src)}" data-clue="${clue||''}">📌${on?'已收藏':'收藏到线索本'}</button>`},
 togglePin(b){const id=b.dataset.pin;
  if(this.pins.has(id)){this.pins.delete(id);b.classList.remove('on');b.textContent='📌收藏到线索本'}
  else{this.pins.set(id,{text:b.dataset.text,src:b.dataset.src,clue:b.dataset.clue,mark:''});b.classList.add('on');b.textContent='📌已收藏';
   this.balloon('线索本','已收藏：'+esc(b.dataset.text).slice(0,40),2600)}
  this.icons();APPS.refresh('notes')},
 shoot(name,img){this.shots.push({name:`IMG_${String(1000+this.shots.length)}_${name}.jpg`,img});
  const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>f.remove(),350);APPS.refresh('shots')},
 cluesFound(){const s=new Set();this.pins.forEach(p=>{if(p.clue)s.add(p.clue)});return s},
};
document.addEventListener('click',e=>{
 const p=e.target.closest('[data-pin]');if(p){GAME.togglePin(p);return}
 const z=e.target.closest('[data-zoom]');if(z){GAME.view(z.dataset.zoom||z.src);return}
});

/* ---------- icons (original drawings) ---------- */
const ICON={
 pc:'<svg viewBox="0 0 40 40"><rect x="4" y="5" width="32" height="22" rx="2" fill="#dfe8f5" stroke="#3a4a6a"/><rect x="7" y="8" width="26" height="16" fill="#2b6fd8"/><path d="M7 8h26v6C24 11 14 16 7 13z" fill="#7fb3ff"/><rect x="12" y="28" width="16" height="3" fill="#c9d4e2"/><rect x="7" y="31" width="26" height="5" rx="1" fill="#e6edf5" stroke="#3a4a6a"/></svg>',
 ie:'<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="13" fill="#2f8fe8" stroke="#164a96"/><path d="M8 19c6-6 18-6 24 0M8 25c6 6 18 6 24 0M20 8c-6 8-6 18 0 26M20 8c6 8 6 18 0 26" stroke="#c6e2ff" fill="none" stroke-width="1.4"/><path d="M3 24C12 8 30 6 37 11" stroke="#ffc928" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
 jj:'<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="14" ry="13" fill="#ffd23f" stroke="#7a4a10" stroke-width="1.5"/><path d="M11 15c3-4 9-6 14-4" stroke="#fff" stroke-width="2.5" opacity=".7" fill="none"/><circle cx="15" cy="20" r="2.6"/><circle cx="25" cy="20" r="2.6"/><path d="M17 25l3 4l3-4z" fill="#ff7a1f" stroke="#7a4a10"/><path d="M18 9c1-5 5-5 5-1" stroke="#7a4a10" fill="#ffb21f"/><path d="M8 31c4 3 20 3 24 0" stroke="#2a8ae0" stroke-width="3" fill="none"/></svg>',
 dd:'<svg viewBox="0 0 40 40"><rect x="5" y="9" width="30" height="23" rx="6" fill="#ff7aa8" stroke="#a83062"/><rect x="9" y="13" width="22" height="15" rx="3" fill="#fff"/><path d="M17 16l7 4.5l-7 4.5z" fill="#ff5a90"/><path d="M12 4l5 5M28 4l-5 5" stroke="#a83062" stroke-width="2"/></svg>',
 bin:'<svg viewBox="0 0 40 40"><path d="M9 11h22l-3 25H12z" fill="#d4ecf7" stroke="#4a7a9a"/><ellipse cx="20" cy="11" rx="11" ry="3" fill="#ecf7fd" stroke="#4a7a9a"/><path d="M15 19a5 5 0 0 1 9 0l-2 1M25 27a5 5 0 0 1-9 0l2-1" stroke="#2a9a3a" stroke-width="2.4" fill="none"/></svg>',
 note:'<svg viewBox="0 0 40 40"><rect x="8" y="5" width="25" height="31" rx="2" fill="#fff7c8" stroke="#8a7a3a"/><path d="M12 13h17M12 18h17M12 23h12" stroke="#b0a060"/><circle cx="29" cy="29" r="6" fill="#e33" stroke="#911"/><path d="M29 35v4" stroke="#911" stroke-width="2"/></svg>',
 folder:'<svg viewBox="0 0 40 40"><path d="M4 11h12l3 3h17v20H4z" fill="#f5d36a" stroke="#a07a20"/><path d="M4 16h32v18H4z" fill="#fbe08a" stroke="#a07a20"/><rect x="14" y="19" width="12" height="9" fill="#9cf" stroke="#357"/></svg>',
 doc:'<svg viewBox="0 0 40 40"><path d="M9 4h16l7 7v25H9z" fill="#fff" stroke="#456"/><path d="M25 4v7h7" fill="#dde" stroke="#456"/><rect x="5" y="16" width="16" height="14" rx="2" fill="#2b5fb8"/><text x="13" y="27" font-size="11" fill="#fff" text-anchor="middle" font-weight="700" font-family="Tahoma">文</text></svg>',
 bat:'<svg viewBox="0 0 40 40"><rect x="6" y="7" width="28" height="26" rx="2" fill="#eee" stroke="#456"/><rect x="6" y="7" width="28" height="6" fill="#2b5fb8"/><path d="M11 19l4 3l-4 3M17 26h8" stroke="#333" stroke-width="2" fill="none"/></svg>',
 bbs:'<svg viewBox="0 0 40 40"><path d="M5 8h24v16H14l-6 6v-6H5z" fill="#e8312a"/><path d="M14 14h26v15h-4v6l-6-6H14z" fill="#2d64b3" transform="translate(-3 0)"/></svg>'
};

/* ---------- pixel figures (秀) ---------- */
const DOLL=['.....kkkkkk.....','....khhhhhhk....','...khhhhhhhhkc..','...khhhhhhhhhkc.','..khhsssssshhk..','..khsesssseshk..','..khsesssseshk..',
'..khspsssspshk..','..khhsssssshhk..','..kh.kssssk.hk..','..kh.kPPPPk.hk..','..khkppppppkhk..','.kskppwwwwppksk.','.kskppppppppksk.',
'.kskppppppppksk.','..kkPPPPPPPPkk..','..kPPPPPPPPPPk..','.kPPPPPPPPPPPPk.','.kkkkkkkkkkkkkk.','....ksk..ksk....','....ksk..ksk....','....ksk..ksk....',
'....kwk..kwk....','...kbbk..kbbk...','...kkkk..kkkk...'];
const DOLL_BACK=DOLL.map((r,i)=>i>=4&&i<=8?r.replace(/[sep]/g,'h'):r);
function px(rows,pal,glitch){let r='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{const col=pal[c];if(!col)return;
 const dx=glitch&&Math.random()<glitch?(Math.random()<.5?-1:1):0;r+=`<rect x="${x+dx}" y="${y}" width="1.02" height="1.02" fill="${col}"/>`}));
 return `<svg viewBox="-1 0 18 25" shape-rendering="crispEdges">${r}</svg>`}
const PAL={
 momo1:{k:'#2a1d2e',h:'#2b2230',s:'#ffd9c4',e:'#2a2540',p:'#fff6ea',P:'#4a3a3a',w:'#fff',c:'#ff7fb0',b:'#5a3a4a'},
 me:{k:'#1e2430',h:'#6a4a2a',s:'#ffd9c4',e:'#1e2430',p:'#7fb0dd',P:'#3c6e9e',w:'#fff',b:'#2c3e50'},
 jy:{k:'#1e2430',h:'#1a1a1a',s:'#f3cfa8',e:'#1e2430',p:'#fafafa',P:'#3a4a6a',w:'#fff',b:'#222'}
};
