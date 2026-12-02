/* ===== the programs on the computer ===== */
const DB={users:{},bars:{},threads:[],news:{},search:[],chats:{},qz:{entries:[],album:[],guest:[]},tc:{},videos:[],docs:{},recon:[]};
const U=id=>DB.users[id]||{n:id,c:'#9ab'};
function avatar(id,cls='av'){const u=U(id);
 if(u.svg)return `<span class="${cls}">${u.svg()}</span>`;
 if(u.av)return `<img class="${cls}" src="${IMG(u.av)}" alt="">`;
 return `<span class="${cls}">${AVGEN(id)}</span>`}
const T=id=>DB.threads.find(t=>t.id===id);
const visible=t=>t.day<=GAME.day&&(!t.until||GAME.day<=t.until);
const PER=20;

const APPS={
 open(k){
  if(k.startsWith('doc:'))return this.doc(k.slice(4));
  ({pc:()=>this.pc(),bin:()=>this.bin(),ie:()=>this.ie(),jj:()=>this.jj(),dd:()=>this.dd(),notes:()=>this.notes(),shots:()=>this.shots()})[k]?.();
 },
 refresh(k){if(GAME.body(k))this.open(k)},
 dayStart(d){
  this.jj();GAME.days[d].start&&GAME.days[d].start();
  const n=DB.news[d];if(n)GAME.balloon('寻寻新闻 · '+DB.newsDate(d),n[0][0],5000);
 },
 at2341(d){const f=GAME.days[d]&&GAME.days[d].at2341;f&&f()},

 /* ---------- small programs ---------- */
 pc(){GAME.win('pc','我的电脑',ICON.pc,420,300,`<div class="files">${[['本地磁盘 (C:)','pc'],['期末资料 (D:)','folder'],['DVD 驱动器 (E:)','pc'],['共享文档','folder']].map(x=>`<div class="file">${ICON[x[1]].replace('<svg','<svg width="44" height="44"')}<div>${x[0]}</div></div>`).join('')}</div>`)},
 bin(){GAME.win('bin','回收站',ICON.bin,420,300,`<div class="files">${(DB.binFiles||[]).filter(f=>f.day<=GAME.day).map(f=>`<div class="file">${ICON.doc.replace('<svg','<svg width="44" height="44"')}<div>${esc(f.n)}</div></div>`).join('')||'<p style="padding:12px;color:#888">回收站是空的。</p>'}</div>`)},
 doc(k){const d=DB.docs[k];if(!d)return;GAME.win('doc-'+k,d.title+' - 文字处理',ICON.doc,560,460,`<div class="doc">${d.html}</div>`)},

 /* ---------- 啾啾 messenger ---------- */
 jj(){
  const list=Object.entries(DB.chats).filter(([,c])=>!c.from||c.from<=GAME.day);
  const groups={};list.forEach(([id,c])=>{(groups[c.group]=groups[c.group]||[]).push([id,c])});
  this.jjOpen=this.jjOpen||{};
  const html=`<div class="jj"><div class="me">${avatar('me')}<div style="min-width:0"><div class="nk">小透明ゝ <span style="color:#2a2;font-weight:400">[在线]</span></div><div class="sg">${esc(U('me').sig)}</div></div>
  <svg style="position:absolute;right:6px;top:4px" width="48" height="38" viewBox="0 0 52 40"><circle cx="20" cy="16" r="11" fill="#ffd23f" stroke="#f0a000"/><path d="M14 34a9 9 0 0 1 4-16a11 11 0 0 1 20 2a8 8 0 0 1 6 14z" fill="#fff" stroke="#9cc"/></svg></div>
  <div style="display:flex;gap:4px;padding:4px 7px;border-bottom:1px solid #b9d9ef"><button class="jbtn" data-feed>★ 啾啾空间</button><button class="jbtn" data-myspace>我的空间</button></div>
  <div class="srch">搜索联系人、群、网页信息</div>
  <div class="list">${Object.entries(groups).map(([g,fs])=>{const open=this.jjOpen[g]!==false;const on=fs.filter(([,c])=>this.online(c)).length;
   return `<div class="grp" data-g="${esc(g)}">${open?'▼':'▶'} ${esc(g)} <small>[${on}/${fs.length}]</small></div>`+(open?fs.slice().sort((x,y)=>this.online(y[1])-this.online(x[1])).map(([id,c])=>{const u=U(c.who||id);
    return `<div class="fr${this.online(c)?'':' off'}" data-chat="${id}">${avatar(c.who||id,'av s'+(c.unread?' blink':''))}<div style="min-width:0;flex:1"><div class="n">${c.isGroup?'':this.stDot(c)}${esc(c.title||u.n)}<span class="stt">${this.stLabel[this.status(c)]||''}</span></div><div class="sg">${esc(this.sig(c,id))}</div></div>${c.unread?`<span class="unread">${c.unread}</span>`:''}</div>`}).join(''):'')}).join('')}</div>
  <div class="bot"><button class="jbtn">主菜单</button><button class="jbtn">查找</button><span style="margin-left:auto;color:#789">啾啾2010</span></div></div>`;
  const b=GAME.win('jj','啾啾2010',ICON.jj,250,560,html);
  const w=b.closest('.win');if(!w.dataset.placed&&innerWidth>760){w.style.left=(innerWidth-270)+'px';w.style.top='8px';w.dataset.placed=1}
  b.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{this.jjOpen[e.dataset.g]=this.jjOpen[e.dataset.g]===false;this.jj()});
  b.querySelectorAll('[data-chat]').forEach(e=>e.ondblclick=e.onclick=()=>this.chat(e.dataset.chat));
  b.querySelector('[data-feed]').onclick=()=>this.ie('qz:feed');b.querySelector('[data-myspace]').onclick=()=>this.ie('qz:me:home');
 },
 status(c){if(c.status)return c.status(GAME.day);if(c.online)return c.online(GAME.day)?'online':'offline';return 'online'},
 online(c){const s=this.status(c);return s!=='offline'&&s!=='invisible'},
 stLabel:{online:'',away:' [离开]',busy:' [忙碌]',q:' [Q我吧]',offline:'',invisible:''},
 stDot(c){const s=this.status(c);const k={online:'online',away:'away',busy:'busy',q:'q'}[s]||'off';return `<span class="st-dot st-${k}"></span>`},
 sig(c,id){const u=U(c.who||id);return (c.sigs&&c.sigs[GAME.day])||u.sig||''},
 push(id,steps,quiet){const c=DB.chats[id];c.q=(c.q||[]).concat(steps);c.unread=(c.unread||0)+steps.filter(s=>s[0]!=='me'&&s[0]!=='wait').length;
  if(!quiet)GAME.balloon('啾啾',`<b style="display:inline">${esc(c.title||U(c.who||id).n)}</b> 给你发来了新消息`,3500);
  this.refresh('jj');if(GAME.body('chat-'+id))this.play(id)},
 chat(id){const c=DB.chats[id];c.log=c.log||[];const u=U(c.who||id);
  const isG=!!c.isGroup;
  const html=`<div class="chat"><div class="hd">${avatar(c.who||id)}<div style="min-width:0;flex:1"><div class="nk">${esc(c.title||u.n)}</div><div class="sg">${esc(this.sig(c,id))}</div></div>${isG?'':`<button class="jbtn" data-space="${c.who||id}">★ 进入TA的空间</button>`}</div>
  <div class="cb"><div class="lf"><div class="log"></div><div class="ctool"><span>A</span><span>☺</span><span>✂ 截图</span><span style="margin-left:auto">消息记录▾</span></div><div class="inp"><span class="hint">${c.q&&c.q.length?'对方正在输入…':'（你暂时没有想说的话）'}</span></div>
  <div style="display:flex;justify-content:flex-end;gap:5px"><button class="jbtn" data-x>关闭(C)</button><button class="jbtn">发送(S)</button></div></div>
  <div class="rt"><div class="lbl">▾ ${isG?'群公告':'对方形象'}</div><div class="stage">${isG?`<div style="padding:6px;font-size:11px;align-self:start;color:#345;background:#fff;width:100%">${esc(c.notice||'')}</div>`:(c.doll?c.doll(GAME.day):'')}</div><div class="lbl">▾ ${isG?'群成员 ('+(c.members||[]).length+')':'我的形象'}</div><div class="stage" style="${isG?'background:#fff;place-items:start':''}">${isG?`<div class="mem">${(c.members||[]).map(m=>`<div><span class="st-dot st-${m[2]||'online'}"></span>${m[1]?`<i class="${m[1]==='话唠'?'ht':m[1]==='潜水'?'qs':''}">${m[1]}</i>`:''}${esc(U(m[0]).n)}</div>`).join('')}</div>`:px(DOLL,PAL.me)}</div></div></div></div>`;
  const b=GAME.win('chat-'+id,(isG?'群 - ':'与 ')+(c.title||u.n)+(isG?'':' 交谈中'),ICON.jj,560,470,html);
  b.querySelector('[data-x]').onclick=()=>{b.closest('.win').remove();GAME.tasks()};
  b.querySelectorAll('[data-space]').forEach(x=>x.onclick=()=>this.ie('qz:'+x.dataset.space+':home'));
  const lg=b.querySelector('.log');c.log.forEach(h=>lg.insertAdjacentHTML('beforeend',h));lg.scrollTop=lg.scrollHeight;
  c.unread=0;this.refresh('jj');this.play(id);
 },
 line(id,s){const c=DB.chats[id];let h='';const now=`${GAME.clock.h}:${String(GAME.clock.m).padStart(2,'0')}:${String(Math.floor(Math.random()*60)).padStart(2,'0')}`;
  const who=k=>k==='me'?'小透明ゝ':U(k).n;
  if(s[0]==='sys')h=`<div class="sys">${s[1]}</div>`;
  else if(s[0]==='me')h=`<div class="msg"><div class="w">小透明ゝ  ${now}</div><div class="t">${s[1]}</div></div>`;
  else if(s[0]==='them')h=`<div class="msg them"><div class="w">${esc(U(c.who||id).n)}  ${now}</div><div class="t">${s[1]}</div></div>`;
  else if(s[0]==='g')h=`<div class="msg ${s[1]==='me'?'':'them'}"><div class="w">${esc(who(s[1]))}  ${now}</div><div class="t">${s[2]}</div></div>`;
  c.log.push(h);const b=GAME.body('chat-'+id);if(b){const lg=b.querySelector('.log');lg.insertAdjacentHTML('beforeend',h);lg.scrollTop=lg.scrollHeight}},
 play(id){const c=DB.chats[id];if(c.playing)return;
  const step=()=>{const b=GAME.body('chat-'+id);if(!b){c.playing=false;return}
   const inp=b.querySelector('.inp');
   if(!c.q||!c.q.length){c.playing=false;inp.innerHTML='<span class="hint">（你暂时没有想说的话）</span>';return}
   const s=c.q.shift();
   if(s[0]==='choose'){c.playing=false;
    inp.innerHTML='<span class="hint">选择你要回复的话：</span>'+s[1].map((o,i)=>`<button class="cho" data-i="${i}">${o[0]}</button>`).join('');
    inp.querySelectorAll('.cho').forEach(x=>x.onclick=()=>{const o=s[1][x.dataset.i];if(o[1])GAME.flags[o[1]]=true;
     c.q=(o[2]||[]).concat(c.q);inp.innerHTML='<span class="hint">…</span>';c.playing=true;setTimeout(step,300)});return}
   if(s[0]==='wait'){c.playing=true;return setTimeout(step,s[1])}
   if(s[0]==='fn'){s[1]();return setTimeout(step,50)}
   this.line(id,s);c.playing=true;inp.innerHTML='<span class="hint">对方正在输入…</span>';
   setTimeout(step,s[0]==='me'?700:Math.min(2600,700+String(s[s.length-1]).length*35));
  };
  c.playing=true;setTimeout(step,500);
 },

 /* ---------- IE + websites ---------- */
 ie(route){
  this.hist=this.hist||[];this.fwd=this.fwd||[];
  if(route){if(this.route)this.hist.push(this.route);this.route=route;this.fwd=[]}
  if(!this.route)this.route='home';
  const r=this.route;const page=SITES.render(r);
  const html=`<div class="ie"><div class="mb"><span>文件(F)</span><span>编辑(E)</span><span>查看(V)</span><span>收藏(A)</span><span>工具(T)</span><span>帮助(H)</span></div>
  <div class="tbr"><button data-nav="back"><span class="rnd">◀</span>后退</button><button data-nav="fwd"><span class="rnd" style="background:radial-gradient(circle at 35% 30%,#bbb,#777)">▶</span></button>
  <button data-nav="ref">⟳ 刷新</button><button data-nav="home">⌂ 主页</button><button data-nav="bbs">${ICON.bbs.replace('<svg','<svg width="16" height="16"')} 回声吧</button><button data-go="tc:home">🎓 同窗网</button><button data-go="jz:hot">🐦 叽喳</button><button data-go="qz:feed">✿ 空间</button></div>
  <div class="ad">地址(D)<div class="u">${esc(page.url)}</div><button class="go">转到</button></div>
  <div class="pg">${page.html}</div><div class="st">${ICON.ie.replace('<svg','<svg width="14" height="14"')}<i>完成</i><div class="ld"><b></b></div><span>Internet</span></div></div>`;
  const b=GAME.win('ie',page.title+' - 网上冲浪',ICON.ie,Math.min(900,innerWidth-280),Math.min(640,innerHeight-50),html);
  const ld=b.querySelector('.ld b');requestAnimationFrame(()=>ld.style.width='100%');
  b.querySelector('.pg').scrollTop=0;
  b.querySelectorAll('[data-nav]').forEach(x=>x.onclick=()=>{const n=x.dataset.nav;
   if(n==='back'&&this.hist.length){this.fwd.push(this.route);this.route=this.hist.pop();this.ie()}
   else if(n==='fwd'&&this.fwd.length){this.hist.push(this.route);this.route=this.fwd.pop();this.ie()}
   else if(n==='ref')this.ie();else if(n==='home')this.ie('home');else if(n==='bbs')this.ie('bbs')});
  b.querySelectorAll('[data-go]').forEach(x=>x.onclick=e=>{e.preventDefault();this.ie(x.dataset.go)});
  b.querySelectorAll('form[data-q]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value.trim();if(v)this.ie(f.dataset.q+v)});
  b.querySelectorAll('[data-act]').forEach(x=>x.onclick=()=>this.act(x));
  b.querySelectorAll('form[data-login]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const u=f.u.value.trim().toLowerCase(),p=f.p.value.replace(/\D/g,'');
   if(u==='xiaotouming1024'&&p==='0314302'){GAME.login='小透明ゝ';GAME.balloon('回声吧','登录成功！欢迎回来，小透明ゝ',2800);this.ie()}
   else{GAME.balloon('回声吧','用户名或密码错误。',2400);f.p.value=''}});
  b.querySelectorAll('[data-logout]').forEach(x=>x.onclick=()=>{GAME.login=null;this.ie()});
  page.after&&page.after(b);
 },
 act(x){const k=x.dataset.act,id=x.dataset.id;
  if(k==='like'){if(GAME.likes.has(id)){GAME.likes.delete(id);x.classList.remove('on');x.textContent='顶'}else{GAME.likes.add(id);x.classList.add('on');x.textContent='已顶'}}
  if(k==='repost'){GAME.reposts++;(GAME.myReposts=GAME.myReposts||[]).push({day:GAME.day,tid:id,t:(T(id)||{}).title||''});x.classList.add('on');x.textContent='已转发';GAME.balloon('回声吧','已转发到你的啾啾空间',2400)}
  if(k==='shot'){const t=T(id);GAME.shoot((t?t.title:'截图').replace(/[【】｜|：:？?！!]/g,'').slice(0,12),x.dataset.img||'')}
  if(k==='report'){GAME.reports++;x.classList.add('on');x.textContent='已举报';GAME.balloon('回声吧','举报成功，感谢你为净化网络环境做出的贡献',2600)}
 },

 /* ---------- 弹弹 video ---------- */
 dd(vid){const vs=DB.videos.filter(v=>v.day<=GAME.day).sort((a,b)=>b.day-a.day);
  let inner;
  if(vid){const v=DB.videos.find(x=>x.id===vid);
   inner=`<div class="player"><button class="a" data-v="">◀ 返回首页</button><h3 style="margin:8px 0">${esc(v.title)}${v.en?`<span class="en">${v.en}</span>`:''}</h3>
   <div style="color:#888;margin-bottom:6px">UP主：${esc(U(v.up).n)} · 播放 ${v.plays} · 弹幕 ${v.dmCount||v.dm.length*37}</div>
   <div class="screen" id="scr" style="background-image:url(${v.img?IMG(v.img):''})">${v.img?'':esc(v.title)}<div class="cap" id="cap"></div></div>
   <div style="display:flex;gap:10px;margin:8px 0"><button class="act" data-vact="like">👍 赞</button><button class="act" data-vact="shot">✂ 截图</button>${GAME.pinBtn('v-'+v.id,v.title,'弹弹视频',v.clue)}</div>
   <div class="vcm"><b>评论 (${(v.comments||[]).length})</b>${(v.comments||[]).map((c,i)=>`<div class="c">${avatar(c[0],'av xs')}<div><b>${esc(U(c[0]).n)}</b>：${c[1]}${c[2]?'<div>'+GAME.pinBtn('vc-'+v.id+i,c[1].replace(/<[^>]+>/g,''),'弹弹 · '+v.title,c[2])+'</div>':''}</div></div>`).join('')}</div></div>`;
  }else inner=`<div class="nav"><span>动画</span><span>音乐</span><span>游戏</span><span>娱乐</span><span>校园</span><span>吃瓜</span></div>
   <div style="padding:6px 14px;color:#888;font-size:11px">【公告】弹弹弹幕礼仪守则：友善发言，理性吃瓜</div>
   <div class="grid">${vs.map(v=>`<div class="v" data-v="${v.id}"><div class="th" style="${v.img?`background-image:url(${IMG(v.img)})`:''}">${v.img?'':esc(v.title)}<small>${v.len}</small></div><p>${esc(v.title)}</p><div style="color:#999;font-size:11px">${esc(U(v.up).n)} · ${v.plays}</div></div>`).join('')}</div>`;
  const b=GAME.win('dd','弹弹 - ( ゜- ゜)つロ 干杯~',ICON.dd,760,560,`<div class="dd"><div class="hd"><b>弹弹</b></div>${inner}</div>`);
  b.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>this.dd(x.dataset.v||undefined));
  if(vid){const v=DB.videos.find(x=>x.id===vid);let i=0,j=0;const scr=b.querySelector('#scr'),cap=b.querySelector('#cap');
   const fire=()=>{if(!scr.isConnected)return clearInterval(iv);const e=document.createElement('span');e.className='dm';e.textContent=v.dm[i++%v.dm.length];e.style.top=(5+Math.random()*70)+'%';scr.append(e);setTimeout(()=>e.remove(),8000);
    if(v.caps&&i%3===1)cap.textContent=v.caps[j++%v.caps.length]};
   fire();const iv=setInterval(fire,750);GAME.timers.push(iv);
   b.querySelectorAll('[data-vact]').forEach(x=>x.onclick=()=>{if(x.dataset.vact==='shot')GAME.shoot('弹弹_'+v.title.slice(0,8),v.img);else{x.classList.add('on');GAME.likes.add('v-'+v.id)}});
  }
 },

 /* ---------- 线索本 ---------- */
 notes(){const items=[...GAME.pins.entries()];const found=GAME.cluesFound();
  const html=`<div class="nb"><h3>✎ 线索本 <small style="color:#888;font-weight:400">${items.length} 条收藏</small></h3>
  <div style="color:#777">在网上看到觉得可疑的东西，就点 📌 收藏到这里。然后自己判断：它可信吗？<span class="en">Pin anything suspicious with 📌, then decide whether you trust it.</span></div>
  ${items.length?items.map(([id,p])=>`<div class="it"><div>${esc(p.text)}</div><div class="src">来源：${esc(p.src)}</div>
   <div class="tg"><button data-mk="${esc(id)}" data-v="ok" class="${p.mark==='ok'?'on':''}">可信</button><button data-mk="${esc(id)}" data-v="dub" class="dub ${p.mark==='dub'?'on':''}">存疑</button><button data-un="${esc(id)}">移除</button></div></div>`).join(''):'<p style="color:#999">还没有收藏任何东西。</p>'}
  <div class="rec"><b>还原事实</b><span class="en">What really happened</span>${DB.recon.map(r=>{const ok=r.need.every(c=>found.has(c));return `<p>${ok?L(r.zh,r.en):'<span class="bk">██████████████</span>'}</p>`}).join('')}
  <div style="color:#999;font-size:11px;margin-top:6px">已拼出 ${DB.recon.filter(r=>r.need.every(c=>found.has(c))).length} / ${DB.recon.length}</div></div></div>`;
  const b=GAME.win('notes','线索本',ICON.note,420,520,html);
  b.querySelectorAll('[data-mk]').forEach(x=>x.onclick=()=>{const p=GAME.pins.get(x.dataset.mk);p.mark=p.mark===x.dataset.v?'':x.dataset.v;this.notes()});
  b.querySelectorAll('[data-un]').forEach(x=>x.onclick=()=>{GAME.pins.delete(x.dataset.un);GAME.icons();this.notes()});
 },
 shots(){const b=GAME.win('shots','我的截图',ICON.folder,460,360,GAME.shots.length?`<div class="files">${GAME.shots.map(s=>`<div class="file" ${s.img?`data-zoom="${IMG(s.img)}"`:''}><div class="thm" style="${s.img?`background-image:url(${IMG(s.img)})`:''}"></div>${esc(s.name)}</div>`).join('')}</div>`:'<p style="padding:14px;color:#888">文件夹是空的。</p>')},
};

/* ===== websites inside the browser ===== */
const SITES={
 render(r){const [k,...rest]=r.split(':');const a=rest.join(':');
  const f={home:()=>this.home(),s:()=>this.search(a),bbs:()=>this.bbs(),bar:()=>this.bar(a),t:()=>this.thread(a),bu:()=>this.buser(a),qz:()=>this.qz(a||'home'),tc:()=>this.tc(a),stats:()=>this.stats(),momos:()=>this.momos(),snap:()=>this.snap(a)}[k];
  return f?f():{title:'无法显示网页',url:'http://'+r,html:'<p style="padding:20px">该页无法显示。</p>'}},
 home(){const n=DB.news[GAME.day]||[];return {title:'寻寻一下，你就知道',url:'http://www.xunxun.com/',html:`<div class="seek"><div class="logo"><span>X</span><span>u</span><span>n</span><span>X</span><span>u</span><span>n</span></div>
  <nav><span>新闻</span><b>网页</b><span>回声吧</span><span>知道</span><span>MP3</span><span>图片</span></nav>
  <form data-q="s:"><input aria-label="搜索" placeholder=""><button class="sb">寻寻一下</button></form>
  <div class="news"><h4>今日热点 · ${DB.newsDate(GAME.day)}</h4><ol>${n.map(x=>`<li>${L(esc(x[0]),x[1])}</li>`).join('')}</ol></div>
  <p style="color:#aaa;font-size:11px;margin-top:30px">设寻寻为主页 · 寻寻推广 · ©2010 XunXun</p></div>`}},
 search(q){const s=q.toLowerCase();let res=[];
  DB.search.forEach(e=>{if(e.from>GAME.day||(e.to&&GAME.day>e.to))return;if(e.kw.some(k=>s.includes(k.toLowerCase())))res=res.concat(e.res)});
  return {title:q+'_寻寻搜索',url:'http://www.xunxun.com/s?wd='+q,html:`<div class="res"><form data-q="s:" style="display:flex;gap:4px;margin-bottom:8px"><input value="${esc(q)}" style="flex:1;font-size:15px;padding:3px" aria-label="搜索"><button class="sb">寻寻一下</button></form>
  <div class="cnt">寻寻为您找到相关结果约 ${res.length?res.length*1237+48:0} 个</div>
  ${res.length?res.map(x=>`<div class="r"><button class="a" data-go="${x.go}">${esc(x.t)}</button>${x.snap?`<button class="a snap" data-go="${x.snap}">网页快照</button>`:''}<div>${x.d||''}</div><div class="u">${esc(x.u)}</div></div>`).join(''):`<p>抱歉，没有找到与"<b>${esc(q)}</b>"相关的网页。</p><p style="color:#888">建议：检查输入是否正确，或换一个关键词试试。</p>`}</div>`}},
 momos(){const names=['momo','momo_0802','Momo酱','momo小可爱','momo_2009','木木momo','momo今天也要加油','momo吃不胖','momo的猫','momo_dream','momo不说话','momo1996','momo♡','小momo','momo在睡觉','momo_xixi'];
  return {title:'momo_寻寻搜索',url:'http://www.xunxun.com/s?wd=momo',html:`<div class="res"><div class="cnt">寻寻为您找到"momo"相关用户约 37,402 个</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px">${names.map(n=>`<div style="border:1px solid #dde;padding:6px">${n==='momo今天也要加油'?`<button class="a" data-go="qz:home">${n}</button>`:`<span style="color:#557">${n}</span>`}<div style="color:#999;font-size:11px">啾啾空间</div></div>`).join('')}</div><p style="color:#888;margin-top:12px">太多叫 momo 的人了。也许你需要她完整的 ID。<span class="en">Too many people called momo. You may need her full ID.</span></p></div>`}},
 bbsHead(sel){return `<div class="bbs"><div class="top">${GAME.login?`<span>欢迎你，<b>${esc(GAME.login)}</b></span><span>我的回声</span><span>站内信 (0)</span><button class="a" data-logout>退出</button>`:`<form class="login" data-login><span>游客 guest_1024</span><input name="u" placeholder="用户名" aria-label="用户名"><input name="p" type="password" placeholder="密码" aria-label="密码"><button>登录</button><span>注册</span></form>`}</div>
  <div class="hd"><div class="lg">${ICON.bbs.replace('<svg','<svg width="34" height="34"')}回声<em>吧</em></div><form data-q="bar:"><input aria-label="进入吧" placeholder="输入吧名，进入讨论区"><button class="sb">进入吧</button></form></div>
  <div class="nav">${Object.keys(DB.bars).map(b=>`<button data-go="bar:${b}" class="${b===sel?'on':''}">${b}</button>`).join('')}</div>`},
 side(){const hot=DB.threads.filter(visible).sort((a,b)=>(b.heat||0)-(a.heat||0)).slice(0,6);
  return `<div class="side"><div class="box"><h5>🔥 全站热帖</h5><ul>${hot.map(t=>`<li><button class="a" data-go="t:${t.id}:1">${esc(t.title.slice(0,18))}</button></li>`).join('')}</ul></div><div class="box ad">期末不挂科<br>四六级包过班<br>报名请加啾啾群</div><div class="box"><h5>吧规</h5><ul><li>文明发言</li><li>禁止人身攻击</li><li>禁止发布他人隐私</li></ul></div></div>`},
 bbs(){const ts=DB.threads.filter(visible).sort((a,b)=>(b.heat||0)-(a.heat||0)).slice(0,24);
  return {title:'回声吧——全球最大的中文社区',url:'http://bbs.huisheng.com/',html:this.bbsHead('')+`<div class="wrap"><div><h3 style="margin:4px 0 8px">今日热门 · ${DB.newsDate(GAME.day)}</h3>${this.tlist(ts,true)}</div>${this.side()}</div></div>`}},
 bar(name){if(!DB.bars[name])return {title:'回声吧',url:'http://bbs.huisheng.com/f?kw='+name,html:this.bbsHead('')+`<p style="padding:20px">"${esc(name)}吧"还没有被创建。</p></div>`};
  const ts=DB.threads.filter(t=>visible(t)&&t.bar===name).sort((a,b)=>(b.top?1:0)-(a.top?1:0)||b.day-a.day||(b.heat||0)-(a.heat||0));
  return {title:name+'_回声吧',url:'http://bbs.huisheng.com/f?kw='+name,html:this.bbsHead(name)+`<div class="wrap"><div><div style="padding:4px 0 8px;color:#666">${esc(DB.bars[name])} · 主题 ${ts.length*31+7}</div>${this.tlist(ts)}<div class="replybox">游客不能发表主题，请先 <u>登录</u> 或 <u>注册</u>。</div></div>${this.side()}</div></div>`}},
 tlist(ts,showBar){return `<table class="tl"><tr><th>点击</th><th>回复</th><th>标题</th><th>作者</th></tr>${ts.map(t=>`<tr><td class="n">${t.views||Math.floor((t.heat||1)*13)}</td><td class="n">${this.count(t)}</td><td>${t.top?'<span class="tag">置顶</span>':''}${t.jing?'<span class="tag j">精</span>':''}<button class="a" data-go="t:${t.id}:1">${esc(t.title)}</button>${t.en?`<span class="en">${t.en}</span>`:''}${showBar?`<div style="color:#999;font-size:11px">${esc(t.bar)}吧</div>`:''}</td><td class="au">${esc(U(t.author).n)}</td></tr>`).join('')}</table>`},
 count(t){return (t.floorsFn?t.floorsFn():t.floors).length-1},
 thread(a){const [id,pg]=a.split(':');const t=T(id);if(!t||!visible(t))return {title:'回声吧',url:'http://bbs.huisheng.com/p/'+id,html:this.bbsHead('')+'<p style="padding:20px">很抱歉，该贴已被删除。</p></div>'};
  if(t.deleted&&t.deleted())return {title:'回声吧',url:'http://bbs.huisheng.com/p/'+id,html:this.bbsHead(t.bar)+`<div style="padding:40px;text-align:center;color:#888">${L('很抱歉，该贴已被作者删除。','Sorry, this post has been deleted by the author.')}</div></div>`};
  const fs=t.floorsFn?t.floorsFn():t.floors;const p=+pg||1;const pages=Math.ceil(fs.length/PER);
  const pager=pages>1?`<div class="pager">${p>1?`<button data-go="t:${id}:${p-1}">上一页</button>`:''}${Array.from({length:pages},(_,i)=>`<button data-go="t:${id}:${i+1}" class="${i+1===p?'on':''}">${i+1}</button>`).join('')}${p<pages?`<button data-go="t:${id}:${p+1}">下一页</button>`:''}<span style="color:#888">共 ${pages} 页</span></div>`:'';
  const body=fs.slice((p-1)*PER,p*PER).map((f,i)=>{const n=(p-1)*PER+i+1;const u=U(f.u);
   return `<div class="fl ${f.dim?'dim':''}"><div class="who">${avatar(f.u,'av')}<div><button class="a" data-go="bu:${f.u}">${esc(u.n)}</button><div class="lv">${u.lv||'Lv.'+(1+(u.n||'').length%6)+' 初级粉丝'}</div></div></div>
   <div class="ct">${f.t}${f.img?`<img class="pic" src="${IMG(f.img)}" data-zoom="${IMG(f.img)}" alt="">`:''}${u.sigl?`<div class="sigl">${u.sigl}</div>`:''}
   <div class="meta">${n===1?`<button class="act ${GAME.likes.has(id)?'on':''}" data-act="like" data-id="${id}">${GAME.likes.has(id)?'已顶':'顶'}</button><button class="act" data-act="repost" data-id="${id}">转发</button><button class="act" data-act="shot" data-id="${id}" data-img="${f.img||''}">截图</button><button class="act" data-act="report" data-id="${id}">举报</button>`:''}
   ${GAME.pinBtn(id+'#'+n,(f.pinText||f.t.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()).slice(0,80),t.bar+'吧 · '+t.title.slice(0,16)+' · '+n+'楼',f.clue)}<span>${n}楼</span><span>${f.time||t.time||'12-0'+t.day+' 2'+(n%4)+':'+String(10+n%50).padStart(2,'0')}</span></div></div></div>`}).join('');
  return {title:t.title+'_'+t.bar+'吧',url:'http://bbs.huisheng.com/p/'+(100038000+id.length*7919+t.day),html:this.bbsHead(t.bar)+`<div class="th"><h2>${esc(t.title)}${t.en?`<span class="en">${t.en}</span>`:''}</h2>${pager}${body}${pager}<div class="replybox">游客不能回复，请先登录。</div></div></div>`}},
 buser(id){const u=U(id);if(!GAME.login)return {title:'请先登录_回声吧',url:'http://bbs.huisheng.com/home?un='+u.n,html:this.bbsHead('')+`<div class="lockmsg">${L('登录后才能查看用户的主页和发言记录。','Log in to see this user\'s profile and post history.')}</div></div>`};const posts=[];DB.threads.filter(visible).forEach(t=>(t.floorsFn?t.floorsFn():t.floors).forEach((f,i)=>{if(f.u===id)posts.push([t,i+1,f])}));
  return {title:u.n+'的回声吧主页',url:'http://bbs.huisheng.com/home?un='+u.n,html:this.bbsHead('')+`<div style="display:flex;gap:16px;padding:16px;align-items:center">${avatar(id,'av')}<div><h3 style="margin:0">${esc(u.n)}</h3><div style="color:#888">吧龄：${u.age||'2.1年'} · 发贴：${posts.length+(u.extraPosts||37)}</div>${u.sigl?`<div style="color:#999;border-top:1px dashed #ddd;margin-top:6px;padding-top:4px">签名档：${u.sigl}</div>`:''}</div></div>
  <div style="padding:0 16px 16px"><h4>TA 最近的发言</h4>${posts.map(([t,n,f])=>`<div style="border-bottom:1px dotted #ccd;padding:6px 0"><button class="a" data-go="t:${t.id}:${Math.ceil(n/PER)}">${esc(t.title)}</button> <span style="color:#999">${n}楼</span><div style="color:#555">${f.t.replace(/<[^>]+>/g,' ').slice(0,90)}</div></div>`).join('')||'<p style="color:#999">暂无。</p>'}${u.more||''}</div></div>`}},
 qz(a){let [u,tab]=a.split(':');if(['home','log','album','guest',''].includes(u)){tab=u;u='momo'}tab=tab||'home';
  if(u==='feed')return QZ.feed();return u==='momo'?QZ.render(tab):QZ.simple(u,tab)},
 tc(uid){return TC.render(uid)},
 stats(){return STATS()},
 snap(k){const s=DB.snaps&&DB.snaps[k];return s?s():{title:'快照',url:'',html:'<p style="padding:20px">快照不存在。</p>'}},
};
DB.newsDate=d=>['','12月1日','12月2日','12月3日','12月4日','12月5日'][d]||'';
