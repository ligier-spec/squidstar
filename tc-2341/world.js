/* ===== people, places and pages that exist on every day ===== */
Object.assign(DB.users,{
 me:{n:'小透明ゝ',av:'av_shiba',sig:'期末周…谁来救救我 ヽ(´Д`)ノ'},
 momo:{n:'momo今天也要加油',av:'av_momo',sig:'今天也要加油鸭 ☁',lv:'Lv.4 资深粉丝',age:'1.3年',extraPosts:12},
 jy:{n:'是阿屿呀',av:'av_jiangyu',sig:'冬天了，记得给楼下的猫留点吃的',sigl:'游戏ID：屿你同行 ｜ 国标冲冲冲 ｜ 软工2023',lv:'Lv.7 核心会员',age:'2.4年'},
 wall:{n:'湖畔校园墙',c:'#2d64b3',lv:'Lv.12 吧主',sigl:'投稿请私信墙君 · 匿名保护每一位同学',extraPosts:4210},
 tao:{n:'桃桃ζ﹏',c:'#ff7fb0',sig:'[转]校园墙那个你们看了没！！！'},
 lin:{n:'lin_lin',av:'av_linlin',sig:'别只看截图。',sigl:'— 慢一点下结论 —'},
 ali:{n:'阿梨',c:'#9a6ad0',sig:'期末周的我是一条咸鱼'},
 suwan:{n:'晚风不晚',av:'av_suwan',sig:'',sigl:''},
 dz:{n:'壮壮今天上星耀了吗',av:'av_dazhuang',sig:'兄弟就是要讲义气',sigl:'峡谷第一辅助 · 有事私聊'},
 zy:{n:'正义路人甲',av:'av_zhengyi',sigl:'看不惯就要说'},
 lzk:{n:'理中客',av:'av_lizhongke',sigl:'不站队，只讲道理'},
 uncle:{n:'老张钓鱼',av:'av_uncle',sigl:'心平气和，家和万事兴'},
 mao:{n:'喵了个咪',c:'#f39a2b'},kevin:{n:'kevin_lift',c:'#2a9a6a'},hsrb:{n:'回声日报',c:'#d9213f',lv:'Lv.15 认证账号',sigl:'每日爆料 · 120万人关注'},
 sec:{n:'啾啾小秘书',c:'#ffb21f',sig:'有问题就找小秘书～'},
 cls:{n:'汉语言2023级',c:'#4aa0e0'},
 bz:{n:'班长-周周',c:'#3a7ad0'},
 mom:{n:'妈妈',c:'#c86',sig:'手机啾啾在线'},dad:{n:'老爸',c:'#668',sig:''},
 yu:{n:'小雨不带伞',c:'#6ab',sig:'明天早八，我先睡了'},tang:{n:'糖糖今天减肥了吗',c:'#e8a',sig:'没有。'},
 old1:{n:'厌倦了迷茫',av:'av_fz3',sig:'是你苍白了我的等待'},old2:{n:'╰つ戏子',av:'av_fz2',sig:'把微笑的一面露出'},old3:{n:'染指、红颜泪',av:'av_fz1',sig:'[转]NND。'},old4:{n:'唐灵',av:'av_fz7',sig:'11月10日，卡哇伊~'},
 chigua:{n:'吃瓜第一线',c:'#7a8a3a'},goose:{n:'一只路过的鹅',c:'#ddd'},
});
const NOISE_USERS=['冰糖雪梨ゝ','考研狗的日常','南风知我意','奶茶续命中','佛系少女','高数挂了三次','宿舍楼下的路灯','学渣一枚','emo的土豆','今天也没早起','一条咸鱼','追风少年','安静的美男子','叶落无声','七号楼的风','不想上早八','学霸请带带我','蓝色忧郁','小透明不透明','路过打酱油','苏打绿茶','我是吃瓜群众','Lucky','晴天娃娃','皮卡丘不皮','夏天的冰西瓜','momo不是我','程序猿小王','爱吃辣条','秋天的第一杯奶茶'];
NOISE_USERS.forEach((n,i)=>DB.users['n'+i]={n,c:['#7a9ad0','#d07a9a','#9ad07a','#d0a07a','#7ad0c0','#a07ad0','#999'][i%7]});
const nu=i=>'n'+(i%NOISE_USERS.length);

Object.assign(DB.bars,{'湖畔大学':'湖畔大学官方讨论区，欢迎新老同学','校园墙':'湖畔校园墙 · 投稿、吐槽、求助、表白','峡谷之巅':'峡谷之巅玩家聚集地 · 开黑 · 上分','表白':'说出你不敢说的话','二手':'毕业甩卖 · 二手交易','失物招领':'丢了东西来这里'});

/* ---------- chat screenshots ---------- */
const CHAT_HALF=`<div class="shot"><div class="cut">✂ - - - - - -</div><div class="bub me">今晚还一起打吗 带你上星耀</div><div class="bub">好呀谢谢！你请的奶茶也太好喝了</div><div class="bub me">那周末一起去看电影？</div><div class="bub">我觉得我们还是做朋友比较好…对不起</div><div class="gameinv">【峡谷之巅】屿你同行 邀请你组队</div></div>`;

/* ---------- momo's 啾啾空间 ---------- */
const QZ={
 tabs:[['home','主页'],['log','日志'],['album','相册'],['guest','留言板']],
 render(tab){const d=GAME.day;const sig=U('momo').sig;
  const locked=tab==='log'&&DB.qz.lockFrom&&d>=DB.qz.lockFrom;
  let main='';
  if(tab==='home'){const ents=DB.qz.entries.filter(e=>e.day<=d).slice(0,3);
   main=`<div class="card"><h4>✿ 说说</h4>${(DB.qz.talk[d]||'').replace(/\n/g,'<br>')}</div><div class="card" style="margin-top:10px"><h4>✿ 最新日志</h4>${ents.map(e=>`<div class="ent"><button class="a" data-go="qz:momo:log">${esc(e.title)}</button> <span class="d">${e.date}</span></div>`).join('')}</div>`}
  else if(tab==='log')main=locked?`<div class="card lock">🔒 主人设置了访问权限，仅好友可见。<span class="en">The owner has restricted access.</span></div>`:
   `<div class="card">${DB.qz.entries.filter(e=>e.day<=d).map(e=>`<div class="ent"><h5>${esc(e.title)}</h5><div class="d">${e.date} · 阅读(${e.reads||12}) · 评论(${e.cmts||1})</div><div style="margin-top:6px">${e.html}</div>${e.img?`<img src="${IMG(e.img)}" data-zoom="${IMG(e.img)}" style="max-width:260px;border:4px solid #fff;box-shadow:0 0 0 1px #ffc0dc;margin-top:6px;cursor:zoom-in" alt="">`:''}<div style="margin-top:4px">${GAME.pinBtn('qz-'+e.id,e.title+'：'+e.html.replace(/<[^>]+>/g,'').slice(0,50),'momo的啾啾空间 · 日志',e.clue)}</div></div>`).join('')}</div>`;
  else if(tab==='album')main=`<div class="card"><div class="alb">${DB.qz.album.filter(a=>a.day<=d).map(a=>`<figure><img src="${IMG(a.img)}" data-zoom="${IMG(a.img)}" alt="">${esc(a.cap)}<div>${GAME.pinBtn('qza-'+a.img,'相册「'+a.cap+'」','momo的啾啾空间 · 相册',a.clue)}</div></figure>`).join('')}</div></div>`;
  else main=`<div class="card"><h4>✿ 留言板 (${DB.qz.guest.filter(g=>g.day<=d).length})</h4>${DB.qz.guest.filter(g=>g.day<=d).slice().reverse().map(g=>`<div class="gb">${avatar(g.u,'av s')}<div><b>${esc(U(g.u).n)}</b> <span class="d" style="color:#b98;font-size:11px">${g.date||''}</span><div>${g.t}</div></div></div>`).join('')}</div>`;
  return {title:'momo的小角落 [啾啾空间]',url:'http://user.jiujiu.com/momo_jiayou',html:`<div class="qz"><div class="bn"><div>✧ momo的小角落 ✧<small>${esc(sig)}</small></div>${'✦✧✦✧✦'.split('').map((s,i)=>`<span class="sp" style="left:${8+i*20}%;top:${15+(i%3)*25}%;animation-delay:${i*.3}s">${s}</span>`).join('')}</div>
  <div class="tabs">${this.tabs.map(([k,n])=>`<button data-go="qz:momo:${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>
  <div class="wrap"><div><div class="card"><div class="music">♪ 背景音乐：《小星星变奏曲》八音盒版</div><div class="doll">${DB.qz.doll(d)}</div><div style="text-align:center;margin-top:6px"><b>momo今天也要加油</b><div style="font-size:11px">♀ · 湖畔大学 · 汉语言</div></div></div>
  <div class="card" style="margin-top:10px"><h4>✿ 最近访客</h4>${(DB.qz.visitors[d]||[]).map(v=>`<div style="display:flex;gap:6px;align-items:center;margin:3px 0">${avatar(v,'av xs')}${esc(U(v).n)}</div>`).join('')}<div style="font-size:11px;color:#b98;margin-top:4px">总访问量：${DB.qz.views[d]||'1,024'}</div></div></div><div>${main}</div></div></div>`}},
};

/* ---------- everyone else's space + the friends' feed ---------- */
DB.spaces={};
const THEMES={pink:['#fbe3f0','#ffb3d9,#e3c6ff','#a0406a'],blue:['#e3f0fb','#9ad0ff,#cfe6ff','#2a5a9a'],black:['#1a1a22','#3a2a4a,#111','#d8c8ff'],green:['#e8f6e0','#bfe8a0,#e8ffd8','#3a6a2a'],gold:['#fbf3dc','#ffe08a,#fff3c8','#8a6a1a']};
Object.assign(QZ,{
 simple(uid,tab){const sp=DB.spaces[uid]||{};const u=U(uid);const d=GAME.day;const th=THEMES[sp.theme||'blue'];
  if(uid==='me'){sp.talks=(sp.talks||[]).filter(t=>!t.rp).concat((GAME.myReposts||[]).map(r=>({day:r.day,rp:1,t:'转发了回声吧帖子：<button class="a" data-go="t:'+r.tid+':1">'+esc(r.t)+'</button>'})))}
  const talks=(sp.talks||[]).filter(t=>t.day<=d).slice().reverse();
  const guest=(sp.guest||[]).filter(g=>g.day<=d).slice().reverse();
  const locked=sp.lock&&sp.lock(d);
  const main=locked?`<div class="card lock">🔒 ${esc(sp.lockMsg||'主人设置了访问权限，仅好友可见。')}</div>`:
   tab==='guest'?`<div class="card"><h4>✿ 留言板 (${guest.length})</h4>${guest.map(g=>`<div class="gb">${avatar(g.u,'av s')}<div><b>${esc(U(g.u).n)}</b><div>${g.t}</div></div></div>`).join('')||'<p>还没有人留言。</p>'}</div>`:
   `<div class="card"><h4>✿ 说说</h4>${talks.map(t=>`<div class="ent"><div class="d">${t.date||DB.newsDate(t.day)}</div><div>${t.t}</div>${t.img?`<img src="${IMG(t.img)}" data-zoom="${IMG(t.img)}" style="max-width:240px;margin-top:4px;cursor:zoom-in" alt="">`:''}${t.cm?`<div style="font-size:11px;margin-top:4px;opacity:.8">${t.cm.map(c=>`<b>${esc(U(c[0]).n)}</b>：${c[1]}`).join('<br>')}</div>`:''}<div>${GAME.pinBtn('sp-'+uid+t.day+String(t.t).length,u.n+'的说说：'+String(t.t).replace(/<[^>]+>/g,'').slice(0,40),u.n+'的啾啾空间',t.clue)}</div></div>`).join('')||'<p>这个人很懒，什么都没写。</p>'}</div>`;
  return {title:(sp.title||u.n+'的空间')+' [啾啾空间]',url:'http://user.jiujiu.com/'+uid,html:`<div class="qz${sp.theme==='black'?' dark':''}" style="background-color:${th[0]};color:${th[2]}"><div class="bn" style="background:linear-gradient(120deg,${th[1]})"><div>${esc(sp.title||u.n+'的空间')}<small>${esc(u.sig||'')}</small></div></div>
  <div class="tabs"><button data-go="qz:${uid}:home" class="${tab!=='guest'?'on':''}">主页</button><button data-go="qz:${uid}:guest" class="${tab==='guest'?'on':''}">留言板</button><button data-go="qz:feed">← 好友动态</button></div>
  <div class="wrap"><div><div class="card" style="text-align:center">${avatar(uid,'av')}<div style="margin-top:6px"><b>${esc(u.n)}</b></div><div style="font-size:11px">${esc(sp.about||'')}</div></div></div><div>${main}</div></div></div>`}},
 feed(){const d=GAME.day;const items=[];
  Object.entries(DB.spaces).forEach(([uid,sp])=>(sp.talks||[]).forEach(t=>{if(t.day<=d&&uid!=='me'&&!(sp.lock&&sp.lock(d)))items.push({uid,t})}));
  (DB.qz.talkFeed||[]).forEach(t=>{if(t.day<=d)items.push({uid:'momo',t})});
  (GAME.myReposts||[]).forEach(r=>items.push({uid:'me',t:{day:r.day,ord:99,t:'转发了：<button class="a" data-go="t:'+r.tid+':1">'+esc(r.t)+'</button>'}}));
  items.sort((x,y)=>y.t.day-x.t.day||(y.t.ord||0)-(x.t.ord||0));
  return {title:'啾啾空间 · 好友动态',url:'http://user.jiujiu.com/feed',html:`<div class="qz" style="background-color:#e8f2fb;color:#234"><div class="bn" style="height:80px;background:linear-gradient(120deg,#7cc5f5,#bfe6fd,#ffe9a8)"><div>啾啾空间 · 好友动态</div></div>
  <div class="tabs" style="background:#d9ecfa;border-color:#9cc8ea"><button class="on">好友动态</button><button data-go="qz:me:home">我的空间</button></div>
  <div style="max-width:620px;margin:0 auto;padding:12px">${items.map(({uid,t})=>`<div class="card" style="margin-bottom:10px;border-color:#9cc8ea;display:flex;gap:10px">${avatar(uid,'av')}<div style="flex:1;min-width:0"><button class="a" data-go="qz:${uid}:home"><b>${esc(U(uid).n)}</b></button> <span style="color:#999;font-size:11px">${t.date||DB.newsDate(t.day)}</span><div style="margin-top:4px">${t.t}</div>${t.img?`<img src="${IMG(t.img)}" data-zoom="${IMG(t.img)}" style="max-width:220px;margin-top:4px;cursor:zoom-in" alt="">`:''}${t.cm?`<div style="font-size:11px;color:#678;margin-top:4px;background:#f3f8fc;padding:4px">${t.cm.map(c=>`<b>${esc(U(c[0]).n)}</b>：${c[1]}`).join('<br>')}</div>`:''}</div></div>`).join('')}</div></div>`}},
});

/* ---------- 同窗网 ---------- */
const TC={
 render(uid){const p=DB.tc[uid||'me'];const d=GAME.day;
  if(!p)return {title:'同窗网',url:'http://www.tongchuang.com/',html:'<p style="padding:20px">用户不存在或已注销。</p>'};
  const feed=(p.feed||[]).filter(f=>f.day<=d).slice().reverse();
  return {title:p.name+' - 同窗网',url:'http://www.tongchuang.com/profile?id='+(uid||'me'),html:`<div class="tc"><div class="hd"><b>同窗网</b><span>首页</span><span>个人主页</span><span>好友</span><span>相册</span><form data-q="s:" style="margin-left:auto"><input placeholder="找人 / 找学校" aria-label="搜索" style="font-size:12px"></form></div>
  <div class="wrap"><div><div class="box"><img class="ph" src="${IMG(p.photo)}" data-zoom="${IMG(p.photo)}" alt=""><h3 style="margin:8px 0 2px">${esc(p.name)}</h3><div style="color:#666">${esc(p.school)}</div><div style="color:#999;font-size:11px;margin-top:4px">${p.online?p.online(d):''}</div></div>
   <div class="box"><h4>好友 (${p.friends||128})</h4><div style="color:#888">${(p.friendList||[]).map(esc).join('、')}</div></div></div>
  <div><div class="box"><h4>状态</h4><div style="font-size:14px">${(p.status&&p.status[d])||(p.status&&p.status[0])||''}</div></div><div class="box"><h4>新鲜事</h4>${feed.map(f=>`<div class="feed"><div style="color:#999;font-size:11px">${f.date}</div>${f.t}${f.img?`<img src="${IMG(f.img)}" data-zoom="${IMG(f.img)}" alt="">`:''}${f.cmts?`<div style="color:#666;font-size:12px;margin-top:4px">${f.cmts.map(c=>`<div><b>${esc(c[0])}</b>：${c[1]}</div>`).join('')}</div>`:''}<div>${GAME.pinBtn('tc-'+uid+f.date+f.t.length,p.name+'：'+f.t.replace(/<[^>]+>/g,'').slice(0,50),'同窗网 · '+p.name,f.clue)}</div></div>`).join('')}</div></div>
  <div><div class="box"><h4>最近来访</h4><div class="vis">${((p.visitors&&p.visitors(d))||[]).map(v=>`<div><img src="${IMG(v[1])}" alt="">${esc(v[0])}</div>`).join('')}</div></div><div class="box ad" style="height:100px;display:grid;place-items:center;background:#eef6ff;color:#357">同窗网 · 找回你的老同学</div></div></div></div>`}}
};

/* ---------- desktop documents ---------- */
DB.docs={
 memo:{title:'备忘录.txt',html:'<pre style="font:13px SimSun,monospace;white-space:pre-wrap">回声吧账号：xiaotouming1024\n密码：老规矩，生日+宿舍号（别再忘了！！！）\n\n啾啾密码：……算了不写了，记得住\n\n期末：\n- 现代汉语 12.15\n- 古代文学 12.17\n- 还 momo 笔记（已还）\n</pre>'},
 jiantao:{title:'检讨.doc',html:'<h2>检讨书</h2><p>尊敬的辅导员老师：</p><p>本人于11月28日上午第一节《现代汉语》课无故缺勤，原因是前一天晚上熬夜，早上没能起床。经过深刻反省，我认识到……</p><p>（写到这里就写不下去了）</p><p style="color:#999">字数：146　要求：1500</p>'},
 lunwen:{title:'期末论文_最终版_真的最终版.doc',html:'<h2>网络舆论中的"围观"与群体极化</h2><p>摘要：在互联网时代，每一个普通人都可能在一夜之间成为舆论的中心。围观者往往认为自己只是"看看"，然而……</p><p>一、引言</p><p>（待补充）</p><p style="color:#999">最后修改：12月1日 02:14</p>'},
 bat:{title:'一键清理系统垃圾.bat',html:'<pre style="font:13px monospace;background:#000;color:#ccc;padding:12px">@echo off\necho 正在清理系统垃圾，请稍等......\ndel /f /s /q %systemdrive%\\*.tmp\necho 清理完成！\necho.\necho 有些东西删不掉。\npause</pre>'}
};

/* ---------- reconstruction lines in the clue notebook ---------- */
DB.recon=[
 {need:['c1'],zh:'校园墙上的聊天记录只截了最后几句。',en:'The wall screenshot only shows the last few lines.'},
 {need:['c2'],zh:'匿名投稿的人，就是江屿。',en:'The anonymous poster is Jiang Yu.'},
 {need:['c3'],zh:'是评论区里有人先把她的 ID @ 了出来。',en:'Someone in the comments tagged her ID first.'},
 {need:['c5'],zh:'她早就拒绝过他，只是一直不知道怎么说才不伤人。',en:'She had already said no; she just didn\'t know how to say it kindly.'},
 {need:['c4'],zh:'那些"旧照"，原本只是秋游时的普通照片。',en:'The "old photos" were ordinary autumn outing pictures.'},
 {need:['c6'],zh:'"爆料"是同一段话，被几十个账号复制粘贴。',en:'The "exposé" was one paragraph copy-pasted by dozens of accounts.'},
 {need:['c7'],zh:'游戏里一直是她在带他，不是反过来。',en:'In the game she carried him, not the other way round.'},
 {need:['c9'],zh:'完整的聊天记录里，她拒绝了不止一次，奶茶钱也还了。',en:'The full chat shows she said no more than once and paid him back.'},
 {need:['c14'],zh:'"上豪车"的照片里，是她爸爸来接她回家。',en:'The "luxury car" photo is her dad picking her up.'},
 {need:['c17'],zh:'那段录音，很可能根本不是她。',en:'The audio recording was probably never her.'},
];

/* ---------- 峡谷之巅 match stats (public) ---------- */
function STATS(){const rows=[['11-28','胜','momo今天也要加油','12/1/9','3/6/4'],['11-27','负','—','5/4/7','2/8/3'],['11-27','胜','momo今天也要加油','9/2/14','4/5/6'],['11-26','胜','屿你同行','4/3/10','10/2/5'],['11-25','胜','momo今天也要加油','15/3/8','2/7/9']];
 return {title:'峡谷之巅 · 战绩查询',url:'http://stats.xiagu.com/duo?a=屿你同行&b=momo今天也要加油',html:`<div style="background:#0d1a2e;color:#dfe8ff;min-height:100%;padding:16px"><h2 style="margin:0 0 4px;color:#ffd36b">峡谷之巅 · 双排战绩</h2><div style="color:#8aa">屿你同行 & momo今天也要加油 · 最近 5 局</div>
 <table class="tl" style="margin-top:10px;color:#dfe8ff"><tr><th style="background:#1a2a44;color:#ffd36b">日期</th><th style="background:#1a2a44;color:#ffd36b">结果</th><th style="background:#1a2a44;color:#ffd36b">MVP</th><th style="background:#1a2a44;color:#ffd36b">momo KDA</th><th style="background:#1a2a44;color:#ffd36b">屿你同行 KDA</th></tr>${rows.map(r=>`<tr>${r.map(c=>`<td style="border-color:#2a3a5a">${c}</td>`).join('')}</tr>`).join('')}</table>
 <p style="margin-top:12px">${GAME.pinBtn('stats','双排战绩：5局里3局MVP是momo','峡谷之巅战绩查询','c7')}</p></div>`}}

/* ---------- auto avatars so every account has a face ---------- */
const AVGEN=(()=>{const OL='#3a1d12';
 const girl=(h,hl,acc)=>`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path d="M14 100C6 58 14 12 52 10C90 8 98 58 88 100Z" fill="${h}" stroke="${OL}" stroke-width="3"/><path d="M30 48C30 30 42 26 54 26C70 26 78 36 77 52C76 72 64 86 52 88C40 86 31 70 30 48Z" fill="#fcd6ae" stroke="${OL}" stroke-width="3"/><path d="M22 56C16 20 50 2 78 20C88 28 90 44 86 58C80 44 72 34 64 30C58 42 44 46 32 44C28 48 25 52 22 56Z" fill="${h}" stroke="${OL}" stroke-width="3"/><path d="M44 20l7 5l4-6l5 6l6-4l-2 8l-19 0z" fill="${hl}" opacity=".85"/><ellipse cx="42" cy="59" rx="5.5" ry="7" fill="#111"/><ellipse cx="63" cy="59" rx="5.5" ry="7" fill="#111"/><circle cx="44" cy="56" r="2.2" fill="#fff"/><circle cx="65" cy="56" r="2.2" fill="#fff"/><path d="M46 78q6 4 12 0" stroke="#c0283a" stroke-width="3" fill="#e04050"/>${acc||''}</svg>`;
 const boy=(h,hl,acc)=>`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path d="M28 46C28 28 40 24 52 24C68 24 76 34 75 50C74 72 62 86 52 88C42 86 30 72 28 46Z" fill="#f6cfa0" stroke="${OL}" stroke-width="3"/><path d="M18 54L24 26L14 22L34 14L36 4L50 12L64 2L66 14L86 12L78 26L90 34L76 38L72 30C60 36 44 36 32 30L26 52Z" fill="${h}" stroke="${OL}" stroke-width="3"/><path d="M40 16l8 5l6-7l2 8l10-3l-6 7l-18-2z" fill="${hl}" opacity=".8"/><path d="M38 58q5-4 10 0q-5 3-10 0zM58 58q5-4 10 0q-5 3-10 0z" fill="#111"/><path d="M45 79h12" stroke="#7a3a20" stroke-width="3"/>${acc||''}</svg>`;
 const animal=k=>({
  chick:`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><ellipse cx="52" cy="58" rx="36" ry="34" fill="#ffd23f" stroke="${OL}" stroke-width="3"/><circle cx="40" cy="54" r="4" fill="#111"/><circle cx="64" cy="54" r="4" fill="#111"/><path d="M46 66l6 9l6-9z" fill="#ff7a1f" stroke="${OL}" stroke-width="2.5"/></svg>`,
  bunny:`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path d="M34 40C24 10 30 0 38 2C46 6 46 24 46 38M58 38C60 16 70 4 78 8C86 14 76 30 66 42" fill="#ff8ccf" stroke="${OL}" stroke-width="3"/><ellipse cx="52" cy="62" rx="32" ry="30" fill="#ff8ccf" stroke="${OL}" stroke-width="3"/><circle cx="43" cy="58" r="3.5" fill="#111"/><circle cx="61" cy="58" r="3.5" fill="#111"/><path d="M44 74q8 8 16 0" fill="#e0287a" stroke="${OL}" stroke-width="2.5"/></svg>`,
  fish:`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path d="M70 50l24-18v40z" fill="#5ab4f0" stroke="${OL}" stroke-width="3"/><ellipse cx="46" cy="52" rx="34" ry="30" fill="#7ccaf7" stroke="${OL}" stroke-width="3"/><circle cx="32" cy="48" r="8" fill="#fff" stroke="${OL}" stroke-width="2.5"/><circle cx="30" cy="49" r="4" fill="#111"/></svg>`,
  dog:`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path d="M18 30C8 50 14 70 26 62M82 30C92 50 86 70 74 62" fill="#c98a4a" stroke="${OL}" stroke-width="3"/><ellipse cx="50" cy="56" rx="30" ry="32" fill="#f0c070" stroke="${OL}" stroke-width="3"/><circle cx="40" cy="50" r="4" fill="#111"/><circle cx="60" cy="50" r="4" fill="#111"/><ellipse cx="50" cy="64" rx="6" ry="4" fill="#111"/><path d="M44 74q6 6 12 0" stroke="${OL}" stroke-width="2.5" fill="#e04050"/></svg>`}[k]);
 const text=(t,bg,fg)=>`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><text x="50" y="${t.length>2?60:66}" font-size="${t.length>2?26:40}" text-anchor="middle" fill="${fg}" font-family="SimSun,serif" font-weight="700">${t}</text></svg>`;
 const scene=(sky1,sky2,ground,moon)=>`<svg viewBox="0 0 100 100"><defs><linearGradient id="g${sky1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient></defs><rect width="100" height="100" fill="url(#g${sky1.slice(1)})"/>${moon?`<circle cx="72" cy="26" r="10" fill="${moon}"/>`:''}<path d="M0 74Q30 60 55 72T100 66V100H0Z" fill="${ground}"/><path d="M0 84Q40 76 100 86V100H0Z" fill="#0003"/></svg>`;
 const hair=['#3b2f4a','#7b3fd0','#1d4fd8','#d42a2a','#7a5230','#222','#f08a14','#ff6aa8','#2a9a6a','#555'];
 const glasses='<g fill="none" stroke="#111" stroke-width="3"><rect x="34" y="52" width="16" height="11" rx="2"/><rect x="56" y="52" width="16" height="11" rx="2"/><path d="M50 57h6"/></g>';
 const clip='<rect x="62" y="22" width="20" height="8" rx="3" transform="rotate(-30 72 26)" fill="#ffd23f" stroke="#3a1d12" stroke-width="2.5"/>';
 const texts=[['伤不起','#000','#fff'],['呵呵','#fff','#111'],['我很好','#222','#f8c'],['…','#eee','#555'],['烦','#d22','#fff'],['ゝ','#fff','#888'],['再见','#111','#9cf'],['安','#f4ecd8','#5a3a2a']];
 const scenes=[['#0b1a4a','#3a5aa8','#0a1430','#fff8c8'],['#ff9a6a','#ffd9a0','#3a4a2a'],['#7ab8f0','#e0f0ff','#4a8a3a'],['#2a2a3a','#6a6a8a','#1a1a24','#ddd'],['#9ad0ff','#fff','#c8e8ff']];
 return id=>{let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;const k=h%10;
  if(k<3)return girl(hair[h%hair.length],'#fff',h%3===0?glasses:h%3===1?clip:'');
  if(k<5)return boy(hair[(h>>3)%hair.length],'#fff',h%4===0?glasses:'');
  if(k<7)return animal(['chick','bunny','fish','dog'][h%4]);
  if(k<9){const t=texts[h%texts.length];return text(t[0],t[1],t[2])}
  const s=scenes[h%scenes.length];return scene(...s)};
})();
const LOGO=(t,bg)=>()=>`<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="8" fill="${bg}"/><text x="50" y="${t.length>1?62:68}" font-size="${t.length>1?30:48}" text-anchor="middle" fill="#fff" font-family="Microsoft YaHei,sans-serif" font-weight="700">${t}</text></svg>`;
DB.users.wall.svg=LOGO('墙','#2d64b3');DB.users.hsrb.svg=LOGO('爆','#d9213f');DB.users.cls.svg=LOGO('汉23','#4aa0e0');DB.users.bz.svg=LOGO('班','#3a7ad0');
DB.users.sec.svg=()=>ICON.jj;
Object.entries(DB.users).forEach(([id,u])=>{if(!u.av&&!u.svg)u.svg=()=>AVGEN(id)});
/* photo avatars for ordinary netizens, so photos don't single out the story's people */
[['n3','fz9'],['n15','fz10'],['n24','fz11'],['old4','fz11'],['n0','fz1'],['n4','fz2'],['n9','fz3'],['n13','fz7'],['n21','fz8'],['mao','fz8'],['kevin','fz2'],['n17','fz7'],['n25','fz1'],['chigua','fz3'],['n6','uncle'],['n28','lizhongke'],['n11','zhengyi'],['n19','linlin']].forEach(([id,a])=>{const u=DB.users[id];if(u){u.av='av_'+a;delete u.svg}});

/* every ordinary account gets its own photo avatar (cropped from the game's own pictures) */
(()=>{const ids=Object.keys(DB.users).filter(id=>/^n\d+$/.test(id)||['mao','kevin','chigua','goose','tao','ali','yu','tang','mom','dad','bz'].includes(id));
 let g=1;ids.forEach(id=>{const u=DB.users[id];if(!u.av&&g<=30){u.av='av_g'+g++;delete u.svg}})})();
