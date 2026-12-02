/* ===== Day 4 · 12月4日 · 失控 ===== */
DB.news[4]=[['「江屿住院」消息刷屏，网友：她满意了吗','"He\'s in hospital" — netizens: is she happy now?'],['当事女生发长文自证后删除，网友：心虚','She posted a long explanation, then deleted it'],['疑似当事人录音流出','An alleged recording of her leaks'],['湖畔大学回应：已关注，请勿传谣','University: we are aware, please stop spreading rumors'],['某顶流恋情曝光','A top celebrity\'s romance exposed']];

const PAL_GHOST={k:'#9a9a9a',h:'#e9e9e9',s:'#f1f1f1',e:'#c8c8c8',p:'#f1f1f1',P:'#e3e3e3',w:'#f6f6f6',c:'#ddd',b:'#e0e0e0'};
const _doll=DB.qz.doll;DB.qz.doll=d=>d>=5?'<div style="width:96px;height:120px;border:1px dashed #bbb;display:grid;place-items:center;color:#aaa;font-size:11px;text-align:center;margin:auto">该用户形象<br>已过期</div>':d===4?px(DOLL,PAL_GHOST):_doll(d);

Object.assign(DB.users,{
 bp:{n:'扒皮小分队',av:'av_g29',sig:'',sigl:'替天行道 · 有仇必报'},
 audio:{n:'音频小王',av:'av_g9',sig:'',sigl:'混音/母带/后期，接单私聊'},
 om:{n:'momo_0802',av:'av_othermomo',sig:'考研人考研魂',sigl:''},
 school:{n:'湖畔大学',av:'av_g1',sig:'',sigl:''},
});
DB.users.school.svg=LOGO('湖','#1f4e8c');delete DB.users.school.av;
Object.assign(DB.jz.users,{school:{v:'b',vt:'湖畔大学官方叽喳',fans:'86万'},bp:{fans:'4.1万',vt:''}});

/* ---------- 回声吧 ---------- */
DB.threads.push(
 {id:'hosp',day:4,bar:'峡谷之巅',title:'【兄弟们】阿屿住院了。她满意了吗？',author:'dz',heat:150,jing:1,floors:[
  {u:'dz',t:'昨晚阿屿进医院了，现在还没出来。我不想多说什么。<br>那个女的满意了吗？你们满意了吗？',pinText:'大壮：「阿屿住院了」'},
  {u:'zy',t:'你满意了吗'},{u:'mao',t:'逼死人才甘心？'},{u:'n9',t:'心疼阿屿，网暴真可怕'},{u:'kevin',t:'女生的眼泪是最好的武器'},{u:'lzk',t:'不站队，但人都住院了，女方是不是该出来道个歉'},
  {u:'n18',t:'哪个医院？我们去看他'},{u:'dz',t:'别问了，他不想见人'},{u:'n25',t:'可是他同窗网显示两小时前在线·峡谷之巅……',dim:1},{u:'dz',t:'楼上什么意思？？'}]},
 {id:'xinxu',day:4,bar:'湖畔大学',title:'删帖=心虚，懂的都懂',author:'n14',heat:120,floors:[
  {u:'n14',t:'中午她发了一篇长文，还配了14张截图，结果15分钟就删了。<br>没做亏心事你删什么？'},{u:'zy',t:'心虚了'},{u:'mao',t:'14张截图，准备得挺充分啊'},{u:'n9',t:'有人存了吗'},{u:'lin',t:'她是被骂到删的',dim:1},{u:'n21',t:'不删也骂，删了也骂，她怎么做都是错的吧',dim:1},{u:'n14',t:'楼上急了'}]},
 {id:'bapi',day:4,bar:'湖畔大学',title:'【扒皮小分队】momo真实身份已确认，替天行道',author:'bp',heat:140,floors:[
  {u:'bp',t:'经过一整天的调查，找到了本人。<br>财经学院，2班，住6号楼，照片如下（已打码）：',img:'other_momo',pinText:'扒皮小分队"开盒"的momo：财经学院、6号楼'},
  {u:'zy',t:'好家伙，效率'},{u:'n9',t:'去6号楼堵她'},{u:'mao',t:'长得也就那样'},{u:'ali',t:'？？？她不是我们学院的，也不住6号楼，你们开错人了！！',dim:1},{u:'bp',t:'嘴硬'},{u:'n13',t:'momo是汉语言的啊，财经学院是谁',dim:1},{u:'n9',t:'管他呢，先转'}]},
 {id:'car',day:4,bar:'湖畔大学',title:'有人拍到她上了一辆豪车，被包养实锤？',author:'n21',heat:110,floors:[
  {u:'n21',t:'朋友上个月在校门口拍到的，一个中年男人来接她。懂的都懂。',img:'dad_car_candid',pinText:'"上豪车"的偷拍照，车牌和车型可以和别的照片对比'},
  {u:'mao',t:'难怪看不上男大学生'},{u:'zy',t:'实锤了'},{u:'kevin',t:'所以说捞女的本质就是这样'},{u:'n9',t:'这车得几十万吧'},{u:'lin',t:'这是她爸爸。她空间里有一篇日志就是那天写的。',dim:1},{u:'n21',t:'楼上，爸爸？哪种爸爸？'}]},
 {id:'d4a',day:4,bar:'湖畔大学',title:'四六级准考证打印入口',author:'n3',heat:30,floors:[{u:'n3',t:'官网卡死了'},{u:'n11',t:'晚上再试试'}]},
 {id:'d4b',day:4,bar:'失物招领',title:'谁的猫粮掉在图书馆门口了',author:'n24',heat:10,floors:[{u:'n24',t:'一整袋，放在门卫那了'},{u:'n6',t:'可能是喂胖橘的人吧'}]},
 {id:'d4c',day:4,bar:'表白',title:'只是想说，拒绝别人不是罪',author:'n8',heat:18,floors:[{u:'n8',t:'没什么，就是想说一句'},{u:'n0',t:'+1'},{u:'n14',t:'阴阳怪气谁呢'}]},
);
const _bar=SITES.render;SITES.render=function(r){const o=_bar.call(this,r);
 if(r.startsWith('bar:')&&GAME.day>=4&&o&&o.html){const btn=GAME.login?`<div style="margin:8px 12px;padding:8px;background:#fff8e6;border:1px solid #f0c36b">📝 <button class="a" data-go="newpost">发新帖：整理我找到的真相</button> <span style="color:#888">（已登录：${esc(GAME.login)}）</span></div>`:`<div style="margin:8px 12px;color:#888">登录后才能发帖。</div>`;o.html=o.html.replace('<div class="wrap"><div>','<div class="wrap"><div>'+btn)}
 if(r==='newpost')return NEWPOST();return o};
const _bar2=SITES.render;SITES.render=function(r){if(r.startsWith('dd:')){setTimeout(()=>APPS.dd(r.slice(3)),50);return {title:'正在跳转…',url:'http://www.dandan.tv/v/'+r.slice(3),html:'<p style="padding:20px">正在打开弹弹视频……</p>'}}return _bar2.call(this,r)};
function NEWPOST(){const f=GAME.cluesFound();const lines=DB.recon.filter(x=>x.need.every(c=>f.has(c)));
 if(!GAME.flags.d4_post){GAME.flags.d4_post=true;
  DB.threads.push({id:'mine',day:4,bar:'湖畔大学',title:'我整理了一下这几天的真相（附证据）',author:'me',heat:1,floorsFn:()=>[{u:'me',t:lines.length?lines.map((x,i)=>(i+1)+'. '+x.zh).join('<br>'):'我也不知道真相是什么。但请大家先别骂了。'},{u:'n9',t:'又一个洗地的'},{u:'n17',t:'看完了。谢谢。'}]})}
 return {title:'发帖成功_回声吧',url:'http://bbs.huisheng.com/post',html:`<div style="padding:24px"><h3>发帖成功</h3><p>你的帖子「我整理了一下这几天的真相（附证据）」已发布，共 ${lines.length} 条。</p><p><button class="a" data-go="t:mine:1">查看帖子</button></p><p style="color:#888">浏览量：12</p></div>`}}

/* ---------- the deleted long post: snapshot (clue 15) ---------- */
DB.snaps=DB.snaps||{};
DB.snaps.gone=()=>({title:'该帖已被删除_回声吧',url:'http://bbs.huisheng.com/p/100071341',html:'<div style="padding:30px;text-align:center;color:#888">很抱歉，该贴已被删除。</div>'});
DB.snaps.clear=()=>({title:'寻寻快照：我来说清楚 - 湖畔大学吧',url:'http://cache.xunxun.com/c?m=bbs.huisheng.com/p/100071341',html:`<div style="background:#ffffe0;border:1px solid #cc9;padding:8px;font-size:12px">这是寻寻的网页快照，是网页在 <b>2026年12月4日 12:09</b> 的样子。当前页面可能已经更改或删除。</div>
 <div class="bbs" style="padding:14px"><h3>我来说清楚</h3><div style="color:#999;font-size:11px">楼主：momo今天也要加油 · 12-04 11:54</div><div style="line-height:1.9;margin-top:8px">
 我是林沫。我想了两天要不要说话。<br>9月我和他在峡谷之巅校队认识，一起双排。第一次他请我喝奶茶，我当天就转回了18块。<br>10月他说喜欢我，我说我对他没有那个意思，希望继续当队友。<br>11月他送我书，我又说了一次我们只是朋友，想把书还给他。<br>11月30号他约我看电影，我说还是做朋友比较好。然后第二天，我就在校园墙上看到了自己。<br>那张照片是社团合照。车上的人是我爸爸。我没有收过任何人的钱。<br>截图都在下面，一共14张。我不知道还能怎么证明。<br>我只是想安静地期末考试。</div>
 <div style="display:grid;grid-template-columns:repeat(7,40px);gap:4px;margin-top:10px">${Array.from({length:14},(_,i)=>`<div style="width:40px;height:56px;background:#eef;border:1px solid #ccd;font-size:9px;display:grid;place-items:center;color:#889">${i+1}</div>`).join('')}</div>
 <div style="margin-top:10px">${GAME.pinBtn('snap-clear','momo被删的长文（快照）：奶茶钱当天转回、两次拒绝、车上是爸爸、14张截图','寻寻网页快照 · 我来说清楚','c15')}</div>
 <div style="margin-top:12px;color:#888;font-size:12px">2楼 正义路人甲：写小作文了？<br>3楼 喵了个咪：14张截图，准备好久了吧<br>4楼 理中客：不站队，但为什么现在才说？<br>5楼 lin_lin：……</div></div>`});
DB.snaps.dadlog=()=>{const e=DB.qz.entries.find(x=>x.id==='e1107');return {title:'寻寻快照：爸爸来接我回家啦～ - momo的小角落',url:'http://cache.xunxun.com/c?m=user.jiujiu.com/momo/blog/1107',html:`<div style="background:#ffffe0;border:1px solid #cc9;padding:8px;font-size:12px">这是寻寻的网页快照，是网页在 <b>2026年12月2日 22:14</b> 的样子。</div><div class="qz" style="padding:16px"><div class="card"><h5>${esc(e.title)}</h5><div class="d">${e.date}</div><div style="margin-top:6px">${e.html}</div><img src="${IMG(e.img)}" data-zoom="${IMG(e.img)}" style="max-width:260px;margin-top:6px;cursor:zoom-in" alt=""><div>${GAME.pinBtn('snap-e1107','momo日志（快照）：11月7日爸爸开车来接她，同一辆车','寻寻网页快照 · momo的日志','c14')}</div></div></div>`}};

/* ---------- 同窗网 ---------- */
DB.tc.jy.feed.push({day:4,date:'12月4日 21:47',t:'江屿 在「峡谷之巅」中取得了 <b>五连胜</b>！<span style="color:#999">（系统自动发布）</span>',clue:'c13',cmts:[['壮壮','？？？'],['小鹿','阿屿你不是住院了吗']]});
DB.tc.jy.status[4]='';
DB.tc.school={name:'湖畔大学',school:'官方账号 · 已认证',photo:'av_g1',friends:'86,312',friendList:[],online:d=>'官方认证',status:{0:'厚德博学 · 求是创新'},visitors:d=>[],
 feed:[{day:1,date:'12月1日',t:'【通知】2026年秋季学期期末考试安排已发布。'},{day:4,date:'12月4日 20:00',t:'【情况说明】近日关于我校学生的网络信息，学校已关注，正在了解相关情况。请广大网友不信谣、不传谣。',cmts:[['正义路人甲','包庇！！'],['喵了个咪','就这？'],['理中客','"已关注"等于什么都没说'],['lin_lin','能不能先保护一下当事学生'],['路人','学校的公关能力和网速一样慢'],['恋爱导师Kevin','985就这处理速度？']]}]};
DB.users.school.svg=LOGO('湖','#1f4e8c');

/* ---------- 弹弹: AI audio (clue 17) ---------- */
DB.videos.push({id:'audio',day:4,title:'【独家录音】当事女生亲口承认：「我就是在吊着他」',up:'hsrb',img:'momo_face_closeup',plays:'211万',len:'0:24',dm:['实锤了！！','亲口承认','反转了？？','声音好假','录音哪来的','我信了','又要反转了','这声音像机器人','心疼阿屿','学校出来说话'],caps:['「我就是在吊着他，反正他愿意送」','「男生不就是这样吗」','（录音来源：网友投稿）'],
 comments:[['zy','实锤了，还有什么好说的'],['mao','声音都对上了'],['audio','做了十年后期，说句专业的：这段频谱在0.8秒、3.2秒、9.6秒有明显拼接断层，呼吸声是循环的，典型的AI合成。别信。','c17'],['zy','↑ 收了多少钱？'],['n9','楼上水军'],['audio','……算了。']]});

/* ---------- 叽喳 ---------- */
DB.jz.hot[4]=[['#江屿住院#','3.1亿','bao'],['#她满意了吗#','1.4亿','re'],['#momo删帖#','9020万','re'],['#疑似当事人录音流出#','7700万','xin'],['#湖畔大学回应#','4100万',''],['#某顶流恋情曝光#','3800万','re'],['#被包养实锤#','1200万',''],['#扒皮小分队#','880万',''],['#期末周#','600万',''],['#四六级准考证#','300万','']];
DB.jz.posts.push(
 {id:'dz4',day:4,u:'dz',hm:'08:40',t:'阿屿住院了。我不想说什么了。你们满意了吗？ #江屿住院# #她满意了吗#',tags:['#江屿住院#','#她满意了吗#'],rp:52000,cm:41000,lk:300000,comments:[['zy','逼死人才甘心？',120000],['mao','momo出来道歉！！',88000],['kv','网暴可怕，但起因是谁？',40000],['n25','哪个医院？他同窗网刚刚还在线啊',7,null,1]]},
 {id:'hs4',day:4,u:'hsrb',hm:'16:10',t:'【独家】疑似当事女生录音流出：「我就是在吊着他」。反转再反转，你们怎么看？ #疑似当事人录音流出#',tags:['#疑似当事人录音流出#','#她满意了吗#'],rp:61000,cm:52000,lk:280000,comments:[['zy','早就说了她不是好东西',99000],['lzk','不站队，但录音听起来确实是她',40000],['audio','这是AI合成的，频谱有断层',23,'c17',1],['n9','楼上收钱了',12000]]},
 {id:'sc4',day:4,u:'school',hm:'20:00',t:'【情况说明】近日关于我校学生的网络信息，学校已关注，正在了解相关情况。请广大网友不信谣、不传谣。 #湖畔大学回应#',tags:['#湖畔大学回应#'],rp:12000,cm:33000,lk:9000,comments:[['zy','包庇！！',50000],['mao','就这？',30000],['lzk','"已关注"等于什么都没说',21000],['lin','能不能先保护一下当事学生',3,null,1]]},
 {id:'bp4',day:4,u:'bp',hm:'17:30',t:'momo本人已找到，财经学院2班，6号楼。详情见回声吧。替天行道。 #扒皮小分队#',tags:['#扒皮小分队#'],rp:9900,cm:6600,lk:31000,comments:[['n9','效率！',9000],['ali2','开错人了！！她根本不是汉语言的',4,null,1]]},
 {id:'car4',day:4,u:'mao',hm:'18:20',t:'被包养实锤，豪车接送。难怪看不上男大学生 #被包养实锤#',img:'dad_car_candid',tags:['#被包养实锤#'],rp:7000,cm:5100,lk:26000,comments:[['kv','捞女的本质',8000],['lin','那是她爸爸',2,null,1]]},
 {id:'star4',day:4,u:'n20',hm:'21:00',t:'某顶流恋情曝光了！！！今晚谁也别睡！！ #某顶流恋情曝光#',tags:['#某顶流恋情曝光#'],rp:90000,cm:120000,lk:800000},
);

/* ---------- searches ---------- */
DB.search.push(
 {from:4,kw:['我来说清楚','长文','删帖','momo回应','林沫'],res:[{t:'我来说清楚_湖畔大学吧',u:'bbs.huisheng.com/p/100071341',go:'snap:gone',snap:'snap:clear',d:'我是林沫。我想了两天要不要说话……（该帖已被删除）'}]},
 {from:4,kw:['住院','江屿','是阿屿呀','屿你同行'],res:[{t:'江屿 - 同窗网',u:'tongchuang.com',go:'tc:jy',d:'2 小时前在线 · 峡谷之巅'},{t:'【兄弟们】阿屿住院了。她满意了吗？_峡谷之巅吧',u:'bbs.huisheng.com',go:'t:hosp:1',d:'回声吧'}]},
 {from:4,kw:['豪车','包养','爸爸','接我回家'],res:[{t:'有人拍到她上了一辆豪车，被包养实锤？',u:'bbs.huisheng.com',go:'t:car:1',d:'回声吧'},{t:'爸爸来接我回家啦～ - momo的小角落',u:'user.jiujiu.com/momo/blog',go:'qz:momo:log',snap:'snap:dadlog',d:'秋游第二天！爸爸开车来学校接我回家过周末……'}]},
 {from:4,kw:['录音','音频','ai'],res:[{t:'【独家录音】当事女生亲口承认 - 弹弹视频',u:'www.dandan.tv',go:'dd:audio',d:'播放 211万'}]},
 {from:4,kw:['扒皮','开盒','6号楼','财经学院'],res:[{t:'【扒皮小分队】momo真实身份已确认',u:'bbs.huisheng.com',go:'t:bapi:1',d:'回声吧'}]},
 {from:4,kw:['学校','声明','湖畔大学官方','情况说明'],res:[{t:'湖畔大学 - 同窗网',u:'tongchuang.com',go:'tc:school',d:'【情况说明】学校已关注……'}]},
);

/* ---------- momo's space ---------- */
DB.qz.talk[4]='';DB.qz.visitors[4]=['zy','mao','dz','n9','kevin','n21','me'];DB.qz.views[4]='88,140';
for(let i=0;i<14;i++)DB.qz.guest.push({day:4,u:['zy','mao','n9','n21','kevin','n14','n4',nu(i*3)][i%8],date:'12月4日',t:['你满意了吗','你满意了吗？','人都住院了','你满意了吗','道歉','你满意了吗','删帖=心虚','你满意了吗'][i%8]});
DB.qz.guest.push({day:4,u:'ali',date:'12月4日',t:'我在。'});

DB.recon.push(
 {need:['c13'],zh:'"住院"是夸大的：江屿当晚在峡谷之巅打了五连胜。',en:'The "hospital" story is exaggerated: he won five games that night.'},
 {need:['c14'],zh:'"豪车"是她爸爸的车，11月7日来接她回家。',en:'The "luxury car" is her dad\'s, picking her up on Nov 7.'},
 {need:['c15'],zh:'她发过长文解释，附了14张截图，15分钟后被骂到删除。',en:'She posted a long explanation with 14 screenshots, then deleted it.'},
 {need:['c16'],zh:'她私聊发给你的转账记录：¥18，9月27日当天。',en:'The transfer she sent you: ¥18, same day.'},
 {need:['c17'],zh:'"录音"是AI合成的，频谱有拼接断层。',en:'The "recording" is AI-generated.'});

/* ---------- momo writes to you ---------- */
DB.chats.momo.sigs[4]=' ';
const T18=`<div class="shot" style="max-width:240px;background:#fff"><div style="text-align:center;color:#888;font-size:11px">转账详情</div><div style="text-align:center;font:700 24px Arial;margin:4px 0">¥18.00</div><div style="font-size:12px">收款方：屿你同行<br>时间：2026-09-27 21:03<br>备注：奶茶钱～</div><div style="text-align:center;color:#2a2;font-size:12px">✓ 对方已收款</div></div>`;
GAME.days[4]={date:'12月4日 星期五 · 晚上',dateEn:'December 4, Friday night',
 start(){const Tm=(ms,f)=>GAME.timers.push(setTimeout(f,ms));DB.users.momo.sig='';
  APPS.push('sec',[['them','今天的网络有点吵。'],['them','如果你找到了足够多的真相，可以登录回声吧，发一个帖子。']],true);
  Tm(8000,()=>APPS.push('tao',[['them','江屿住院了？？？'],['them','完了完了，现在大家又开始骂momo了'],['them','我好怕，我前天转过那个帖子'],['them','你说她会不会……算了不说了']],true));
  Tm(25000,()=>APPS.push('momo',[['them','小透明'],['them','你也看到了吗？'],
   ['choose',[['★「我看到了，你还好吗？」','d4_star1',[['me','我看到了。你还好吗？'],['wait',2500],['them','……'],['them','你是这几天第一个问我好不好的人'],['them','我不知道还能跟谁说'],['them','你看，这是我当时转给他的'],['them',T18+GAME.pinBtn('m18','momo私聊发来的转账记录：¥18，9月27日','啾啾 · 与momo的聊天','c16')],['fn',()=>{GAME.flags.got18=true}],
     ['them','你相信我吗？'],
     ['choose',[['★「我相信你」','d4_star2',[['me','我相信你。'],['wait',3000],['them','谢谢你'],['them','真的谢谢你'],['them','我去睡一会儿']]],['「我不知道该信谁」','d4_unsure',[['me','我不知道该信谁……'],['wait',3000],['them','嗯'],['them','我理解'],['sys','"momo今天也要加油" 已离线。']]]]]]],
    ['「……看到了」','d4_meh',[['me','……看到了'],['wait',4000],['them','嗯'],['them','打扰了'],['sys','"momo今天也要加油" 已离线。']]],
    ['（已读不回）','d4_ignore',[['sys','你看完了消息，没有回复。'],['wait',3000],['sys','对方正在输入…'],['wait',2500],['sys','对方取消了输入。']]]]]]));
  Tm(70000,()=>APPS.push('cls',[['g','n21','今天这事闹大了'],['g','n9','谁跟她熟？把她私聊截出来，看看她私下怎么说的'],['g','n21','对，有没有人跟她聊过天'],['g','n9','@小透明ゝ 你们不是一起借过笔记吗'],
   ['choose',[['（不理）','d4_cls_ignore',[['sys','你没有回复。'],['g','n9','装死？']]],['★「别这样」','d4_star3',[['g','me','别这样。'],['g','n9','？你站她？'],['g','me','她只是被拒绝的那个人发帖挂了，你们还要怎样'],['g','n13','……小透明说得对'],['sys','群里安静了一会儿。']]],
    ['转发 momo 发给你的消息','d4_leak',[['fn',()=>{GAME.flags.leaked=true}],['g','me','[聊天记录] 与 momo今天也要加油 的聊天'],['g','n9','卧槽，有料'],['g','n21','截了截了'],['sys','你的截图被转发到了回声吧。'],['fn',()=>DB.threads.push({id:'leak',day:4,bar:'湖畔大学',title:'独家：momo私聊曝光',author:'n9',heat:130,floors:[{u:'n9',t:'同班同学提供的私聊截图：<div class="shot"><div class="bub">你也看到了吗？</div><div class="bub">你相信我吗？</div></div>'},{u:'zy',t:'卖惨'},{u:'mao',t:'私下还在拉人'}]})]]]]]]));
  Tm(110000,()=>APPS.push('lin',[['them','我刚刚去看了江屿的同窗网'],['them','他"住院"的那天晚上，五连胜'],['them','我发了出来，被骂成"女拳造谣"'],['them','我好累']],true));
 },
 at2341(){chaos()}
};

/* ---------- D4 night: the only loud scare ---------- */
function chaos(){const words=['你满意了吗','你满意了吗？','删帖=心虚','捞女','她活该','已举报','你也点过赞','转发了','你满意了吗','你满意了吗','你满意了吗','你怎么不说话'];
 let n=0,alive=0,done=false;const open=()=>{if(done)return;const id='chaos'+(n++);alive++;
  const b=GAME.win(id,'回声吧 - '+words[n%words.length],ICON.ie||'',240,140,`<div style="padding:10px;font:700 20px SimHei,sans-serif;color:#c00;background:#fff;height:100%">${words[n%words.length]}<div style="font:12px sans-serif;color:#888">👍 ${(Math.random()*90000|0)+1000}</div></div>`);
  const w=b.closest('.win');w.style.left=(Math.random()*(innerWidth-260))+'px';w.style.top=(Math.random()*(innerHeight-200))+'px';
  w.querySelector('.x').onclick=e=>{e.stopPropagation();w.remove();alive--;GAME.tasks();for(let i=0;i<3;i++)setTimeout(open,120*i)}};
 for(let i=0;i<8;i++)setTimeout(open,150*i);
 setTimeout(()=>{done=true;document.querySelectorAll('[id^="w-chaos"]').forEach(w=>w.remove());GAME.tasks();
  document.body.style.filter='invert(1)';setTimeout(()=>{document.body.style.filter='';APPS.chat('momo');GAME.balloon('啾啾','<b style="display:inline">momo今天也要加油</b> 已离线。',6000)},180)},22000)}
