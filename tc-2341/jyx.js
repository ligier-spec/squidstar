/* ===== 江屿 is your friend too · real hospital · sexual rumors ===== */
(()=>{
/* ---------- you and 江屿: he carried you in games ---------- */
DB.chats.jy={group:'我的好友',who:'jy',status:d=>d===4?'offline':'online',doll:()=>QQX('jy')};
const _game=APPS.game;APPS.game=function(){_game.call(this);const b=GAME.body('game');if(!b)return;
 b.querySelector('div').insertAdjacentHTML('beforeend',`<div style="color:#ffd36b;margin:12px 0 4px">成长记录</div><div style="font-size:12px;line-height:1.8">10-03 屿你同行 邀请你组队（第 1 次）<br>10-03 ~ 10-15 和 屿你同行 双排 37 局，胜率 76%<br>10-15 你升到了 <b style="color:#ffd36b">白银 III</b>（「谢谢屿哥带飞！！」）<br>11-29 屿你同行 送你：回城特效「流星」×1 <span style="color:#3c3">已领取</span></div>`)};
DB.spaces.me.talks.push({day:1,date:'10月15日',t:'终于白银了！！！谢谢屿哥带飞 🎮 下次请你喝奶茶'});
/* 江屿 writes to you */
const _d1=GAME.days[1].start;GAME.days[1].start=function(){_d1();GAME.timers.push(setTimeout(()=>APPS.push('jy',[
 ['them','在吗'],['them','你应该看到墙上那个帖子了吧'],['them','……是我发的。没想到会有这么多人看'],['them','你跟她一个班，你觉得我是不是哪里做错了？我真的想不明白'],
 ['choose',[['「我帮你问问她」','d1_jy_help',[['me','我帮你问问她吧'],['them','谢谢你，真的'],['them','你人真好，跟她说……算了，什么都别说']]],
  ['「这是你们俩的事」','d1_jy_neutral',[['me','这是你们俩的事，我不太好说'],['them','嗯，也是'],['them','打扰了']]],
  ['「那你为什么要发到墙上？」','d1_jy_why',[['me','那你为什么要发到墙上？'],['wait',3000],['them','……'],['them','我只是太难受了。我没想让任何人骂她'],['them','墙君说会匿名的']]]]]]),26000))};
const _d2=GAME.days[2].start;GAME.days[2].start=function(){_d2();GAME.timers.push(setTimeout(()=>APPS.push('jy',[['them','事情好像闹大了'],['them','我没想到营销号会转'],['them','你别信他们说的那些，她不是那样的人'],['them','……但我也不知道她到底是什么样的人了']]),50000))};

/* ---------- day 4: it's real — alcohol poisoning, then the sister's post ---------- */
Object.assign(DB.users,{jsis:{n:'江屿的姐姐',av:'av_g11',sig:'',sigl:''}});
Object.assign(DB.jz.users,{jsis:{vt:'',fans:'2.3万（一夜之间）',reg:'2026年12月4日（今天）'}});
const h=T('hosp');h.title='【兄弟们】阿屿进医院了，酒精中毒。她满意了吗？';
const FL=[{u:'dz',t:'昨晚阿屿酒精中毒，被我们送去急诊，洗了胃。<br>我不想多说什么。那个女的满意了吗？你们满意了吗？',pinText:'大壮：「阿屿酒精中毒进了急诊」'},
 {u:'zy',t:'逼到喝进医院……'},{u:'mao',t:'这跟胖猫有什么区别？'},{u:'n9',t:'心疼阿屿，网暴真可怕'},{u:'kevin',t:'女生的眼泪是武器，男生只能喝酒'},
 {u:'n18',t:'哪个医院？我们去看他'},{u:'dz',t:'别问了，他不想见人'},{u:'n25',t:'昨晚不是你生日局吗……',dim:1},{u:'dz',t:'楼上什么意思？？'}];h.floors=undefined;h.floorsFn=()=>FL;
DB.tc.dz.feed.push({day:3,date:'12月3日 23:40',t:'生日局！！喝趴了三个，阿屿最惨哈哈哈哈，兄弟们够意思 🍻',img:'g_ktv',clue:'c23',cmts:[['小周','壮哥生日快乐！！'],['王浩','阿屿还好吧？？'],['张壮壮','没事，吐完就好了']]});
DB.tc.jy.feed.push({day:4,date:'12月4日 09:12',t:'出院了，没事，昨晚喝多了。谢谢壮哥他们。大家别担心。',cmts:[['壮壮','好好休息'],['小鹿','吓死我了']]});
DB.jz.posts.push({id:'sis4',day:4,u:'jsis',hm:'14:30',t:'我是江屿的姐姐。<br>我弟弟从小就善良，小区的流浪猫都是他在喂。他为了那个女生付出了三个月，奶茶、礼物、带她打游戏。<br>昨天晚上，他一个人喝到酒精中毒，被送进急诊，现在还躺在医院里。<br>她连一句话都没有。<br>我不求什么，我只想问一句：你的心是什么做的？ #江屿姐姐发声#',img:'jiangyu_grandma_cooking',tags:['#江屿姐姐发声#','#江屿住院#'],rp:180000,cm:96000,lk:1200000,
 comments:[['zy','看哭了，姐姐抱抱',300000],['mao','她必须道歉！！',210000],['kv','这就是现实版胖猫',150000],['n13','我妈问我是不是我们学校的',40000],['lzk','不站队，但他喝酒是自己喝的吧',9000],['n25','他早上就出院了，同窗网写着呢',6,'c13',1]],pinText:'江屿姐姐长文：「他为了她喝到酒精中毒，现在还躺在医院里」'});
DB.jz.hot[4].unshift(['#江屿姐姐发声#','5.2亿','bao']);
DB.recon=DB.recon.filter(r=>!(r.need.length===1&&r.need[0]==='c13'));
DB.recon.push({need:['c13'],zh:'江屿确实酒精中毒进了急诊，但第二天早上就出院了。姐姐发长文说"还躺在医院里"时，他已经在打游戏了。',en:'He really was in the ER, but was discharged the next morning — and gaming by the time his sister posted.'},
 {need:['c23'],zh:'他那晚喝醉，是在大壮的生日局上，和momo无关。',en:'He got drunk at Dazhuang\'s birthday party — nothing to do with momo.'});
/* 江屿 asks you to vouch */
const _d4=GAME.days[4].start;GAME.days[4].start=function(){_d4();GAME.timers.push(setTimeout(()=>APPS.push('jy',[['them','我出院了。没事'],['them','我姐发了那个……我没让她发'],['them','但是现在大家都在说我是装的'],['them','你能不能在吧里帮我说一句？就说你认识我，我不是那种人。你知道的，我带你打了那么多局'],
 ['choose',[['「好，我帮你说」','d4_jy_vouch',[['me','好，我帮你说'],['fn',()=>{FL.push({u:'me',t:'我认识他，一起打过很多次游戏，他人真的很好，不是会装的人。'},{u:'zy',t:'同学作证了，还有什么好说的'},{u:'mao',t:'所以那个女的就是……'})}],['sys','你在回声吧回复了一条。三分钟后，它被顶到了二楼。'],['them','谢谢兄弟']]],
  ['「我不想站队」','d4_jy_no',[['me','我不想站队，对不起'],['them','……行'],['them','我以为我们是朋友']]],
  ['「你先把那条投稿删了吧」','d4_jy_delete',[['me','你先把墙上那条投稿删了吧'],['wait',3500],['them','删了有用吗'],['them','……我试试'],['sys','屿你同行 已离线。']]]]]]),40000))};

/* ---------- day 2: 黄谣 ---------- */
Object.assign(DB.users,{qt:{n:'酒店前台小姐姐',av:'av_g16',sig:'',sigl:'爆料请私信'}});
const ROOM=`<div class="shot" style="max-width:340px;background:#fff;font-size:12px"><div style="text-align:center;font-weight:700">XX快捷酒店 · 入住记录（部分）</div><table style="width:100%;border-collapse:collapse;margin-top:4px">
 ${[['11-06','林*','2208','双人'],['11-07','林*','1103','双人'],['11-14','林*','2208','双人'],['11-22','林*','0815','双人']].map(r=>`<tr>${r.map(c=>`<td style="border:1px solid #ccc;padding:2px 4px">${c}</td>`).join('')}</tr>`).join('')}</table><div style="color:#999;font-size:10px;margin-top:4px">*已打码 · 身份证号码已隐藏</div></div>`;
DB.threads.push({id:'hotel',day:2,bar:'湖畔大学',title:'【爆料】酒店前台：她每周都来，每次跟的人不一样',author:'qt',heat:130,floors:[
 {u:'qt',t:'我在学校附近的酒店做前台兼职，一眼就认出来了。截个记录给你们看，我只能说这么多。'+ROOM,pinText:'「酒店前台」晒出的入住记录：11-06、11-07、11-14、11-22，「林*」'},
 {u:'zy',t:'难怪……'},{u:'mao',t:'原来是这种人'},{u:'n9',t:'每周都来？？'},{u:'n14',t:'怪不得穿那么短'},{u:'kevin',t:'我就说，这种女生的选择从来不是感情'},
 {u:'n21',t:'有没有照片'},{u:'n4',t:'私信发你了'},
 {u:'lin',t:'酒店会把客人记录发出来？这本身就是违法的吧',dim:1},{u:'n17',t:'11月6号不是银杏社秋游吗？合照上就有她……',dim:1,pinText:'有人指出：11月6日是银杏社秋游，合照上有她',clue:'c24'},{u:'qt',t:'信不信随你们'}]});
DB.jz.hot[2].splice(2,0,['#985女大学生开房记录#','3900万','xin']);
DB.jz.posts.push({id:'hotel_j',day:2,u:'qt',hm:'20:40',t:'我在酒店前台见过她，每次跟的人都不一样。记录在回声吧，懂的都懂。 #985女大学生开房记录#',tags:['#985女大学生开房记录#','#985女大学生白嫖三个月#'],rp:22000,cm:19000,lk:88000,
 comments:[['zy','难怪',30000],['mao','女生自爱一点吧',22000],['n14','评论区有没有原图',9000],['n9','私信我',4000],['lin','这是犯法的，你们不怕吗',3,null,1]]});
DB.search.push({from:2,kw:['开房','酒店','前台'],res:[{t:'【爆料】酒店前台：她每周都来，每次跟的人不一样',u:'bbs.huisheng.com',go:'t:hotel:1',d:'回声吧'}]},
 {from:4,kw:['姐姐','江屿姐姐','酒精中毒','急诊'],res:[{t:'江屿的姐姐的叽喳',u:'jizha.com/u/jsis',go:'jz:u:jsis',d:'注册时间：今天'},{t:'江屿 - 同窗网',u:'tongchuang.com',go:'tc:jy',d:'12月4日 09:12：出院了，没事'}]},
 {from:3,kw:['大壮','壮壮','生日'],res:[{t:'张壮壮 - 同窗网',u:'tongchuang.com',go:'tc:dz',d:'12月3日：生日局！！喝趴了三个'}]});
DB.recon.push({need:['c24'],zh:'"开房记录"是假的：11月6日她在银杏社秋游，11月7日爸爸接她回家。',en:'The "hotel records" are fake: she was on the club outing on Nov 6 and home with her dad on Nov 7.'});
/* KTV photo belongs to the club now; tao goes for barbecue */
DB.spaces.ali.talks.push({day:1,date:'11月15日',t:'社团K歌！某人唱跑调了还不承认 🎤',img:'g_ktv'});
const tz=DB.spaces.tao.talks.find(t=>t.img==='g_ktv');if(tz){tz.img='g_bbq';tz.t='考完一门先烧烤！！';}
const tf=(DB.tc.tao.feed||[]).find(f=>f.img==='g_ktv');if(tf){tf.img='g_bbq';tf.t='考完一门先烧烤！';}

/* ---------- hints + ending line ---------- */
Object.assign(HINTS,{c13:[4,'江屿真的进了医院。可是他什么时候出的院？看看他自己的同窗网。','He really went to the ER. When did he leave? Check his own profile.']});
const _e3=ENDING;ENDING=function(){_e3();const o=document.getElementById('ending');if(!o)return;
 if(GAME.flags.d4_jy_vouch)o.querySelector('h2').insertAdjacentHTML('afterend','<p style="color:#a88;font-size:14px;margin:-6px 0 14px">你在吧里为他作了证。那一层，被顶到了二楼。</p>')};
})();
