/* ===== a messy desktop and small programs with small clues ===== */
ICON.mail='<svg viewBox="0 0 40 40"><rect x="4" y="9" width="32" height="22" rx="2" fill="#fff" stroke="#2a5a9a"/><path d="M4 10l16 12l16-12" fill="none" stroke="#2a5a9a" stroke-width="2"/><circle cx="31" cy="10" r="5" fill="#e33"/></svg>';
ICON.game='<svg viewBox="0 0 40 40"><path d="M20 3l14 6v10c0 9-6 15-14 18C12 34 6 28 6 19V9z" fill="#1a2a5a" stroke="#ffd36b" stroke-width="2"/><path d="M14 14l12 12M26 14L14 26" stroke="#ffd36b" stroke-width="3"/></svg>';
ICON.music='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#2a9ad8" stroke="#145"/><circle cx="20" cy="20" r="5" fill="#fff"/><path d="M27 8v14a4 4 0 1 1-2-3V10z" fill="#fff"/></svg>';
ICON.img='<svg viewBox="0 0 40 40"><rect x="5" y="7" width="30" height="26" fill="#fff" stroke="#456"/><path d="M8 29l8-10l6 7l4-4l6 7z" fill="#5a9a3a"/><circle cx="27" cy="14" r="3" fill="#fc3"/></svg>';
ICON.rar='<svg viewBox="0 0 40 40"><rect x="8" y="5" width="24" height="30" fill="#b03a8a" stroke="#512"/><rect x="8" y="12" width="24" height="5" fill="#f3c"/><rect x="8" y="22" width="24" height="5" fill="#3cf"/><rect x="17" y="5" width="6" height="30" fill="#ddd" opacity=".7"/></svg>';
ICON.mp3='<svg viewBox="0 0 40 40"><path d="M9 4h16l7 7v25H9z" fill="#fff" stroke="#456"/><path d="M17 28a3 3 0 1 1-1-2V14l9-2v12a3 3 0 1 1-1-2V15l-7 1.5" fill="#2a9ad8"/></svg>';
ICON.txt='<svg viewBox="0 0 40 40"><path d="M9 4h16l7 7v25H9z" fill="#fff" stroke="#456"/><path d="M13 16h15M13 21h15M13 26h10" stroke="#89a"/></svg>';
ICON.exe='<svg viewBox="0 0 40 40"><rect x="5" y="8" width="30" height="24" rx="2" fill="#dde" stroke="#456"/><rect x="5" y="8" width="30" height="5" fill="#2b5fb8"/><text x="20" y="27" font-size="9" text-anchor="middle" font-family="Tahoma" fill="#333">EXE</text></svg>';

const DESK=[
 ['pc','pc','我的电脑'],['ie','ie','网上冲浪'],['jj','jj','啾啾2010'],['dd','dd','弹弹视频'],['mail','mail','鸿雁邮箱'],['game','game','峡谷之巅'],['music','music','听听音乐'],
 ['bin','bin','回收站'],['notes','note','线索本'],['shots','folder','我的截图'],['photos','folder','我的照片'],['doc:memo','txt','备忘录.txt'],['doc:jiantao','doc','检讨.doc'],
 ['doc:lunwen','doc','期末论文_最终版_真的最终版.doc'],['doc:lunwen2','doc','期末论文_最终版(2).doc'],['doc:bat','bat','一键清理系统垃圾.bat'],['junk:rar','rar','现代汉语复习资料.rar'],
 ['junk:folder','folder','新建文件夹 (3)'],['junk:txt','txt','新建文本文档.txt'],['doc:notes','doc','林沫的笔记_拍照版.doc'],['junk:mp3','mp3','雪落下的声音(DJ版).mp3'],
 ['junk:img','img','QQ截图20101201234107.jpg'],['junk:exe','exe','四六级听力软件_破解版.exe'],['junk:folder2','folder','下载']];
GAME.icons=function(){const n=this.pins.size;
 $('#icons').innerHTML=DESK.map(([id,ic,name])=>`<button class="ic" data-open="${id}">${ICON[ic]}<span>${esc(name)}</span>${id==='notes'&&n?`<span class="badge">${n}</span>`:''}${id==='mail'&&GAME.day>=1?'<span class="badge">3</span>':''}</button>`).join('');
 $('#icons').querySelectorAll('[data-open]').forEach(b=>b.ondblclick=b.onclick=()=>APPS.open(b.dataset.open));
};

Object.assign(DB.docs,{
 lunwen2:{title:'期末论文_最终版(2).doc',html:'<h2>网络舆论中的"围观"与群体极化</h2><p>（这一版和上一版一模一样，只是多了一个空格）</p>'},
 notes:{title:'林沫的笔记_拍照版.doc',html:'<h2>现代汉语 · 第六章 词汇</h2><p>（这是 momo 借你笔记之后，把她自己整理的版本拍照发了回来）</p><p>一、词义的构成<br>　　理性义 / 色彩义（感情色彩、语体色彩）……</p><p>二、同义词辨析<br>　　例："围观"与"关注"——前者带贬义色彩，后者中性。</p><p style="color:#c06;font-family:cursive">P.S. 谢谢你借我笔记！！我把重点都标出来啦，一起加油 ✿ —— 沫</p>'},
});
const JUNK={
 rar:['WinRAR','压缩文件已损坏或格式未知。<br><span style="color:#888">（你下载它的时候就知道会这样）</span>'],
 folder:['新建文件夹 (3)','这个文件夹是空的。'],
 folder2:['下载','<div style="font-family:SimSun">四六级真题2005-2010.pdf<br>峡谷之巅_安装包.exe<br>论文降重神器.exe<br>壁纸_蓝天草原.jpg<br>截图(2).png</div>'],
 txt:['新建文本文档.txt','<pre style="font-family:SimSun">阿萨德发顺丰\n\n\n\n</pre>'],
 mp3:['听听音乐','正在播放：雪落下的声音（DJ版）<br><span style="color:#888">动次打次 动次打次……你赶紧关掉了</span>'],
 img:['图片查看器',`<img src="${IMG('orange_cat_night')}" style="max-width:100%" alt=""><p style="color:#888">QQ截图20101201234107.jpg —— 你也不记得什么时候截的了。<br>是7号楼下的那只橘猫。</p>`],
 exe:['四六级听力软件_破解版.exe','<b style="color:#c00">错误</b>：应用程序初始化失败 (0xc0000135)。<br>请单击"确定"终止应用程序。'],
};

/* ---------- 鸿雁邮箱 ---------- */
DB.mail=[
 {day:1,from:'湖畔大学教务处',sub:'【通知】2023级期末考试安排',date:'12月1日',body:'各位同学：期末考试将于12月14日起进行，具体安排见附件。请诚信应考。'},
 {day:1,from:'银杏社',sub:'【银杏社】11月6日秋游照片原图打包下载',date:'11月8日',body:'大家好～秋游照片原图已上传网盘，链接如下：pan.huipan.com/s/ginkgo1106（提取码 yx06）<br>共 86 张，请勿外传哦！<br><br><span style="color:#888">网盘下载记录（最近）：<br>· 11月30日 23:58　江屿　下载 86 个文件<br>· 11月12日 10:21　小周　下载 12 个文件<br>· 11月9日 22:47　momo　下载 86 个文件</span>',clue:'c4c',pinText:'银杏社网盘：11月30日深夜江屿下载了全部86张秋游原图'},
 {day:1,from:'系统通知',sub:'恭喜您！您的邮箱被抽中获得 iPhone 一部！！！',date:'11月29日',body:'请点击以下链接填写收货信息……<br><span style="color:#888">（你没有点。）</span>'},
 {day:1,from:'班长-周周',sub:'现代汉语期中成绩',date:'11月20日',body:'附件是期中成绩，有问题找我。全班平均 78 分。'},
];
APPS.mail=function(i){const ms=DB.mail.filter(m=>m.day<=GAME.day);const m=ms[i||0];
 GAME.win('mail','鸿雁邮箱 - 收件箱',ICON.mail,680,440,`<div style="display:grid;grid-template-columns:230px minmax(0,1fr);height:100%"><div style="border-right:1px solid #ccd;overflow:auto;background:#f4f7fb">
 <div style="padding:6px 8px;background:#2a5a9a;color:#fff">收件箱 (${ms.length})</div>${ms.map((x,j)=>`<div data-m="${j}" style="padding:6px 8px;border-bottom:1px solid #dde;cursor:pointer;${j===(i||0)?'background:#d8e6fa':''}"><b>${esc(x.from)}</b><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.sub)}</div><div style="color:#999;font-size:11px">${x.date}</div></div>`).join('')}</div>
 <div style="padding:12px 16px;overflow:auto;user-select:text"><h3 style="margin:0 0 4px">${esc(m.sub)}</h3><div style="color:#888;margin-bottom:10px">发件人：${esc(m.from)} · ${m.date}</div><div>${m.body}</div><div style="margin-top:10px">${GAME.pinBtn('mail-'+m.sub.length+m.date,m.pinText||m.sub,'鸿雁邮箱',m.clue)}</div></div></div>`);
 GAME.body('mail').querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>APPS.mail(+x.dataset.m));
};

/* ---------- 峡谷之巅 game client ---------- */
APPS.game=function(){const d=GAME.day;
 GAME.win('game','峡谷之巅 - 好友',ICON.game,420,500,`<div style="background:linear-gradient(#0d1a2e,#1a2a4a);color:#dfe8ff;min-height:100%;padding:12px">
 <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px">${avatar('me','av')}<div><b>小透明打野</b><div style="color:#8aa;font-size:11px">段位：白银 III · 本赛季 23 胜 41 负</div></div></div>
 <div style="color:#ffd36b;margin:8px 0 4px">好友 (3/27)</div>
 ${[['屿你同行','jy',d<4?'游戏中 · 排位赛':'在线','#3c3'],['momo今天也要加油','momo',d===1?'离线 · 最后登录 12-01 20:14':'离线 · 最后登录 12-01 20:14','#888'],['壮壮今天上星耀了吗','dz','游戏中 · 匹配','#3c3']].map(f=>`<div style="display:flex;gap:8px;align-items:center;padding:5px;border-bottom:1px solid #2a3a5a">${avatar(f[1],'av s')}<div style="flex:1"><div>${f[0]}</div><div style="font-size:11px;color:${f[3]}">${f[2]}</div></div></div>`).join('')}
 <div style="color:#ffd36b;margin:12px 0 4px">最近一起玩过</div><div style="font-size:12px">11-20 三排：你、屿你同行、momo今天也要加油 · <span style="color:#3c3">胜利</span> · MVP：momo今天也要加油</div>
 <div style="color:#ffd36b;margin:12px 0 4px">私聊记录 · 屿你同行</div>
 <div style="background:#0a1424;padding:8px;font-size:12px;line-height:1.7;user-select:text">[11-21 22:13] 屿你同行：兄弟，帮我个忙<br>[11-21 22:13] 屿你同行：你们一个班的，帮我问问momo喜欢什么<br>[11-21 22:20] 小透明打野：你自己问啊<br>[11-21 22:21] 屿你同行：她最近老说"只是朋友"，我问不出口<br>[11-21 22:21] 屿你同行：算了，没事</div>
 <div style="margin-top:6px">${GAME.pinBtn('game-dm','江屿11月21日私聊：她最近老说"只是朋友"','峡谷之巅 · 私聊记录','c5b')}</div></div>`);
};

/* ---------- 听听音乐 ---------- */
APPS.music=function(){
 GAME.win('music','听听音乐',ICON.music,340,420,`<div style="background:linear-gradient(#2a3a4a,#1a2430);color:#cfe;min-height:100%;padding:10px;font-size:12px">
 <div style="background:#0a1218;padding:8px;border:1px solid #3a5a6a;font-family:monospace;color:#6ef">♪ 已停止　00:00 / 03:42</div>
 <div style="margin:8px 0 4px;color:#9cd">我的列表</div>${['雪落下的声音（DJ版）','期末周白噪音 2小时','早八起床铃'].map((s,i)=>`<div style="padding:2px 4px">${i+1}. ${s}</div>`).join('')}
 <div style="margin:10px 0 4px;color:#9cd">好友分享给我的歌单</div>
 <div style="padding:6px;background:#1a2a3a;border:1px solid #3a5a6a">「最近好烦」 · 来自 momo今天也要加油 · 11月20日<br><span style="color:#8ab">1. 如何说再见<br>2. 不想被讨厌<br>3. 晚安，7号楼<br>4. 说清楚</span><div style="margin-top:4px">${GAME.pinBtn('music-mm','momo 11月20日分享的歌单「最近好烦」：如何说再见、说清楚','听听音乐 · 好友歌单')}</div></div></div>`);
};

/* ---------- 我的照片 ---------- */
APPS.photos=function(){const ps=[['orange_cat_night','IMG_1201_楼下的猫.jpg'],['av_g18','IMG_1130_下雪了.jpg']];
 GAME.win('photos','我的照片',ICON.folder,460,340,`<div class="files">${ps.map(p=>`<div class="file" data-zoom="${IMG(p[0])}"><div class="thm" style="background-image:url(${IMG(p[0])})"></div>${p[1]}</div>`).join('')}</div>`)};

const _open=APPS.open.bind(APPS);
APPS.open=function(k){
 if(k.startsWith('junk:')){const j=JUNK[k.slice(5)];return GAME.win('junk-'+k,j[0],ICON.txt,380,240,`<div style="padding:14px;line-height:1.7">${j[1]}</div>`)}
 if(k==='mail')return this.mail();if(k==='game')return this.game();if(k==='music')return this.music();if(k==='photos')return this.photos();
 return _open(k);
};
DB.recon.splice(2,0,{need:['c4c'],zh:'秋游原图，是江屿在发帖前一晚下载的。',en:'Jiang Yu downloaded the original outing photos the night before posting.'},{need:['c5b'],zh:'江屿早就知道，她一直在说"只是朋友"。',en:'Jiang Yu already knew she kept saying "just friends".'});

/* ===== annoying pop-up ads of the era ===== */
const ADS=[
 {t:'传奇一刀999',w:300,h:230,html:`<div style="background:linear-gradient(#3a0a0a,#000);color:#ffd36b;height:100%;text-align:center;padding:14px;font-weight:700"><div style="font-size:26px;color:#f33;text-shadow:0 0 6px #f00">是兄弟就来砍我！</div><div style="margin:8px 0">屠龙宝刀 · 点击就送</div><div style="font-size:30px;color:#fff">一刀 999 级</div><button class="adb" style="margin-top:10px;background:#c00;color:#fff;border:2px solid #ffd36b;padding:6px 20px;font-size:16px">开始游戏</button></div>`},
 {t:'恭喜您！',w:320,h:200,html:`<div style="background:#fffbe6;height:100%;text-align:center;padding:16px"><div style="font-size:20px;color:#e00;font-weight:700">🎉 恭喜您成为本站第 888888 位访客！</div><p>您已获得 <b style="color:#e00">iPhone 一部</b>，请在 <span class="cd">10</span> 秒内领取！</p><button class="adb" style="background:#e00;color:#fff;border:0;padding:6px 18px">立即领取</button></div>`},
 {t:'金盾杀毒 · 安全提醒',w:330,h:210,html:`<div style="background:#fff;height:100%;padding:12px"><div style="display:flex;gap:10px;align-items:center"><div style="width:44px;height:44px;border-radius:50%;background:#e33;color:#fff;display:grid;place-items:center;font-size:26px;font-weight:700">!</div><div><b style="color:#e33;font-size:15px">警告：您的电脑存在 37 个高危漏洞！</b><div style="color:#666">木马可能正在窃取您的账号密码</div></div></div><div style="margin:10px 0;color:#888;font-size:11px">已经 47 天没有体检了 · 开机用时 1分23秒，击败了全国 12% 的电脑</div><div style="text-align:right"><button class="adb" style="background:#2a9a2a;color:#fff;border:0;padding:5px 16px">立即修复</button> <button class="adx">忽略</button></div></div>`},
 {t:'附近的同学',w:280,h:230,html:`<div style="background:linear-gradient(#ffe3f0,#fff);height:100%;padding:12px;text-align:center"><b style="color:#d0408a">附近有 3 位同学想认识你 ♡</b><div style="display:flex;gap:8px;justify-content:center;margin:10px 0">${['av_g3','av_g5','av_g7'].map(a=>`<img src="${IMG(a)}" style="width:52px;height:52px;border-radius:4px;filter:blur(3px)" alt="">`).join('')}</div><div style="color:#888;font-size:11px">距离你 0.3km · 湖畔大学</div><button class="adb" style="margin-top:8px;background:#ff5fa2;color:#fff;border:0;padding:5px 18px">打个招呼</button></div>`},
 {t:'兼职信息',w:300,h:200,html:`<div style="background:#fff;height:100%;padding:12px"><b style="color:#e60">【招聘】在家兼职 日赚 300-500</b><p style="margin:6px 0">动动手指就能赚钱！适合学生党、宝妈！<br>无需押金，当天结算！！！</p><div style="color:#888;font-size:11px">联系啾啾：88888888（备注：兼职）</div><button class="adb" style="margin-top:6px;background:#e60;color:#fff;border:0;padding:4px 14px">马上报名</button></div>`},
 {t:'四六级包过班',w:300,h:190,html:`<div style="background:#eaf3ff;height:100%;padding:12px;text-align:center"><div style="font-size:18px;font-weight:700;color:#1a4ac8">考前 7 天 · 四六级押题</div><p style="margin:6px 0">内部渠道 · 原题命中 90%<br><span style="color:#e00;font-weight:700">不过全额退款！</span></p><button class="adb" style="background:#1a4ac8;color:#fff;border:0;padding:4px 16px">咨询老师</button></div>`},
 {t:'减肥神器',w:290,h:200,html:`<div style="background:#f6fff0;height:100%;padding:12px;text-align:center"><div style="font-size:17px;font-weight:700;color:#2a8a2a">不节食不运动，一个月瘦 20 斤！</div><p style="margin:6px 0;color:#666">明星都在用的秘方，限时 5 折</p><button class="adb" style="background:#2a8a2a;color:#fff;border:0;padding:4px 16px">立即抢购</button></div>`},
 {t:'网页游戏',w:300,h:210,html:`<div style="background:linear-gradient(#1a2a5a,#0a1020);color:#fff;height:100%;padding:12px;text-align:center"><div style="font-size:18px;font-weight:700;color:#7fd0ff">贪玩一刀 · 渣渣都在玩</div><p style="margin:6px 0">登录就送 VIP8 + 10000 元宝</p><button class="adb" style="background:#ffb21f;color:#000;border:0;padding:4px 16px;font-weight:700">马上玩</button></div>`},
];
GAME.ad=function(i){const a=ADS[i??Math.floor(Math.random()*ADS.length)];const id='ad'+Date.now();
 const b=GAME.win(id,a.t,ICON.ie,a.w,a.h,a.html);const w=b.closest('.win');
 w.style.left=Math.max(4,innerWidth*.15+Math.random()*innerWidth*.5)+'px';w.style.top=Math.max(4,innerHeight*.1+Math.random()*innerHeight*.4)+'px';
 const cd=b.querySelector('.cd');if(cd){let n=10;const iv=setInterval(()=>{if(!cd.isConnected)return clearInterval(iv);cd.textContent=--n;if(n<=0){clearInterval(iv);cd.parentNode.innerHTML='来不及了！奖品已被领走 T_T'}},1000)}
 b.querySelectorAll('.adb').forEach(x=>x.onclick=()=>{GAME.balloon('网上冲浪','正在打开新窗口…<br><span style="color:#888">页面无法显示。</span>',2200);GAME.ad()});
 b.querySelectorAll('.adx').forEach(x=>x.onclick=()=>{w.remove();GAME.tasks()});
};
const _dayStart=APPS.dayStart.bind(APPS);
APPS.dayStart=function(d){_dayStart(d);
 GAME.timers.push(setTimeout(()=>GAME.ad(2),9000));
 const loop=()=>{GAME.timers.push(setTimeout(()=>{if(document.querySelectorAll('.win').length<12)GAME.ad();loop()},70000+Math.random()*50000))};loop();
};

/* ===== more groups and contacts ===== */
Object.assign(DB.users,{
 spam1:{n:'兼职小姐姐♡',av:'av_g3',sig:'日赚500，加我了解'},spam2:{n:'系统安全中心',c:'#e33',sig:''},
 fam1:{n:'大姨',av:'av_g16',sig:'家和万事兴'},fam2:{n:'表哥',av:'av_g12',sig:'搬砖中'},
 hs1:{n:'王大锤',av:'av_g6',sig:'高三3班永远的神'},hs2:{n:'小美',av:'av_g4',sig:'在北京打工'},
});
DB.users.spam2.svg=LOGO('!','#e33');
Object.assign(DB.chats,{
 fam:{group:'我的群',who:'fam1',title:'相亲相爱一家人',isGroup:true,notice:'过年回家的提前说一声',members:[['fam1','话唠','online'],['mom','','away'],['dad','','off'],['fam2','冒泡','online'],['me','潜水','online']]},
 hs:{group:'我的群',who:'hs1',title:'XX一中2020届高三(3)班',isGroup:true,notice:'同学聚会改到寒假，具体时间待定',members:[['hs1','话唠','online'],['hs2','活跃','online'],['old1','','off'],['old2','','off'],['old3','潜水','off'],['me','潜水','online']]},
 xg:{group:'我的群',who:'dz',title:'峡谷之巅·湖畔开黑群',isGroup:true,notice:'开黑喊人，禁止发广告',members:[['dz','群主','online'],['jy','管理员','online'],['n18','活跃','online'],['n25','冒泡','away'],['me','潜水','online'],['momo','潜水','off']]},
 zl:{group:'我的群',who:'n26',title:'湖畔期末资料互助群(500人)',isGroup:true,notice:'资料在群文件，禁止发广告！！违者踢',members:[['n26','群主','online'],['n10','活跃','online'],['spam1','','online'],['n1','冒泡','online'],['me','潜水','online']]},
 spam1:{group:'陌生人',who:'spam1',status:d=>'online'},
 spam2:{group:'陌生人',who:'spam2',status:d=>'online'},
 fam2c:{group:'家人',who:'fam2',status:d=>'busy'},
 hs1c:{group:'那些年ゝ',who:'hs1',status:d=>'q'},hs2c:{group:'那些年ゝ',who:'hs2',status:d=>'away'},
 blk:{group:'黑名单',who:'n27',status:d=>'offline'},
});
const _d1start=GAME.days[1].start;
GAME.days[1].start=function(){_d1start();const T=(ms,f)=>GAME.timers.push(setTimeout(f,ms));
 T(25000,()=>APPS.push('fam',[['g','fam1','[转]【紧急扩散】这几种食物千万不能一起吃！！！转给家人看看'],['g','fam1','[红包] 恭喜发财，大吉大利'],['g','fam2','谢谢大姨'],['g','mom','谢谢大姐'],['g','fam1','@小透明 期末考得怎么样啊，有没有谈朋友'],
  ['choose',[['还没考呢大姨',null,[['g','me','还没考呢大姨'],['g','fam1','要抓紧啊，大学不谈恋爱等什么时候']]],['[抢红包]',null,[['sys','红包已被领完。']]],['（假装没看见）',null,[['sys','你假装没看见。']]]]]],true));
 T(50000,()=>APPS.push('spam2',[['them','【安全提醒】您的啾啾账号在异地登录，存在被盗风险！'],['them','请立即点击 http://jiujiu-anquan.cc 验证身份，否则账号将被冻结。']]));
 T(75000,()=>APPS.push('xg',[['g','dz','今晚谁开黑'],['g','n18','我我我'],['g','jy','我今天不打了'],['g','dz','咋了兄弟'],['g','jy','没事，心情不好'],['g','dz','是不是因为那个……'],['g','jy','别说了'],['g','dz','行，兄弟我懂，有事说话']],true));
 T(100000,()=>APPS.push('zl',[['g','n26','现代汉语期末题库已上传群文件'],['g','n10','谢谢群主！！'],['g','spam1','有需要论文代写、四六级代考的私聊我哦 ♡ 价格美丽'],['g','n26','@兼职小姐姐♡ 已踢'],['sys','"兼职小姐姐♡" 被管理员移出了群聊'],['g','n1','笑死，每天都有']],true));
 T(130000,()=>APPS.push('spam1',[['them','同学你好呀～'],['them','我们这里有一份在家就能做的兼职，日赚300-500哦'],['them','动动手指点点赞就可以，有兴趣吗？'],
  ['choose',[['点点赞也能赚钱？','d1_spam',[['me','点点赞也能赚钱？'],['them','对呀！帮商家刷刷好评、给帖子顶一顶，一个赞五毛'],['them','现在网上那些热帖，很多都是我们刷上去的哦～'],['sys','对方发来了一个链接，你没有点开。']]],['不需要，谢谢',null,[['me','不需要，谢谢'],['them','好的呢，打扰了～']]],['（拉黑）',null,[['sys','你把对方加入了黑名单。']]]]]]));
 T(160000,()=>APPS.push('hs',[['g','hs1','兄弟们寒假聚会定了没'],['g','hs2','我在北京回不去'],['g','hs1','那就过年那天'],['g','hs1','话说你们大学有没有遇到什么奇葩事'],['g','hs2','我们学校最近有个女生被挂上校园墙了，好惨'],['g','hs1','哈哈现在哪个学校没有'],['g','hs1','@小透明 你们学校呢']],true));
};
