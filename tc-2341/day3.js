/* ===== Day 3 · 12月3日 · 反转再反转 ===== */
DB.news[3]=[['「985女生事件」惊天反转：完整聊天记录曝光','Plot twist: the full chat log leaks'],['网友热议：我们是不是又冤枉了一个人？','Netizens ask: did we get it wrong again?'],['女生室友晒转账记录，网友：金额对不上','"Roommate" posts a transfer receipt; amounts don\'t match'],['江屿前女友发声，评论区吵翻','The boy\'s ex speaks up'],['期末考试周正式开始','Finals week officially begins']];

Object.assign(DB.users,{
 zx:{n:'真相只有一个',av:'av_g14',sig:'',sigl:'我只是看不下去了'},
 fr:{n:'momo的室友_',av:'av_g18',sig:'',sigl:'峡谷第一辅助 · 有事私聊'},
 gua:{n:'挂人小能手',av:'av_g27',sig:'',sigl:'冲浪不点赞，点赞要负责'},
});
Object.assign(DB.jz.users,{
 zy:{fans:'1,203',vt:'',uprofPin:'「正义路人甲」的每条叽喳都显示「来自 回声日报运营后台」',reg:'2025年3月'},
 suwan:{fans:'312',vt:''},ali:{fans:'88'},ali2:{fans:'88'},
});

/* ---------- the full chat (clue 9) ---------- */
const CHAT_FULL=`<div class="shot" style="max-width:360px"><div class="cut">—— 9月27日 ——</div><div class="bub me">请你喝奶茶！祝我们双排顺利</div><div class="bub">谢谢！钱转你啦～</div><div class="bub" style="background:#ffe9c4;border-color:#f3c36b">[转账] ¥18.00<br><small>已被对方领取</small></div>
<div class="cut">—— 10月26日 ——</div><div class="bub me">其实我一直挺喜欢你的</div><div class="bub">谢谢你……但是我对你没有那个意思。我们还是当队友吧，好吗</div><div class="bub me">好，没事</div>
<div class="cut">—— 11月20日 ——</div><div class="bub me">书到了吗，你上次说想看的那本</div><div class="bub">收到了，但这个太贵重了。我之前说过的，我们只是朋友，书我还给你吧</div><div class="bub me">朋友之间送个东西而已啦</div>
<div class="cut">—— 11月30日 ——</div><div class="bub me">今晚还一起打吗 带你上星耀</div><div class="bub">好呀谢谢！你请的奶茶也太好喝了</div><div class="bub me">那周末一起去看电影？</div><div class="bub">我觉得我们还是做朋友比较好…对不起</div>
<div class="cut">↑ 投稿只截了这最后四句</div></div>`;
/* ---------- the faked receipt (rumor) ---------- */
const FAKE81=`<div class="shot" style="max-width:260px;background:#fff"><div style="text-align:center;color:#888;font-size:11px">转账详情</div><div style="text-align:center;font:700 26px Arial;margin:6px 0">¥81.00</div>
<div style="font-size:12px;display:grid;grid-template-columns:70px 1fr;gap:3px"><span style="color:#888">收款方</span><span>屿你同行</span><span style="color:#888">付款方</span><span style="letter-spacing:2px;font-family:SimSun,serif">momo今天也要加油</span><span style="color:#888">时间</span><span>2026-09-27 21:14</span><span style="color:#888">备注</span><span>还你的奶茶钱</span></div>
<div style="text-align:center;color:#2a2;font-size:12px;margin-top:6px">✓ 对方已收款</div></div>`;

/* ---------- 回声吧 ---------- */
DB.threads.push(
 {id:'full',day:3,bar:'湖畔大学',title:'【反转】完整聊天记录在这里，你们自己看看谁在吊着谁',author:'zx',heat:160,jing:1,floors:[
  {u:'zx',t:'我知道这个帖子发出来会被骂。但我看不下去了。<br>这是江屿自己发给兄弟"求安慰"的完整聊天，从第一杯奶茶开始：'+CHAT_FULL,pinText:'完整聊天：9月奶茶钱当天转回¥18；10月她就明确拒绝过；11月又拒绝了一次',clue:'c9'},
  {u:'n9',t:'？？？？？'},{u:'zy',t:'我就说事情没那么简单'},{u:'n21',t:'卧槽，奶茶钱当天就转回去了'},{u:'mao',t:'所以是男的被拒了还发帖挂人？'},{u:'lzk',t:'不站队，但完整聊天是谁泄露的？这个也挺可怕的'},
  {u:'tao',t:'天哪……'},{u:'n13',t:'昨天骂得最凶的人呢？出来走两步'},{u:'zy',t:'江屿滚出湖畔'},{u:'n4',t:'楼上，你昨天还在说"苍蝇不叮无缝的蛋"',dim:1},{u:'n17',t:'这个"真相只有一个"是谁？新号？'},{u:'zx',t:'我是谁不重要。'}]},
 {id:'gua',day:3,bar:'湖畔大学',title:'【挂人】昨天给江屿点赞、骂momo的人，今天怎么不说话了？',author:'gua',heat:120,floorsFn:()=>{
  const liked=GAME.likes&&GAME.likes.size>0;const rp=(GAME.myReposts||[]).length+(GAME.myJz||[]).length;
  const names=['正义路人甲','喵了个咪','恋爱导师Kevin','桃桃ζ﹏','打工人的命也是命','不吃香菜','一只路过的鹅','小周同学','北极星','雨后'];
  const f=[{u:'gua',t:'整理了一下昨天校园墙帖子和回声日报评论区点赞、转发的人。截图保存了，删赞没用。<br><div class="shot" style="max-width:330px;background:#fff">'+names.map(n=>'<div>👍 '+n+'</div>').join('')+(liked||rp?'<div style="background:#fff3a0;font-weight:700">👍 小透明ゝ'+(rp?'（转发 '+rp+' 次）':'')+'</div>':'')+'<div style="color:#888">…… 以及另外 3,412 人</div></div>',pinText:liked||rp?'挂人帖：你的ID「小透明ゝ」在名单里':'挂人帖：点赞名单'},
   {u:'n9',t:'我只是点了个赞而已啊？？'},{u:'tao',t:'？？我怎么也在上面'},{u:'zy',t:'楼主你这是网暴'},{u:'gua',t:'你昨天骂人的时候怎么不说是网暴'},{u:'n22',t:'已删赞，求放过'},{u:'gua',t:'删了也截图了'},{u:'lzk',t:'挂人也不对吧，大家都是被营销号骗了'}];
  if(liked||rp)f.push({u:'n6',t:'小透明ゝ不是她同班同学吗？同学都点赞，啧'});return f}},
 {id:'room',day:3,bar:'湖畔大学',title:'我是momo室友，说几句公道话（附转账记录）',author:'fr',heat:95,floors:[
  {u:'fr',t:'我是她室友。完整聊天是P的，大家别被骗了。她收了江屿的钱，这是她自己给我看的转账截图，只还了一点点：'+FAKE81,pinText:'「momo的室友_」晒的 ¥81 转账截图'},
  {u:'zy',t:'？？又反转了？'},{u:'n21',t:'所以完整聊天是假的？'},{u:'lzk',t:'不站队，但金额都对不上啊。聊天里转的是¥18，这里是¥81。而且付款方那几个字字体跟别的不一样，演的吧',pinText:'理中客：聊天里是¥18，"室友"晒的是¥81；付款方字体不一样',clue:null},
  {u:'dz',t:'室友都出来说了，还有什么好说的。<br>兄弟就是要讲义气'},{u:'n13',t:'这个室友账号今天才注册的吧'},{u:'fr',t:'信不信随你们'},{u:'n25',t:'楼上"室友"和楼上"壮壮"的签名档一模一样，你们没发现吗',dim:1,pinText:'有人发现：「momo的室友_」和「壮壮今天上星耀了吗」签名档一模一样',clue:'c10'}]},
 {id:'ali3',day:3,bar:'湖畔大学',title:'我才是momo的室友。那个账号不是我。',author:'ali',heat:88,floors:[
  {u:'ali',t:'我是阿梨，momo真正的室友，我们宿舍只有4个人，没有一个人发过那个帖子。<br>那张¥81的图是P的。真实的转账是¥18，9月27号当天就转回去了，我就坐在她旁边。<br>还有那张"旧照"，是我拍的社团秋游合照。',pinText:'阿梨：真室友，¥81是P图，真转账是¥18'},
  {u:'n13',t:'所以又是假的？？'},{u:'zy',t:'今天第三次反转了我累了'},{u:'n9',t:'你是女拳吧（昨天有人这么说过你）'},{u:'ali',t:'随便你们怎么说。她已经两天没吃饭了。'},{u:'lin',t:'谢谢你说出来。',dim:1}]},
 {id:'suwan1',day:3,bar:'湖畔大学',title:'江屿的前女友，说几句',author:'suwan',heat:110,floors:[
  {u:'suwan',t:'我和江屿高中谈过一年。分手那天他也是这样：把我们的聊天截一半，发到年级群里，说我"吊着他"。<br>我当时也被骂了一个月。<br>我不想蹭热度，我只是不想再有下一个人了。截图在我空间里，还能看。'},
  {u:'n21',t:'卧槽，惯犯？'},{u:'mao',t:'心疼momo，江屿真恶心'},{u:'n9',t:'等等，你是谁啊，怎么证明'},{u:'kevin',t:'前任出来说话，不就是蹭热度吗'},{u:'zy',t:'前任的话能信？'},{u:'n14',t:'女生互相洗白罢了'},{u:'n4',t:'晚上看评论已经全是骂她的了……',dim:1}]},
 {id:'d3a',day:3,bar:'湖畔大学',title:'期末考场安排出来了吗',author:'n11',heat:22,floors:[{u:'n11',t:'教务处网站打不开'},{u:'n3',t:'群里有'},{u:'n11',t:'谢谢'}]},
 {id:'d3b',day:3,bar:'失物招领',title:'捡到一张校园卡，林X',author:'n24',heat:12,floors:[{u:'n24',t:'在图书馆三楼，已交到前台'},{u:'n9',t:'林X？不会是……'},{u:'n24',t:'别乱猜，就是捡到卡而已'}]},
 {id:'d3c',day:3,bar:'表白',title:'不敢表白了，怕被挂',author:'n19',heat:30,floors:[{u:'n19',t:'看了这两天的事，觉得表白和拒绝都好可怕'},{u:'n0',t:'拒绝的人才可怕吧，会被挂'},{u:'n8',t:'所以以后都不敢拒绝了吗'}]},
 {id:'d3d',day:3,bar:'二手',title:'出考研资料，全套',author:'n16',heat:6,floors:[{u:'n16',t:'自取，送完为止'}]},
 {id:'d3e',day:3,bar:'峡谷之巅',title:'屿你同行这两天还上线吗',author:'n18',heat:40,floors:[{u:'n18',t:'好久没见他了'},{u:'dz',t:'别提了，兄弟心情不好'},{u:'n25',t:'我刚刚还看到他在线……',dim:1}]},
);
const w1b=T('wall1').floorsFn;T('wall1').floorsFn=()=>{const f=w1b();if(GAME.day<3)return f;
 const pool=['楼主出来解释一下？','完整聊天出来了，楼主还在吗','前排吃瓜','反转了？','楼主是不是删号了','昨天骂她的人呢','所以到底谁是对的','我已经不知道该信谁了'];
 for(let i=0;i<20;i++)f.push({u:nu(i*7+2),t:pool[i%pool.length]});f.push({u:'wall',t:'【墙君】应投稿人要求，本帖不再更新。'});return f};
const jb=T('jybbs');jb.floors=jb.floors.concat([{u:'n9',t:'（12月3日）完整聊天出来了，楼主有什么想说的？',day:3},{u:'mao',t:'渣男',day:3},{u:'n25',t:'我就说那几把是她C的',day:3}]);
const jbf=jb.floors;jb.floors=undefined;jb.floorsFn=()=>jbf.filter(f=>!f.day||f.day<=GAME.day);

/* ---------- 同窗网: who leaked (clue 11) ---------- */
DB.tc.zx={name:'陈晓晓',school:'湖畔大学 · 会计学 2023级',photo:'av_g14',friends:211,friendList:['壮壮','小鹿','会计23-2班'],
 online:d=>'恋爱状态：和 <b>壮壮</b> 恋爱中 ❤',status:{0:'真相只有一个'},visitors:d=>[['壮壮','av_dazhuang'],['陌生人','av_g20']],
 feed:[{day:1,date:'11月28日',t:'和壮壮在一起第100天 🎉 他打游戏的时候能不能理理我',cmts:[['壮壮','理理理'],['小鹿','99']],clue:'c11'},{day:3,date:'12月3日',t:'有些事情做了不后悔。'}]};
const _mevis=DB.tc.me.visitors;DB.tc.me.visitors=d=>d>=3?[['林沫','av_momo']].concat(_mevis(d)):_mevis(d);
DB.tc.jy.status[3]='';DB.tc.jy.feed.push({day:3,date:'12月3日',t:'（这条新鲜事已被删除）'});

/* ---------- 苏晚's space (clue 12, only today) ---------- */
DB.spaces.suwan={title:'晚风不晚',theme:'green',about:'',lock:d=>d>=4,lockMsg:'该空间已注销。',talks:[
 {day:1,date:'2024年6月',t:'毕业了。终于不用再在年级群里看到那些话了。'},
 {day:3,date:'12月3日',t:'这是2024年3月，他发到年级群里的"聊天记录"，和他自己私下发给我的完整版。<div class="shot"><div class="cut">✂ 年级群里只有这两句</div><div class="bub">我们分手吧</div><div class="bub me">你吊了我一年？</div><div class="cut">—— 完整版 ——</div><div class="bub me">你不回消息就是不爱我</div><div class="bub me">你今天跟谁出去了，发定位</div><div class="bub">我需要一点自己的空间</div><div class="bub">我们分手吧</div><div class="bub me">你吊了我一年？</div></div>',clue:'c12',cm:[['zy','蹭热度'],['n9','前任的话能信吗'],['kevin','女生互相洗白罢了'],['ali','谢谢你']]}],
 guest:[{day:3,u:'zy',t:'蹭热度'},{day:3,u:'n14',t:'绿茶'},{day:3,u:'mao',t:'你也不是什么好东西'},{day:3,u:'ali',t:'谢谢你站出来'},{day:3,u:'n21',t:'前任出来卖惨？'}]};

/* ---------- momo's space ---------- */
DB.qz.talk[3]='';DB.qz.visitors[3]=['tao','n13','ali','zx','n9','lin'];DB.qz.views[3]='41,206';
DB.qz.guest.push({day:3,u:'n13',date:'12月3日',t:'对不起，昨天骂错了'},{day:3,u:'mao',date:'12月3日',t:'原来你才是受害者，抱抱'},{day:3,u:'n9',date:'12月3日',t:'所以到底哪个是真的？'},{day:3,u:'zy',date:'12月3日',t:'心疼'},{day:3,u:'n21',date:'12月3日',t:'反转是假的吧，室友都说了'},{day:3,u:'goose',date:'12月3日',t:'[转]心疼momo，转发保平安'});
const SIG=(c,d,t)=>{(DB.chats[c].sigs=DB.chats[c].sigs||{})[d]=t};SIG('momo',3,'');SIG('tao',3,'我真的只是点了个赞……');SIG('lin',3,'骂她的人一个都没有道歉。');

/* ---------- snapshot of the locked diary (clue 5) ---------- */
DB.snaps=DB.snaps||{};
DB.snaps.diary=()=>{const e=DB.qz.entries.find(x=>x.id==='e1120');return {title:'寻寻快照：怎么拒绝才不会伤到人 - momo的小角落',url:'http://cache.xunxun.com/c?m=user.jiujiu.com/momo/blog/1120',html:`<div style="background:#ffffe0;border:1px solid #cc9;padding:8px;font-size:12px">这是寻寻的网页快照，是网页在 <b>2026年12月2日 22:14</b> 的样子。当前页面可能已经更改或设置了访问权限。</div><div class="qz" style="padding:16px"><div class="card"><h5>${esc(e.title)}</h5><div class="d">${e.date}</div><div style="margin-top:6px">${e.html}</div><div>${GAME.pinBtn('snap-e1120','momo日志（快照）：已经说过两次只是朋友，奶茶钱都转回去了','寻寻网页快照 · momo的日志','c5')}</div></div></div>`}};

/* ---------- searches ---------- */
DB.search.push(
 {from:3,kw:['完整聊天','反转','聊天记录'],res:[{t:'【反转】完整聊天记录在这里，你们自己看看谁在吊着谁_湖畔大学吧',u:'bbs.huisheng.com',go:'t:full:1',d:'回声吧 · 精品'}]},
 {from:3,kw:['真相只有一个','陈晓晓'],res:[{t:'真相只有一个 - 回声吧',u:'bbs.huisheng.com',go:'t:full:1',d:'发帖 1'},{t:'陈晓晓 - 同窗网',u:'tongchuang.com',go:'tc:zx',d:'湖畔大学 · 会计学 2023级'}]},
 {from:3,kw:['室友','81','转账'],res:[{t:'我是momo室友，说几句公道话（附转账记录）',u:'bbs.huisheng.com',go:'t:room:1',d:'回声吧'},{t:'我才是momo的室友。那个账号不是我。',u:'bbs.huisheng.com',go:'t:ali3:1',d:'回声吧'}]},
 {from:3,to:3,kw:['苏晚','晚风不晚','前女友','前任'],res:[{t:'晚风不晚的空间 [啾啾空间]',u:'user.jiujiu.com/suwan',go:'qz:suwan:home',d:'2024年3月……'},{t:'江屿的前女友，说几句_湖畔大学吧',u:'bbs.huisheng.com',go:'t:suwan1:1',d:'回声吧'}]},
 {from:4,kw:['苏晚','晚风不晚','前女友','前任'],res:[{t:'该用户已注销',u:'user.jiujiu.com/suwan',go:'qz:suwan:home',d:''}]},
 {from:3,kw:['挂人','点赞'],res:[{t:'【挂人】昨天给江屿点赞、骂momo的人，今天怎么不说话了？',u:'bbs.huisheng.com',go:'t:gua:1',d:'回声吧'}]},
 {from:3,kw:['怎么拒绝','日志','林沫','momo的小角落'],res:[{t:'怎么拒绝才不会伤到人 - momo的小角落 [啾啾空间]',u:'user.jiujiu.com/momo/blog',go:'qz:momo:log',snap:'snap:diary',d:'他今天又送了一本书。我已经说过两次了……'}]},
 {from:3,kw:['正义路人甲'],res:[{t:'正义路人甲的叽喳',u:'jizha.com/u/zy',go:'jz:u:zy',d:'来自 回声日报运营后台'}]},
);

/* ---------- 叽喳 ---------- */
DB.jz.hot[3]=[['#985女生事件反转#','2.3亿','bao'],['#心疼momo#','8710万','re'],['#江屿道歉#','5530万','re'],['#momo室友发声#','3002万','xin'],['#前任发声#','2410万',''],['#苏晚蹭热度#','1880万','xin'],['#期末周#','620万',''],['#某顶流新剧开播#','590万',''],['#谁泄露了聊天记录#','311万',''],['#冬季养生#','88万','']];
DB.jz.posts.push(
 {id:'hs3',day:3,u:'hsrb',hm:'10:30',t:'😭反转了！完整聊天曝光：奶茶钱当天就转回去了，她早就拒绝过两次。我们欠这个女孩一个道歉。心疼momo #985女生事件反转# #心疼momo#',tags:['#985女生事件反转#','#心疼momo#'],rp:41200,cm:31000,lk:210000,
  comments:[['zy','心疼momo，江屿滚出湖畔！！',96000],['mao','昨天骂她的人出来道歉',51000],['kv','我早就说过这个男生有问题',30100],['n4','昨天发"捞女"的也是你啊回声日报',12,null,1],['lzk','不站队，但完整聊天是谁泄露的？',8800],['n7','两头吃流量，牛',6,null,1]],pinText:'回声日报改口：「心疼momo」（昨天它发的是「捞女」）'},
 {id:'jy3',day:3,u:'jy',hm:'14:02',t:'对不起。我需要冷静一下。<br><span style="color:#999">（该条叽喳已关闭评论）</span>',tags:['#江屿道歉#'],rp:9100,cm:0,lk:12000,comments:[]},
 {id:'zy3',day:3,u:'zy',hm:'11:11',t:'江屿这种人就该社死！！骗了我们所有人！！ #心疼momo#',tags:['#心疼momo#'],rp:3200,cm:1800,lk:40200,via:'回声日报运营后台',comments:[['n9','说得好',3300],['n4','你昨天不是说"苍蝇不叮无缝的蛋"吗',3,null,1]]},
 {id:'fr3',day:3,u:'fr',hm:'12:20',t:'我是她室友，完整聊天是P的，她收了钱的，我有转账截图。信不信由你们。 #momo室友发声#',tags:['#momo室友发声#'],rp:6000,cm:4400,lk:22100,
  comments:[['lzk','金额都对不上，演的吧',19000],['zy','又反转？？',8800],['dz','室友都说话了',4000],['ali2','我才是她室友，这个账号不是我们宿舍任何人',9,null,1]]},
 {id:'ali3j',day:3,u:'ali2',hm:'16:40',t:'我是momo真正的室友。那张¥81是P图，真实转账是¥18。请大家不要再传了。',tags:['#momo室友发声#','#心疼momo#'],rp:120,cm:88,lk:510,comments:[['n13','终于有人说实话了',40],['zy','女拳又来了',30],['n21','到底谁是真室友啊我晕了',22]]},
 {id:'sw3',day:3,u:'suwan',hm:'15:30',t:'我是江屿的高中前女友。他以前也这样，截一半聊天发到年级群。我不想蹭热度，只是不想再有下一个人。 #前任发声#',tags:['#前任发声#','#苏晚蹭热度#'],rp:5100,cm:9800,lk:15000,
  comments:[['kv','前任出来说话，不就是蹭热度吗',33000],['zy','前任的话能信？',21000],['n14','女生互相洗白罢了',12000],['mao','中午还心疼她，晚上就骂她，你们真行',41,null,1],['lin','谢谢你',2,null,1]]},
 {id:'n4p',day:3,u:'n10',hm:'09:00',t:'期末周第三天，图书馆没座位了 #期末周#',tags:['#期末周#'],rp:2,cm:30,lk:210},
 {id:'n5p',day:3,u:'n20',hm:'20:12',t:'某顶流新剧好好看！！！ #某顶流新剧开播#',tags:['#某顶流新剧开播#'],rp:300,cm:120,lk:4100},
);

/* ---------- 弹弹 ---------- */
DB.videos.push({id:'fan',day:3,title:'【反转】完整聊天曝光！我们都冤枉了这个女孩',up:'hsrb',img:'momo_autumn_trip',plays:'132万',len:'4:40',dm:['反转了！！','心疼momo','江屿滚','昨天骂她的人呢','前方高能','这UP昨天不是骂女生吗','两头吃','泪目','又要反转了吧','我已经不信了'],caps:['完整聊天：她早就拒绝过','网友：我们欠她一个道歉','下期预告：室友发声？'],
 comments:[['zy','UP主说得对'],['n4','你昨天那个视频删了吗？'],['n7','流量密码被你玩明白了']]});

DB.recon.push(
 {need:['c9'],zh:'完整聊天：奶茶钱当天转回¥18，10月和11月她都明确拒绝过。投稿只截了最后四句。',en:'The full chat: she paid back ¥18 the same day and refused him twice.'},
 {need:['c10'],zh:'冒充室友的账号，签名档和大壮一模一样。',en:'The fake "roommate" has the same forum signature as Dazhuang.'},
 {need:['c11'],zh:'泄露完整聊天的"真相只有一个"，是大壮的女朋友。',en:'"Only One Truth" who leaked the chat is Dazhuang\'s girlfriend.'},
 {need:['c12'],zh:'江屿高中时也这样对过前女友苏晚：截一半聊天发到年级群。',en:'He did the same to his ex Su Wan in high school.'});

/* ---------- horror: someone behind you ---------- */
const _chat=APPS.chat.bind(APPS);
APPS.chat=function(id){const r=_chat(id);if(GAME.day>=3&&Math.random()<.45){const w=document.getElementById('w-chat-'+id);const st=w&&w.querySelectorAll('.rt .stage')[1];
 if(st&&!st.querySelector('.behind')){st.style.position='relative';st.insertAdjacentHTML('afterbegin',`<div class="behind" style="position:absolute;left:58%;top:4px;opacity:.55;filter:grayscale(1) brightness(.6);transform:scale(.9)">${px(DOLL_BACK,PAL.momo1)}</div>`);
  setTimeout(()=>{const b=st.querySelector('.behind');b&&b.remove()},2600)}}return r};

GAME.days[3]={date:'12月3日 星期四 · 晚上',dateEn:'December 3, Thursday night',
 start(){const Tm=(ms,f)=>GAME.timers.push(setTimeout(f,ms));
  DB.users.momo.sig='';SIG('momo',3,' ');
  APPS.push('sec',[['them','小提示：被锁上的日志、被删掉的帖子，有时候能在寻寻的「网页快照」里找到。'],['them','今天的网络很热闹哦～']],true);
  const liked=GAME.likes&&GAME.likes.size>0||(GAME.myReposts||[]).length||(GAME.myJz||[]).length;
  Tm(9000,()=>APPS.push('tao',liked?[['them','你被挂了！！！'],['them','回声吧有个挂人帖，把点过赞的人全挂出来了，你也在上面'],['them','你点过赞？'],
   ['choose',[['删掉点赞','d3_unlike',[['me','我去删了'],['fn',()=>{GAME.likes.clear()}],['them','没用的，人家说截图了'],['them','我也删了……']]],['「我又没说什么」','d3_defend',[['me','我又没说什么'],['them','对啊！！点个赞而已！！'],['them','大家不都点了吗']]],['「我错了」','d3_sorry',[['me','我错了'],['them','……'],['them','你别这样，搞得我也心里发毛']]]]],
   ['them','而且你知道吗，momo就住隔壁楼'],['them','我好怕她知道是我转的']]:
   [['them','回声吧有个挂人帖！！把点过赞的人全挂出来了'],['them','我也在上面呜呜呜'],['them','还好你没点赞'],['them','momo就住隔壁楼……我好怕']]));
  Tm(35000,()=>APPS.push('cls',[['g','n21','完整聊天你们看了吗'],['g','n9','我早就觉得江屿有问题'],['g','n13','你昨天不是这么说的'],['sys','n9 撤回了一条消息'],['g','n21','我昨天那句也不算骂她吧'],['g','bz','大家期末加油，别聊这个了'],['g','tao','@全体成员 求求大家别转我的截图了']],true));
  Tm(65000,()=>APPS.push('lin',[['them','反转了。'],['them','可是骂她的人，一个都没有道歉'],['them','他们只是换了一个人骂'],['them','现在开始骂苏晚了']]));
  Tm(95000,()=>APPS.push('dorm',[['g','tang','又反转了？我已经晕了'],['g','yu','那个室友账号是假的'],['g','tao','我不想看了'],['g','tang','她今天没来上课'],['g','yu','阿梨说她两天没吃饭了']],true));
  Tm(125000,()=>APPS.push('mom',[['them','你们学校那个事是不是又变了？'],['them','网上说的东西不要全信'],['them','你自己不要乱说话就行']],true));
 },
 at2341(){APPS.chat('momo');setTimeout(()=>{const w=document.getElementById('w-chat-momo');const h=w&&w.querySelector('.inp .hint');if(!h)return;h.textContent='';h.style.color='#c00';const s='已举报';let i=0;
  const iv=setInterval(()=>{h.textContent+=s[i++];if(i>=s.length){clearInterval(iv);GAME.balloon('啾啾','<span style="color:#888">你没有碰键盘。</span>',5000)}},380)},900);
  ['momo_face_closeup','momo_selfie_dorm','momo_face_closeup'].forEach((im,i)=>GAME.shots.push({name:'IMG_2341_'+'_'.repeat(i+2)+'.jpg',img:im}));APPS.refresh('shots')}
};
