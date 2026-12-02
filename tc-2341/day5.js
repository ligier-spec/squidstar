/* ===== Day 5 · 12月5日 · 遗忘 ===== */
DB.news[5]=[['某顶流宣布分手，叽喳一度崩溃','A top celebrity announces a breakup; Jizha crashes'],['2026年度十大网络反转事件盘点','Top 10 plot twists of 2026'],['期末考试进入第二周','Finals enter week two'],['寒潮持续，注意保暖','Cold wave continues']];

Object.assign(DB.users,{cat:{n:'图书馆门口的胖橘',av:'av_g3',sig:''}});
DB.chats.momo.status=d=>d===5?(GAME.flags.m5on?'online':'offline'):d===1?(GAME.flags.m2341?'away':'online'):d===2?'away':d===4?'online':'offline';

/* ---------- 回声吧 ---------- */
DB.threads.push(
 {id:'top10',day:5,bar:'湖畔大学',title:'【回声日报】2026年度十大反转事件，你被哪一个骗了？',author:'hsrb',heat:90,jing:1,floors:[
  {u:'hsrb',t:'1. 某顶流"官宣即分手"<br>2. 网红餐厅"预制菜"风波<br>3. "外卖小哥救人"视频摆拍<br>4. 某综艺选手退赛<br>5. 学术造假"清白"反转<br>6. 寻狗启事真相<br><b>7. 985女大学生"捞女"事件（反转5次）</b><br>8. 某品牌"翻车"道歉<br>9. 小区业主群风波<br>10. "最美志愿者"人设崩塌',pinText:'回声日报年度盘点：momo的事排第7'},
  {u:'n9',t:'第7个是什么来着？'},{u:'n21',t:'好像是一个女生……记不太清了'},{u:'zy',t:'第一个才是真的离谱'},{u:'n13',t:'第7那个女生后来怎么样了？'},{u:'hsrb',t:'下一期：2027年你最期待的瓜'}]},
 {id:'notme',day:5,bar:'湖畔大学',title:'我不是那个momo',author:'om',heat:2,floors:[
  {u:'om',t:'我是财经学院的。我叫momo，但我不是那个momo。<br>这两天有人来宿舍楼下找我，有人给我打电话。我从来没有见过江屿。<br>我只是想考研。',pinText:'另一个momo：「我不是那个momo」'},{u:'n17',t:'抱抱'}],likes:3},
 {id:'cat5',day:5,bar:'湖畔大学',title:'图书馆门口的胖橘这两天一直蹲在那，是在等人吗',author:'n20',heat:15,floors:[
  {u:'n20',t:'以前每天晚上都有个女生来喂它火腿肠。这几天没见到了。',img:'orange_cat_night'},{u:'n6',t:'可能期末太忙了吧'},{u:'n11',t:'我明天带点吃的'},{u:'n20',t:'它还在那等'}]},
 {id:'d5a',day:5,bar:'湖畔大学',title:'顶流分手了！！！！我不信！！！',author:'n13',heat:200,floors:[{u:'n13',t:'我哭了'},{u:'zy',t:'早就看出来了'},{u:'n9',t:'吃瓜吃瓜'},{u:'mao',t:'男的肯定出轨了'}]},
 {id:'d5b',day:5,bar:'湖畔大学',title:'现代汉语考完了，感觉要挂',author:'n3',heat:40,floors:[{u:'n3',t:'最后一题是什么鬼'},{u:'tao',t:'同挂'},{u:'n11',t:'林沫今天没来考试？'},{u:'n3',t:'不知道，没注意'}]},
 {id:'d5c',day:5,bar:'峡谷之巅',title:'今晚开黑有人吗',author:'dz',heat:20,floors:[{u:'dz',t:'阿屿也在，速来'},{u:'jy',t:'来'},{u:'n18',t:'？他不是……算了，来了'}]},
);
['wall1','hs_bbs','full','gua','room','hosp','xinxu'].forEach(id=>{const t=T(id);if(!t)return;const fl=t.floors;const g=t.floorsFn||(()=>fl);t.floors=undefined;t.floorsFn=()=>{const f=g().slice();if(GAME.day>=5)f.push({u:nu(id.length*7),t:['这帖还有人吗','挖坟','2026年最后的瓜，打卡','这是哪年的事来着'][id.length%4]});return f}});

/* ---------- 叽喳 ---------- */
DB.jz.hot[5]=[['#某顶流分手#','12亿','bao'],['#叽喳崩了#','3.3亿','bao'],['#顶流分手原因#','2.1亿','re'],['#2026年度十大反转#','8800万','re'],['#期末周#','700万',''],['#寒潮#','600万',''],['#考研倒计时#','510万','xin'],['#猫咪在等谁#','12万','xin'],['#四六级#','300万',''],['#冬季养生#','90万','']];
DB.jz.posts.push(
 {id:'star5',day:5,u:'n13',hm:'00:12',t:'分手了？？？？我不活了 #某顶流分手#',tags:['#某顶流分手#'],rp:300000,cm:900000,lk:5000000},
 {id:'zy5',day:5,u:'zy',hm:'09:00',t:'顶流分手，男方肯定有问题！！ #某顶流分手#',tags:['#某顶流分手#'],via:'回声日报运营后台',rp:9000,cm:3000,lk:60000},
 {id:'hs5',day:5,u:'hsrb',hm:'20:00',t:'【年终盘点】2026年度十大反转事件，你被哪一个骗了？第7个太离谱 #2026年度十大反转#',tags:['#2026年度十大反转#'],rp:20000,cm:9000,lk:100000,comments:[['n9','第7个是谁来着',2000],['n21','忘了',1000]]},
 {id:'om5',day:5,u:'om',hm:'22:40',t:'我不是那个momo。我是财经学院的，我从来不认识江屿。请不要再来找我了。',tags:[],rp:0,cm:1,lk:3,comments:[['n17','抱抱',1]]},
 {id:'cat5j',day:5,u:'n20',hm:'21:30',t:'图书馆门口的胖橘这两天一直蹲着，好像在等谁 #猫咪在等谁#',img:'orange_cat_night',tags:['#猫咪在等谁#'],rp:30,cm:12,lk:480},
);

/* ---------- elsewhere ---------- */
DB.qz.talk[5]='';DB.qz.visitors[5]=['me'];DB.qz.views[5]='1';
DB.tc.jy.feed.push({day:5,date:'12月5日 23:02',t:'冬天第二场雪。',img:'jiangyu_cat',cmts:[['小鹿','好可爱的猫猫'],['壮壮','阿屿今晚开黑？']]});DB.tc.jy.status[5]='冬天第二场雪 ❄';
DB.search.push(
 {from:5,kw:['985','捞女','白嫖','momo事件'],res:[{t:'2026年度十大反转事件 - 回声日报',u:'bbs.huisheng.com',go:'t:top10:1',d:'第7：985女大学生"捞女"事件（反转5次）'}]},
 {from:5,kw:['我不是那个momo','momo_0802'],res:[{t:'我不是那个momo_湖畔大学吧',u:'bbs.huisheng.com',go:'t:notme:1',d:'回声吧 · 回复 1'}]},
 {from:5,kw:['猫','胖橘','橘猫'],res:[{t:'图书馆门口的胖橘这两天一直蹲在那，是在等人吗',u:'bbs.huisheng.com',go:'t:cat5:1',d:'回声吧'}]},
);

/* ---------- endings ---------- */
const TRUE_CLUES=['c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12','c13','c14','c15','c16','c17'];
function ENDING(){const F=GAME.flags;const found=GAME.cluesFound();const n=TRUE_CLUES.filter(c=>found.has(c)).length;
 const stats=`你点了 ${GAME.likes.size} 个赞 · 转发了 ${(GAME.reposts||0)} 次 · 截了 ${GAME.shots.length} 张图 · 找到 ${n} / 17 条真线索`;
 let k='watch';
 if(F.d4_leak)k='leak';else if(n>=10&&F.d4_star1&&F.d4_star2&&F.d4_star3)k='true';else if(F.d4_post&&!F.d4_star1)k='said';else if(n>=10&&!F.d4_star1&&!F.d4_post)k='know';
 else if(F.d4_post)k='said';
 const E={
  true:['形象','空掉的形象框里，亮起一个很小的像素小人。<br>她冲你挥了一下手。签名改成了「谢谢你」。<br><span style="opacity:.7">网络什么都没有改变。但她不是一个人。</span><br><span style="opacity:.5;font-size:14px">同一时间，阿梨的签名也改了：「她今天吃饭了。」</span>','Somewhere in the empty frame, a tiny figure waves at you. Her signature now reads "thank you." Nothing online changed. But she wasn\'t alone.'],
  said:['说出口的人','你说了。<br>只有 12 个人看见。','You said it. Only 12 people saw.'],
  know:['知情者','你知道真相。<br>你一句话都没说。','You knew the truth. You didn\'t say a word.'],
  leak:['截图','回声吧出现了一个新帖：「独家：momo私聊曝光」。<br>截图里的那个对话框，是你的。','A new post appears: "Exclusive: momo\'s private messages." The chat window in the screenshot is yours.'],
  watch:['围观者','你从来没有写过一个字。','You never wrote a single word.']}[k];
 const frame=k==='true'?`<div class="endfig">${px(DOLL,PAL.momo1)}</div>`:'<div style="color:#777;font-size:12px">该用户形象已过期</div>';
 document.querySelectorAll('.win').forEach(w=>w.remove());GAME.timers.forEach(t=>{clearInterval(t);clearTimeout(t)});
 const o=document.createElement('div');o.id='ending';o.innerHTML=`<style>#ending{position:fixed;inset:0;z-index:99999;background:#0b0b0d;color:#ddd;display:grid;place-items:center;text-align:center;font-family:"Microsoft YaHei",sans-serif;animation:endin 3s}
 @keyframes endin{from{opacity:0}to{opacity:1}}#ending .box{width:140px;height:170px;border:1px dashed #555;margin:0 auto 24px;display:grid;place-items:center;background:#141418}
 #ending .endfig{width:46px;height:56px;animation:wave 1.2s ease-in-out infinite;transform-origin:50% 100%}#ending .endfig>*{width:100%!important;height:100%!important}@keyframes wave{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
 #ending h2{font-weight:400;letter-spacing:8px;margin:0 0 18px;color:#fff}#ending p{line-height:2;font-size:17px;margin:0 0 18px}#ending small{color:#666;display:block;margin-top:6px}</style>
 <div style="max-width:560px;padding:20px"><div style="color:#666;font-size:12px;margin-bottom:8px">momo今天也要加油${k==='true'?' · 谢谢你':''}</div><div class="box">${frame}</div>
 <h2>结局 · ${E[0]}</h2><p>${E[1]}</p><p class="en" style="font-size:13px;color:#888">${E[2]}</p>
 <div style="color:#888;font-size:13px">浏览过本条的用户：1</div><small>${stats}</small>
 <div style="margin-top:30px"><button onclick="location.reload()" style="background:none;border:1px solid #555;color:#aaa;padding:6px 18px;cursor:pointer">重新开机</button></div>
 <small style="margin-top:24px">热评 Top Comment · 怪物不是天生的，是被转发、点赞和围观出来的。</small></div>`;document.body.appendChild(o)}
const _sd=GAME.startDay.bind(GAME);GAME.startDay=function(d){if(d>=6)return ENDING();return _sd(d)};

GAME.days[5]={date:'12月5日 星期六 · 晚上',dateEn:'December 5, Saturday night',
 start(){const Tm=(ms,f)=>GAME.timers.push(setTimeout(f,ms));DB.users.momo.sig='';DB.chats.momo.sigs[5]=' ';
  Tm(6000,()=>APPS.push('tao',[['them','顶流分手了！！！！！！'],['them','叽喳都崩了哈哈哈哈'],['them','对了你明天要不要一起去吃火锅']],true));
  Tm(30000,()=>APPS.push('cls',[['g','bz','下周一考古代汉语，别忘了'],['g','n9','求重点'],['g','n21','顶流那个事你们看了吗'],['g','n13','看了看了'],['sys','群里没有人再提起她。']],true));
  Tm(55000,()=>APPS.push('lin',[['them','她今天没来考试。'],['them','阿梨说她回家了'],['them','大家好像都忘了']],true));
  if(GAME.flags.d4_star1)Tm(80000,()=>{GAME.flags.m5on=true;APPS.refresh('jj');GAME.balloon('啾啾','<b style="display:inline">momo今天也要加油</b> 的头像亮了一下。',6000);
   APPS.push('momo',[['sys','（她没有发消息。）'],['choose',[['发一句「我还在。」','d5_here',[['me','我还在。'],['wait',3000],['sys','对方正在输入…'],['wait',2500],['them','嗯。']]],['（不发）','d5_none',[['sys','你看着她的头像。']]]]]],true);
   Tm(12000,()=>{GAME.flags.m5on=false;APPS.refresh('jj')})});
  Tm(100000,()=>APPS.push('sec',[['them','今天是本周最后一天。'],['them','关闭计算机后，这一周就结束了。']],true));
 },
 at2341(){for(let i=GAME.shots.length;i<99;i++)GAME.shots.push({name:'IMG_2341_'+String(i).padStart(3,'0')+'.jpg',img:'momo_face_closeup'});
  GAME.shots.push({name:'IMG_2341_100_小透明ゝ.jpg',img:'shot_mychat'});APPS.refresh('shots');
  GAME.balloon('我的截图','共 100 张。<br><span style="color:#888">第 100 张是你自己的聊天窗口。</span>',8000)}
};
