/* ===== twist: bias first, an imperfect victim, and the girl called 「梨」 ===== */
(()=>{
/* ---------- 1. the locked diary: titles visible, body hidden; snapshot needed ---------- */
const e20=DB.qz.entries.find(e=>e.id==='e1120');
e20.real='他今天又送了一本书。我已经说过两次了，我对他真的只是朋友的感觉，奶茶钱也都转回去了。<br>可是他每次都笑着说"没关系，反正我愿意送"。<br>我是不是说得还不够清楚？可是再说重一点，又怕伤到他。好烦。<br>阿梨说，不喜欢就直接说，不用给理由。<br>希望他能早点明白吧。';
e20.html='<span style="color:#b98">🔒 这篇日志仅好友可见。</span>';e20.clue=null;e20.reads=7;
DB.qz.entries.splice(1,0,
 {id:'e1130',day:1,title:'……',date:'11月30日 23:52',html:'不喜欢就是不喜欢。为什么一定要给理由。',reads:212,cmts:9},
 {id:'e1125',day:1,title:'累',date:'11月25日 01:10',html:'有些人对你好，真的会让人很累。',reads:96,cmts:3});
DB.qz.album.splice(1,0,{day:1,img:'g_milktea',cap:'谢谢请奶茶的人～ 10.08'});
DB.snaps=DB.snaps||{};
DB.snaps.diary=()=>({title:'寻寻快照：怎么拒绝才不会伤到人 - momo的小角落',url:'http://cache.xunxun.com/c?m=user.jiujiu.com/momo/blog/1120',html:`<div style="background:#ffffe0;border:1px solid #cc9;padding:8px;font-size:12px">这是寻寻的网页快照，是网页在 <b>2026年11月21日 03:14</b> 的样子（设为私密之前）。当前页面可能已经更改或设置了访问权限。</div><div class="qz" style="padding:16px"><div class="card"><h5>怎么拒绝才不会伤到人</h5><div class="d">11月20日 23:02</div><div style="margin-top:6px">${e20.real}</div><div>${GAME.pinBtn('snap-e1120','momo日志（快照）：已经说过两次只是朋友，奶茶钱都转回去了；"反正我愿意送"是江屿说的','寻寻网页快照 · momo的日志','c5')}</div></div></div>`});
DB.search.push({from:1,to:2,kw:['怎么拒绝','怎么拒绝才不会伤到人','拒绝才不会伤到人'],res:[{t:'怎么拒绝才不会伤到人 - momo的小角落 [啾啾空间]',u:'user.jiujiu.com/momo/blog/1120',go:'qz:momo:log',snap:'snap:diary',d:'他今天又送了一本书。我已经说过两次了……'}]});

/* ---------- 2. 江屿 looks genuinely good on day 1 ---------- */
DB.tc.jy.feed.push(
 {day:1,date:'11月18日',t:'给流浪猫救助站送了两袋猫粮，小黑白花今天终于肯让我摸了',img:'g_tuxcat',cmts:[['小鹿','好暖！！'],['壮壮','阿屿人太好了']]},
 {day:1,date:'11月26日',t:'室友发烧，帮他们带了三份饭，顺便多买了一份粥',img:'g_canteen',cmts:[['小周','屿哥yyds'],['壮壮','我的粥呢']]});

/* ---------- 3. the campus wall is full of gossip that tilts against her ---------- */
DB.threads.push(
 {id:'g1',day:1,bar:'校园墙',title:'【墙君代发】图书馆三楼靠窗那个女生，每天都有人给她带奶茶',author:'wall',heat:58,floors:[{u:'wall',t:'匿名投稿：汉语言的，长头发，挺好看。每天下午都有不同的人送奶茶过去，人家有本事。'},{u:'n9',t:'我知道是谁了'},{u:'n21',t:'长得一般啊'},{u:'mao',t:'女生长得好看就是方便'},{u:'n17',t:'送奶茶的不是她室友吗……',dim:1}]},
 {id:'g2',day:1,bar:'校园墙',title:'【墙君代发】有没有人觉得，被人吊着真的很难受',author:'wall',heat:44,floors:[{u:'wall',t:'匿名投稿（11月28日）：喜欢一个人三个月，她什么都收，就是不给答案。'},{u:'dz',t:'兄弟我懂，太懂了'},{u:'n13',t:'抱抱楼主'},{u:'kevin',t:'这种女生就是养鱼，早点跑'},{u:'n8',t:'也许她说过不喜欢，是你没听进去？',dim:1}]},
 {id:'g3',day:1,bar:'校园墙',title:'【八卦】听说有个男生给女生送了峡谷之巅限定皮肤，488点券',author:'n12',heat:39,floors:[{u:'n12',t:'这年头还有这么痴情的？'},{u:'n9',t:'女的收了吗'},{u:'mao',t:'肯定收了啊，谁不收'},{u:'n25',t:'战绩页能看到礼物记录……',dim:1}]},
 {id:'g4',day:1,bar:'校园墙',title:'【八卦】银杏社是不是有人在谈恋爱？最近两个女生天天一起',author:'n20',heat:21,floors:[{u:'n20',t:'图书馆、食堂、喂猫，形影不离'},{u:'n6',t:'女生一起不是很正常吗'},{u:'n9',t:'闺蜜吧，想多了'},{u:'n20',t:'……也是'}]},
 {id:'g5',day:1,bar:'校园墙',title:'【墙君代发】捞一个峡谷之巅星耀的小姐姐，听说是汉语言的',author:'wall',heat:27,floors:[{u:'wall',t:'想找她双排！'},{u:'n18',t:'她有固定双排了，那个男生追她好久了'},{u:'n25',t:'人家俩配合挺好的，别插一脚了'}]},
 {id:'g6',day:1,bar:'校园墙',title:'【吐槽】有些女生收了礼物就装不熟，真的会谢',author:'n14',heat:33,floors:[{u:'n14',t:'不点名，懂的都懂'},{u:'zy',t:'+1'},{u:'n4',t:'男生送之前问过人家要不要吗',dim:1},{u:'n14',t:'楼上急了'}]},
);

/* ---------- 4. the skin gift: truth on the stats page (clue c18) ---------- */
const _st=STATS;STATS=function(){const o=_st();o.html=o.html.replace(/<\/div>$/,`<div style="margin-top:14px;border-top:1px solid #2a3a5a;padding-top:10px"><b style="color:#ffd36b">礼物记录</b>
 <table class="tl" style="margin-top:6px;color:#dfe8ff"><tr><td style="border-color:#2a3a5a">11-19</td><td style="border-color:#2a3a5a">屿你同行 → momo今天也要加油</td><td style="border-color:#2a3a5a">限定皮肤「星河」×1（488点券）</td><td style="border-color:#2a3a5a;color:#ff8a8a">已退回 · 11-21</td></tr>
 <tr><td style="border-color:#2a3a5a">10-02</td><td style="border-color:#2a3a5a">屿你同行 → momo今天也要加油</td><td style="border-color:#2a3a5a">回城特效×1（60点券）</td><td style="border-color:#2a3a5a;color:#ff8a8a">已退回 · 10-02</td></tr></table>
 <p>${GAME.pinBtn('gift','礼物记录：江屿送的限定皮肤，momo在两天后退回了','峡谷之巅战绩查询 · 礼物记录','c18')}</p></div></div>`);return o};

/* ---------- 5. 阿梨: the other half of the heart ---------- */
DB.users.ali.av='av_pear';if(DB.users.ali2)DB.users.ali2.av='av_pear';
DB.spaces.ali.talks.unshift(
 {day:1,date:'10月8日',t:'请某人喝了奶茶。她说抹茶的太甜，最后还是喝完了。',img:'g_milktea',clue:'c22',pin:'阿梨10月8日：请"某人"喝了奶茶（两杯，抹茶那杯）——和momo相册里「谢谢请奶茶的人」是同一张'},
 {day:1,date:'9月12日',t:'换了新头像～另一半在某人那里 🍐',img:'av_pear',clue:'c20',pin:'阿梨的头像：半颗心 + 梨子，「另一半在某人那里」'});
DB.spaces.ali.talks.push({day:4,date:'12月4日 23:00',t:'她不是不想解释。'},{day:5,date:'12月5日 23:30',t:'有些话，她这辈子都不一定能说出口。<br>可是我知道。'});
DB.tc.ali.school='湖畔大学 · 汉语言 2023级 · 银杏社 · ♀';DB.tc.ali.photo='g_ginkgo';
DB.tc.ali.feed.unshift({day:1,date:'9月1日',t:'性别：女　｜　感情状态：保密',clue:'c21'});
const _qs2=QZ.simple.bind(QZ);QZ.simple=function(uid,tab){const o=_qs2(uid,tab);if(uid!=='ali'||!o.html)return o;
 o.html+=`<div style="padding:0 16px 16px">${DB.spaces.ali.talks.filter(t=>t.pin&&t.day<=GAME.day).map(t=>GAME.pinBtn('ali-'+t.clue,t.pin,'梨子罐头 · 阿梨的空间',t.clue)).join(' ')}</div>`;return o};

/* ---------- 6. day 3 rumor: 「她早就有人了」 ---------- */
const LEAK=`<div class="shot" style="max-width:320px;background:#fff"><img src="${IMG('pair_avatar')}" style="width:100%" alt=""><div style="font-size:11px;color:#888;text-align:center">↑ 她的啾啾好友「梨」用的是情侣头像</div><div class="bub">晚安宝贝</div><div class="bub me">晚安🍐</div><div style="font-size:11px;color:#888;text-align:center">02:13 · 每天都聊到这个点</div></div>`;
DB.threads.push({id:'liang',day:3,bar:'湖畔大学',title:'【实锤】她早就有人了！每晚聊到两点，情侣头像，对方ID叫「梨」',author:'dz',heat:150,jing:1,floors:[
 {u:'dz',t:'兄弟们，我说她吊着阿屿，你们不信。这是她和「梨」的聊天，情侣头像，天天晚安宝贝。<br>她早就有人了，阿屿就是个备胎。'+LEAK,pinText:'大壮曝光：momo的情侣头像，另一半是「梨」，一颗梨子'},
 {u:'zy',t:'所以江屿是备胎？？'},{u:'mao',t:'脚踏两条船实锤'},{u:'kevin',t:'看吧，我早说过这种女生在乎的是什么'},{u:'n9',t:'「梨」是谁啊，扒出来'},
 {u:'lin',t:'情侣头像不一定是男朋友吧……',dim:1},{u:'n20',t:'梨子头像……好像在哪见过',dim:1},{u:'n9',t:'楼上说清楚'},{u:'n20',t:'算了，不说了。',dim:1}]});
DB.jz.hot[3].splice(2,0,['#985女生脚踏两条船#','4800万','re']);
DB.jz.posts.push({id:'liang_j',day:3,u:'dz',hm:'18:30',t:'她早就有人了，每晚聊到两点，情侣头像。阿屿只是个备胎。 #985女生脚踏两条船#',img:'pair_avatar',tags:['#985女生脚踏两条船#'],rp:30000,cm:22000,lk:190000,comments:[['zy','渣女实锤',60000],['mao','心疼阿屿x2',41000],['n9','人肉「梨」！！',20000],['n20','梨子头像……',2,null,1]]});
DB.search.push({from:3,kw:['梨','情侣头像','脚踏两条船','备胎'],res:[{t:'【实锤】她早就有人了！每晚聊到两点，情侣头像',u:'bbs.huisheng.com',go:'t:liang:1',d:'回声吧 · 精品'},{t:'梨子罐头 [啾啾空间]',u:'user.jiujiu.com/ali',go:'qz:ali:home',d:'银杏社 · 摄影'}]});

/* ---------- 7. recon + hints for the new clues ---------- */
DB.recon.push(
 {need:['c18'],zh:'江屿送的限定皮肤，momo两天后就退回了。',en:'She returned his gift skin two days later.'},
 {need:['c22'],zh:'momo相册里「谢谢请奶茶的人」，那两杯奶茶是阿梨请的。',en:'The milk tea in her album was bought by Ali.'},
 {need:['c20','c21'],zh:'「梨」是阿梨，一个女生。momo拒绝江屿，是因为她有女朋友。她一直没有说——说出来，就要出柜。',en:'"Pear" is Ali, a girl. momo turned him down because she has a girlfriend. She never said so — saying it would mean coming out.'},
 {need:['c5','c17'],zh:'录音里那句"反正他愿意送"，原话是她日记里转述江屿的话，被AI改成了她的口吻。',en:'The "recording" twisted a line from her diary that he had said.'});
Object.assign(HINTS,{c5:[1,'momo有一篇日志上锁了，但标题你看得到。把标题拿去寻寻搜一搜？','One diary entry is locked, but you can see its title. Search it.']});
})();
