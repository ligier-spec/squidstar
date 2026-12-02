/* ===== QQ秀 for everyone · 网址导航 · 娱乐八卦 · 同窗网首页 ===== */

/* ---------- QQ秀: every contact gets their own pixel figure ---------- */
const DOLL_SHORT=DOLL.map((r,i)=>i===9?'.....kssssk.....':i===10?'....kkPPPPkk....':i===11?'...kkppppppkk...':r);
const PANTS=r=>r.map((x,i)=>i===15||i===16?'...kPPPPPPPPk...':i===17?'...kPPPkkPPPk...':i===18?'...kPPk..kPPk...':x);
const DOLL_BOY=PANTS(DOLL_SHORT).map((r,i)=>i<4?r.replace(/c/g,'h'):r);
const DOLL_GIRL_SHORT=DOLL_SHORT;
const BOYS=new Set(['jy','dz','zy','lzk','kevin','kv','uncle','dad','n9','n18','n25','n12','n3','n6','n11','old1','fam2','hs1','spam1','bp','audio','n21','n16','n10']);
const HAIR=['#2b2230','#3a2a1c','#5a3a22','#1a1a1a','#7a4a2a','#a86a3a','#4a2a3a','#2a2a3a'];
const SHIRT=[['#ffd6e6','#e88aab'],['#cfe8ff','#5a8ac8'],['#fff2b8','#d8a83a'],['#d8f0d0','#5a9a5a'],['#e8dcff','#8a6ad8'],['#ffe0cc','#e07a4a'],['#f0f0f0','#555'],['#333','#111'],['#ffcccc','#c33'],['#ccf0f0','#3a9a9a']];
const hashN=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function QQX(id){const h=hashN(id);const boy=BOYS.has(id);
 const sh=SHIRT[h%SHIRT.length];const pal={k:'#1e2430',h:HAIR[(h>>3)%HAIR.length],s:['#ffd9c4','#f3cfa8','#ffe2d0','#eac0a0'][(h>>5)%4],e:'#1e2430',p:sh[0],P:sh[1],w:'#fff',b:['#222','#5a3a2a','#c33','#fff'][(h>>7)%4],c:boy?'':['#ff7fb0','#ffd24f','#7fc4ff','#c88aff'][(h>>9)%4]};
 const rows=boy?DOLL_BOY:((h>>11)%3===0?DOLL_GIRL_SHORT:DOLL);return px(rows,pal)}
Object.entries(DB.chats).forEach(([id,c])=>{if(!c.isGroup&&!c.doll&&c.who!=='sec')c.doll=()=>QQX(c.who||id)});
const _qs=QZ.simple.bind(QZ);QZ.simple=function(uid,tab){const o=_qs(uid,tab);if(uid==='me'||!o.html)return o;
 o.html=o.html.replace('<div class="card" style="text-align:center">','<div class="card" style="text-align:center"><div class="doll" style="height:150px">'+QQX(uid)+'</div><div style="font-size:11px;opacity:.7;margin:4px 0">TA的啾啾秀</div>');return o};

/* ---------- fictional entertainment world (no real people) ---------- */
const ENT=[
 {id:'poster',day:1,img:'ent_poster',t:'《星河长明》今晚开播！顾星澜白小棠二搭，预告片播放破亿',src:'寻寻娱乐',body:'由顾星澜、白小棠主演的古装剧《星河长明》今晚八点开播。两人此前合作的《春日来信》曾创下收视纪录，网友纷纷表示"终于等到了"。',cm:[['n13','啊啊啊啊终于开播了'],['n20','白小棠的造型好美'],['n9','又是古装剧，没意思']]},
 {id:'award',day:2,img:'ent_award',t:'白小棠年度盛典红毯造型引热议，网友：这是什么审美',src:'寻寻娱乐',body:'昨晚的年度盛典上，白小棠一袭亮片长裙亮相，造型褒贬不一。有网友称"仙女下凡"，也有网友吐槽"像一棵圣诞树"。',cm:[['n21','圣诞树哈哈哈哈'],['n13','我觉得挺好看的'],['zy','女明星就是要被骂的']]},
 {id:'airport',day:3,img:'ent_airport',t:'顾星澜现身机场全程低头，疑似心情不佳',src:'娱乐速递',body:'今日顾星澜被拍到现身某机场，全程戴口罩低头快走，没有与粉丝互动。有网友猜测其近期状态不佳。',cm:[['n13','哥哥好瘦了'],['n9','明星耍大牌罢了'],['n20','让他好好休息吧']]},
 {id:'couple',day:4,img:'ent_couple',t:'独家！顾星澜白小棠深夜同回公寓，恋情实锤？',src:'八卦周刊',body:'本刊记者连续蹲守七天，拍到顾星澜与白小棠深夜一前一后进入同一小区。双方工作室暂未回应。',cm:[['n13','我不信！！！'],['n21','早就看出来了'],['mao','男的配不上'],['zy','狗仔辛苦了']]},
 {id:'breakup',day:5,img:'ent_breakup',t:'顾星澜工作室发声明：已和平分手，叽喳一度崩溃',src:'寻寻娱乐',body:'今日凌晨，顾星澜工作室发布声明，宣布与白小棠和平分手。消息一出，叽喳服务器一度崩溃，相关话题阅读量破十亿。',cm:[['n13','我哭了'],['zy','男的肯定出轨了'],['n9','又有瓜吃了'],['n21','之前那个985的事后来怎么样了？'],['n20','什么985？']]},
];
const ENT_SMALL={1:['某选秀节目总决赛今晚直播','演员陈某某晒娃'],2:['某歌手新专辑预售破百万','综艺《去露营吧》第二季官宣'],3:['某男团成员被曝恋爱','知名主持人回应离婚传闻'],4:['某女星被曝耍大牌','某剧组被曝拖欠工资'],5:['《星河长明》收视率断崖式下跌','网友整理2026年度十大分手']};
DB.jz.posts.push(
 {id:'ent_j1',day:1,u:'n13',hm:'20:01',t:'《星河长明》开播！！哥哥好帅 #某顶流新剧开播#',img:'ent_poster',tags:['#某顶流新剧开播#'],rp:3000,cm:9000,lk:52000},
 {id:'ent_j4',day:4,u:'hsrb',hm:'21:30',t:'【独家】顾星澜白小棠深夜同回公寓！恋情实锤？ #某顶流恋情曝光#',img:'ent_couple',tags:['#某顶流恋情曝光#'],rp:88000,cm:120000,lk:900000,comments:[['n13','我不信！！',90000],['zy','早就看出来了',40000]]},
 {id:'ent_j5',day:5,u:'hsrb',hm:'00:30',t:'顾星澜工作室声明：已和平分手 #某顶流分手#',img:'ent_breakup',tags:['#某顶流分手#'],rp:500000,cm:1200000,lk:3000000,comments:[['n13','哭了',200000],['n21','985那个事后来呢？',3,null,1]]},
);

/* ---------- 寻寻首页 → 2010 网址导航 ---------- */
const NAV=[['回声吧','bbs'],['叽喳','jz:hot'],['同窗网','tc:home'],['啾啾空间','qz:feed'],['弹弹视频','@dd'],['回音网盘','@pan'],['鸿雁邮箱','@mail'],['淘淘网','x:taotao'],['吃了吗外卖','x:waimai'],['湖畔大学','tc:school'],['峡谷之巅','stats'],['寻寻地图','x:map']];
const NEWS_IMG={1:'g_ginkgo',2:'g_snow',3:'g_rain',4:'g_parcels',5:'g_subway'};
const _home=SITES.home.bind(SITES);
SITES.home=function(){const o=_home();const d=GAME.day;const ent=ENT.filter(e=>e.day<=d).slice().reverse();
 const nav=`<div style="max-width:640px;margin:14px auto 0;border:1px solid #c6d8ee;background:#f5f9ff;text-align:left"><div style="background:#e3eefc;padding:3px 8px;color:#2a5a9a;font-weight:700">☆ 网址导航</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px 0;padding:6px 8px">${NAV.map(([n,g])=>`<button class="a" data-go="${g}" style="text-align:left">${n}</button>`).join('')}</div></div>`;
 const box=`<div style="max-width:640px;margin:12px auto 0;display:grid;grid-template-columns:1.3fr 1fr;gap:10px;text-align:left">
  <div style="border:1px solid #f0c8c8;background:#fffafa"><div style="background:#ffe6e6;padding:3px 8px;color:#c03;font-weight:700">★ 娱乐八卦</div>
   ${ent[0]?`<button class="a" data-go="ent:${ent[0].id}" style="display:flex;gap:8px;padding:6px;text-decoration:none;color:#222;text-align:left"><img src="${IMG(ent[0].img)}" style="width:110px;height:80px;object-fit:cover" alt=""><span><b style="color:#c03">${esc(ent[0].t)}</b><br><span style="color:#888;font-size:11px">${ent[0].src}</span></span></button>`:''}
   <ul style="margin:0;padding:2px 8px 8px 22px;font-size:12px">${ent.slice(1).map(e=>`<li><button class="a" data-go="ent:${e.id}">${esc(e.t)}</button></li>`).join('')}${(ENT_SMALL[d]||[]).map(t=>`<li style="color:#666">${t}</li>`).join('')}</ul></div>
  <div style="border:1px solid #c6d8ee"><div style="background:#e3eefc;padding:3px 8px;color:#2a5a9a;font-weight:700">湖畔本地</div><img src="${IMG(NEWS_IMG[d]||'g_snow')}" style="width:100%;height:110px;object-fit:cover" alt=""><div style="padding:4px 8px;font-size:12px">${['','银杏大道最美时节，游人如织','湖畔迎来初雪，最低气温-3℃','雨夹雪来袭，出行注意安全','双十二临近，校园快递站爆仓','期末周进入尾声，学生陆续离校'][d]||''}</div></div></div>`;
 o.html=o.html.replace('<p style="color:#aaa;font-size:11px;margin-top:30px">',nav+box+'<p style="color:#aaa;font-size:11px;margin-top:30px">');return o};

/* ---------- routes: ent / x: / 同窗网首页 / 找同学 ---------- */
const _sr=SITES.render;SITES.render=function(r){
 if(r.startsWith('@')){const k=r.slice(1);setTimeout(()=>APPS.open(k),30);return this.home()}
 if(r.startsWith('ent:')){const e=ENT.find(x=>x.id===r.slice(4));if(!e)return _sr.call(this,'home');
  return {title:e.t+'_寻寻娱乐',url:'http://ent.xunxun.com/'+e.id+'.html',html:`<div style="max-width:620px;margin:0 auto;padding:14px"><div style="color:#c03;font-weight:700">寻寻娱乐 › 明星八卦</div><h2 style="margin:6px 0">${esc(e.t)}</h2><div style="color:#888;font-size:11px">来源：${e.src} · ${DB.newsDate(e.day)}</div>
   <img src="${IMG(e.img)}" data-zoom="${IMG(e.img)}" style="max-width:100%;margin:10px 0;cursor:zoom-in" alt=""><p style="line-height:1.9">${e.body}</p>
   <div style="border-top:1px solid #eee;margin-top:10px;padding-top:6px"><b>网友评论</b>${e.cm.map(c=>`<div style="padding:4px 0;border-bottom:1px dashed #eee">${avatar(c[0],'av xs')} <b>${esc(U(c[0]).n)}</b>：${c[1]}</div>`).join('')}</div>
   <div style="margin-top:10px;color:#888;font-size:12px">相关阅读：${ENT.filter(x=>x.id!==e.id&&x.day<=GAME.day).map(x=>`<button class="a" data-go="ent:${x.id}">${esc(x.t.slice(0,16))}…</button>`).join(' · ')}</div></div>`}}
 if(r.startsWith('x:')){const k=r.slice(2);const t={taotao:['淘淘网 - 淘！我喜欢','双十二大促预热中……<br><img src="'+IMG('ss_cart')+'" style="max-width:240px">'],waimai:['吃了吗外卖','您附近有 128 家餐厅正在营业。<br><img src="'+IMG('ss_waimai')+'" style="max-width:240px">'],map:['寻寻地图','<div style="height:220px;background:repeating-linear-gradient(45deg,#eef3e6 0 20px,#e3ead8 20px 40px);display:grid;place-items:center;color:#678">湖畔大学 · 5号楼 · 图书馆 · 一食堂<br>（地图加载中……）</div>']}[k]||['页面','正在维护中……'];
  return {title:t[0],url:'http://www.'+k+'.com/',html:`<div style="padding:20px"><h2>${t[0]}</h2><div>${t[1]}</div></div>`}}
 if(r==='tc:home')return TCHOME();
 if(r.startsWith('tcs:'))return TCSEARCH(r.slice(4));
 return _sr.call(this,r)};

function TCHOME(){const d=GAME.day;const items=[];
 Object.entries(DB.tc).forEach(([uid,p])=>{if(uid==='me')return;(p.feed||[]).forEach(f=>{if(f.day<=d)items.push({uid,p,f})})});
 items.sort((a,b)=>b.f.day-a.f.day);
 const people=Object.entries(DB.tc).filter(([u])=>u!=='me').sort((a,b)=>hashN(a[0]+'x')%97-hashN(b[0]+'x')%97);
 return {title:'同窗网 - 找回你的老同学',url:'http://www.tongchuang.com/home',html:`<div class="tc"><div class="hd"><b>同窗网</b><span><button class="a" style="color:#fff" data-go="tc:home">首页</button></span><span><button class="a" style="color:#fff" data-go="tc:me">个人主页</button></span><span>好友</span><span>相册</span>
 <form data-q="tcs:" style="margin-left:auto"><input placeholder="找同学：输入姓名 / 学校" aria-label="找同学" style="font-size:12px"></form></div>
 <div class="wrap"><div><div class="box">${avatar('me','av')}<h3 style="margin:8px 0 2px"><button class="a" data-go="tc:me">小透明</button></h3><div style="color:#666">湖畔大学 · 汉语言 2023级</div></div>
  <div class="box"><h4>可能认识的人</h4>${people.slice(0,8).map(([u,p])=>`<div style="padding:3px 0"><button class="a" data-go="tc:${u}">${esc(p.name)}</button> <span style="color:#999;font-size:11px">${esc(String(p.school).split('·')[0])}</span></div>`).join('')}</div></div>
 <div><div class="box"><h4>好友新鲜事</h4>${items.map(({uid,p,f})=>`<div class="feed"><div><button class="a" data-go="tc:${uid}"><b>${esc(p.name)}</b></button> <span style="color:#999;font-size:11px">${f.date}</span></div>${f.t}${f.img?`<img src="${IMG(f.img)}" data-zoom="${IMG(f.img)}" alt="">`:''}</div>`).join('')||'暂无新鲜事。'}</div></div>
 <div><div class="box ad" style="height:100px;display:grid;place-items:center;background:#eef6ff;color:#357">同窗网 · 找回你的老同学</div></div></div></div>`}}
function TCSEARCH(q){const s=q.toLowerCase();const res=Object.entries(DB.tc).filter(([u,p])=>(p.name+p.school+(p.friendList||[]).join('')).toLowerCase().includes(s)||(U(u).n||'').toLowerCase().includes(s));
 return {title:'找同学：'+q+' - 同窗网',url:'http://www.tongchuang.com/search?q='+q,html:`<div class="tc"><div class="hd"><b>同窗网</b><span><button class="a" style="color:#fff" data-go="tc:home">首页</button></span><form data-q="tcs:" style="margin-left:auto"><input value="${esc(q)}" aria-label="找同学" style="font-size:12px"></form></div>
 <div style="padding:16px;max-width:620px"><p>找到 ${res.length} 位同学</p>${res.map(([u,p])=>`<div class="box" style="display:flex;gap:10px;align-items:center"><img src="${IMG(p.photo)}" style="width:50px;height:50px;object-fit:cover" alt=""><div><button class="a" data-go="tc:${u}"><b>${esc(p.name)}</b></button><div style="color:#666;font-size:12px">${p.school}</div></div></div>`).join('')||'<p style="color:#888">没有找到。换个关键词试试？</p>'}</div></div>`}}
/* old profile header search should search classmates too */
const _tcr=TC.render.bind(TC);TC.render=function(u){const o=_tcr(u==='home'?'me':u);o.html=o.html.replace('<form data-q="s:" style="margin-left:auto">','<span><button class="a" style="color:#fff" data-go="tc:home">首页</button></span><form data-q="tcs:" style="margin-left:auto">');return o};
DB.search.push({from:1,kw:['同窗网','同学','tongchuang'],res:[{t:'同窗网 - 找回你的老同学',u:'www.tongchuang.com',go:'tc:home',d:'实名社交 · 新鲜事 · 找同学'}]},
 ...ENT.map(e=>({from:e.day,kw:['顾星澜','白小棠','星河长明','顶流','八卦','明星'],res:[{t:e.t,u:'ent.xunxun.com',go:'ent:'+e.id,d:e.src}]})));

/* ---------- 同窗网 needs ordinary people too ---------- */
(()=>{const mk=(id,name,school,photo,feed,extra)=>{if(DB.tc[id])return;DB.tc[id]=Object.assign({name,school,photo,friends:80+hashN(id)%300,friendList:['小透明','桃桃'],online:d=>['刚刚在线','1 小时前在线','3 小时前在线','昨天在线'][hashN(id+d)%4],status:{0:feed[0]?String(feed[0].t).replace(/<[^>]+>/g,'').slice(0,18):''},visitors:d=>[['小透明','av_shiba']],feed},extra||{})};
 mk('tao','陶桃桃','湖畔大学 · 汉语言 2023级','g_self2',[{day:1,date:'11月29日',t:'和闺蜜的日常～',img:'g_self2'},{day:2,date:'12月2日',t:'分享了一条叽喳：#985女大学生白嫖三个月#'},{day:5,date:'12月5日',t:'KTV！考完一门！',img:'g_ktv'}]);
 mk('tang','唐糖','湖畔大学 · 汉语言 2023级','g_hotpot',[{day:1,date:'12月1日',t:'302最后的火锅局',img:'g_hotpot'},{day:2,date:'12月2日',t:'阳台已经没有地方晾衣服了',img:'g_balcony'},{day:4,date:'12月4日',t:'外卖挂门上了',img:'g_takeout'}]);
 mk('yu','余小雨','湖畔大学 · 汉语言 2023级','g_snow',[{day:2,date:'12月2日',t:'下雪了。',img:'g_snow'},{day:3,date:'12月3日',t:'下雨了。',img:'g_rain'},{day:5,date:'12月5日',t:'银杏叶落完了。',img:'g_ginkgo'}]);
 mk('bz','周周','湖畔大学 · 汉语言 2023级 · 班长','g_library',[{day:1,date:'12月1日',t:'【通知】期末考试安排已上传班群，请大家核对考场。',img:'ss_exam'},{day:3,date:'12月3日',t:'图书馆三楼没座了，大家早点去。',img:'g_library'}]);
 mk('n13','刘小萌','湖畔大学 · 新闻学 2023级','g_self1',[{day:1,date:'12月1日',t:'《星河长明》开播了！！！',img:'ent_poster'},{day:2,date:'12月2日',t:'剪了短发，有人说好看吗',img:'g_self1'},{day:5,date:'12月5日',t:'我不信他们分手了',img:'ent_breakup'}]);
 mk('n20','苏小橙','湖畔大学 · 生物科学 2022级','g_ginkgo',[{day:1,date:'12月1日',t:'银杏大道最美的一天',img:'g_ginkgo'},{day:5,date:'12月5日',t:'图书馆门口的胖橘还在等',img:'orange_cat_night'}]);
 mk('n18','王浩','湖畔大学 · 机械工程 2023级','g_bball',[{day:1,date:'12月1日',t:'五连胜！',img:'ss_game'},{day:3,date:'12月3日',t:'今晚篮球场，三缺一',img:'g_bball'},{day:4,date:'12月4日',t:'网吧通宵',img:'g_netcafe'}]);
 mk('n6','李胖胖','湖畔大学 · 食品科学 2022级','g_self4',[{day:2,date:'12月2日',t:'食堂的面还行',img:'g_self4'},{day:3,date:'12月3日',t:'遇到一只小白狗',img:'g_dog'}]);
 mk('n11','张一鸣','湖畔大学 · 数学 2023级','g_self5',[{day:3,date:'12月3日',t:'三教301自习，安静',img:'g_board'},{day:4,date:'12月4日',t:'图书馆自拍，头发炸了',img:'g_self5'}]);
 mk('n21','陈可可','湖畔大学 · 汉语言 2023级','g_self3',[{day:2,date:'12月2日',t:'期末也要美美的',img:'g_self3'},{day:4,date:'12月4日',t:'分享了一条叽喳：#被包养实锤#'}]);
 mk('n5','赵晴','湖畔大学 · 历史学 2023级','g_gate',[{day:5,date:'12月5日',t:'考完了，校门口合影',img:'g_gate'}]);
 mk('ali','李梨','湖畔大学 · 汉语言 2023级 · 银杏社','g_milktea',[{day:1,date:'11月7日',t:'秋游的照片已经传网盘啦，大家自取～'},{day:3,date:'12月3日',t:'我才是她的室友。'},{day:4,date:'12月4日',t:'她没事。请大家别再来宿舍楼下了。'}]);
 mk('dz','张壮壮','湖畔大学 · 软件工程 2023级','av_dazhuang',[{day:1,date:'11月28日',t:'和 陈晓晓 在一起第100天 ❤',img:'g_hotpot2'},{day:4,date:'12月4日',t:'兄弟住院了，心情不好'},{day:4,date:'12月4日 22:10',t:'今晚网吧通宵',img:'g_netcafe'}]);
})();

/* ---------- 阿梨 × momo: small things only careful players notice ---------- */
(()=>{const _q=QQX;window.QQX=QQX=function(id){if(id!=='ali')return _q(id);
  return px(DOLL,{k:'#1e2430',h:'#3a2a1c',s:'#ffe2d0',e:'#1e2430',p:'#e8dcff',P:'#8a6ad8',w:'#fff',b:'#5a3a2a',c:PAL.momo1.c})};
 DB.spaces.ali={title:'梨子罐头',theme:'green',about:'银杏社 · 摄影',talks:[
  {day:1,date:'10月24日',t:'秋游踩点，这条路下个月会全黄。'},
  {day:1,date:'11月6日',t:'',img:'g_ginkgo'},
  {day:1,date:'11月20日',t:'有人今天收到一本很贵的书，愁了一晚上。我说退回去就好了。'},
  {day:2,date:'12月2日',t:'原图在我这里。每一张都在。'},
  {day:4,date:'12月4日',t:'今天给她带了粥。她喝了一半。'},
  {day:5,date:'12月5日',t:'送她上了回家的车。'}],
  guest:[{day:1,u:'momo',t:'梨子！！照片拍得好好看 (*´▽`*) 下次还要你拍'},{day:2,u:'zy',t:'女拳'},{day:3,u:'n14',t:'你也是她一伙的？'}]};
 DB.search.push({from:1,kw:['阿梨','李梨','梨子罐头'],res:[{t:'梨子罐头 [啾啾空间]',u:'user.jiujiu.com/ali',go:'qz:ali:home',d:'银杏社 · 摄影'},{t:'李梨 - 同窗网',u:'tongchuang.com',go:'tc:ali',d:'湖畔大学 · 汉语言 2023级 · 银杏社'}]});
})();
