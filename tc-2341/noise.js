/* ===== everyday noise with pictures — so not only the main cast has photos ===== */
(()=>{
const setImg=(sp,match,img)=>{const s=DB.spaces[sp];const t=s&&s.talks.find(x=>String(x.t).includes(match));if(t)t.img=img};
setImg('tang','烧烤到了','ss_waimai');setImg('me','期末周第一天','meme_cry');setImg('bz','期末加油','ss_exam');setImg('yu','早八人','ss_weather');
DB.spaces.tao.talks.push({day:2,ord:3,t:'今日份吃瓜 🍉',img:'meme_melon',cm:[['tang','你每天都在吃']]});
DB.spaces.tang.talks.push({day:3,ord:2,t:'今天走了312步，倒数第一，期末周就是这么躺平',img:'ss_steps',cm:[['yu','第一名那个人是不是不睡觉，你是不是没下床']]});
DB.spaces.yu.talks.push({day:4,ord:2,t:'笔记借给需要的人，别谢，谢就请我喝奶茶',img:'ss_notes'});
DB.spaces.me.talks.push({day:3,date:'12月3日',t:'双十二还没到，购物车先满了',img:'ss_cart'});
DB.spaces.bz.talks.push({day:5,ord:1,t:'古代汉语周一考，大家别忘了！！',img:'ss_exam'});
const fix=(id,img)=>{const p=DB.jz.posts.find(x=>x.id===id);if(p&&!p.img)p.img=img};
fix('n1p','meme_cry');fix('n4p','ss_notes');fix('n3p','ss_weather');

DB.threads.push(
 {id:'nz1',day:1,bar:'湖畔大学',title:'【晒】今晚的麻辣烫，老街那家真的绝',author:'n3',heat:26,floors:[{u:'n3',t:'送了四十分钟，但是值得',img:'ss_waimai'},{u:'n11',t:'不要香菜，懂你'},{u:'n6',t:'满20减5才是精髓'},{u:'n19',t:'深夜放毒，举报了'}]},
 {id:'nz2',day:1,bar:'湖畔大学',title:'期末考试安排出来了！！汉语言的进',author:'bz',heat:44,top:1,floors:[{u:'bz',t:'教务系统截图，大家自己核对一下考场',img:'ss_exam'},{u:'tao',t:'现代汉语就在后天？？'},{u:'n2',t:'古汉在周一，还有救'},{u:'n17',t:'谢谢班长'}]},
 {id:'nz3',day:1,bar:'峡谷之巅',title:'今天五连胜，打野不带蓝也能MVP',author:'n18',heat:31,floors:[{u:'n18',t:'晒一下',img:'ss_game'},{u:'dz',t:'有点东西'},{u:'n25',t:'ID笑死，我是你爹'},{u:'n12',t:'求带'}]},
 {id:'nz4',day:2,bar:'湖畔大学',title:'零下三度，宿舍暖气什么时候来',author:'n11',heat:38,floors:[{u:'n11',t:'冻成狗',img:'ss_weather'},{u:'n3',t:'后勤说下周'},{u:'n20',t:'下雪了还是很好看的'}]},
 {id:'nz5',day:2,bar:'湖畔大学',title:'古汉笔记分享，字丑勿喷',author:'yu',heat:52,floors:[{u:'yu',t:'第七讲，老师说必考',img:'ss_notes'},{u:'n2',t:'救命恩人'},{u:'n13',t:'后面那句睡着了笑死'},{u:'tang',t:'已存'}]},
 {id:'nz6',day:3,bar:'湖畔大学',title:'晒晒你们双十二的购物车',author:'tang',heat:29,floors:[{u:'tang',t:'先放着，钱包不允许',img:'ss_cart'},{u:'n8',t:'考研政治那个我也买了'},{u:'n19',t:'暖手宝好可爱求链接'}]},
 {id:'nz7',day:3,bar:'表白',title:'一首歌单曲循环37遍是什么体验',author:'n19',heat:20,floors:[{u:'n19',t:'别问，问就是失恋',img:'ss_music'},{u:'n0',t:'抱抱'},{u:'n8',t:'下一首会更好'}]},
 {id:'nz8',day:4,bar:'湖畔大学',title:'今天两万步，只为了去图书馆打印',author:'n10',heat:24,floors:[{u:'n10',t:'第一名是我',img:'ss_steps'},{u:'n6',t:'卷王'},{u:'n3',t:'打印机又坏了吗'}]},
 {id:'nz9',day:4,bar:'湖畔大学',title:'期末周一天吃掉四十块，校园卡哭了',author:'n12',heat:18,floors:[{u:'n12',t:'超市那笔是零食，期末需要能量',img:'ss_card'},{u:'n2',t:'很正常'},{u:'n16',t:'我一天十块'}]},
 {id:'nz10',day:5,bar:'湖畔大学',title:'期末周表情包大赛，来斗图',author:'n13',heat:66,floors:[{u:'n13',t:'先来',img:'meme_cry'},{u:'tao',t:'接',img:'meme_melon'},{u:'n9',t:'哈哈哈哈哈哈'},{u:'n21',t:'我没话说',img:'meme_blank'},{u:'n13',t:'这张好适合这周'}]},
);
DB.jz.posts.push(
 {id:'nz_j1',day:2,u:'n3',hm:'22:10',t:'期末周的深夜麻辣烫，续命 #期末周#',img:'ss_waimai',tags:['#期末周#'],rp:5,cm:20,lk:310},
 {id:'nz_j2',day:3,u:'n18',hm:'23:00',t:'五连胜！！谁还敢说我菜 #峡谷之巅#',img:'ss_game',tags:[],rp:12,cm:30,lk:620},
 {id:'nz_j3',day:4,u:'n19',hm:'02:13',t:'单曲循环第37遍 #深夜emo#',img:'ss_music',tags:[],rp:3,cm:8,lk:120},
 {id:'nz_j4',day:5,u:'n10',hm:'21:00',t:'今日步数第一，奖励自己一杯奶茶 #期末周#',img:'ss_steps',tags:['#期末周#'],rp:1,cm:4,lk:66},
 {id:'nz_j5',day:5,u:'n2',hm:'20:40',t:'双十二倒计时 #寒潮#',img:'ss_cart',tags:['#寒潮#'],rp:2,cm:3,lk:40},
);
})();

/* ---------- real-looking everyday photos (AI, by 小鱿鱼) ---------- */
(()=>{
const sp=(id,o)=>{DB.spaces[id]=DB.spaces[id]||{title:U(id).n+'的空间',theme:'blue',talks:[]};DB.spaces[id].talks.push(o)};
sp('tang',{day:1,ord:6,t:'302宿舍期末前的最后一顿火锅！！考完再来',img:'g_hotpot',cm:[['tao','我的脸好大'],['yu','谁拍的，糊了']]});
sp('tao',{day:1,ord:2,t:'和闺蜜的日常 (｡･ω･｡)',img:'g_self2',cm:[['n13','好看！'],['tang','滤镜开太大了']]});
sp('yu',{day:2,ord:5,t:'下雪了，路灯下面好安静',img:'g_snow',cm:[['tang','文艺青年'],['tao','冷死了不想出门']]});
sp('me',{day:2,date:'12月2日',t:'今日份续命：凌晨一点的书桌',img:'g_desk'});
sp('bz',{day:3,ord:3,t:'图书馆三楼，没有一个空位',img:'g_library',cm:[['n2','占座的人能不能自觉一点']]});
sp('tang',{day:4,ord:3,t:'外卖挂门上了，舍友帮我拿一下谢谢！！',img:'g_takeout',cm:[['yu','拿了，你欠我一杯奶茶']]});
sp('yu',{day:5,ord:4,t:'银杏叶都落完了',img:'g_ginkgo'});
sp('tao',{day:5,ord:6,t:'KTV！！考完一门先嗨一下',img:'g_ktv',cm:[['tang','带我'],['me','……你下周还有三门']]});

DB.threads.push(
 {id:'ph1',day:1,bar:'湖畔大学',title:'二食堂今天的青椒肉丝，阿姨手抖了',author:'n12',heat:33,floors:[{u:'n12',t:'就这么一点肉',img:'g_canteen'},{u:'n3',t:'二食堂是这样的'},{u:'n6',t:'白菜倒是很多'},{u:'n11',t:'三食堂的阿姨不抖'}]},
 {id:'ph2',day:1,bar:'湖畔大学',title:'银杏大道今天美哭了，速去',author:'n20',heat:48,floors:[{u:'n20',t:'再过两天就落完了',img:'g_ginkgo'},{u:'n5',t:'银杏社的人应该都在拍吧'},{u:'n8',t:'下午去'}]},
 {id:'ph3',day:2,bar:'湖畔大学',title:'快递站已经堆成山了，双十二还没到',author:'n16',heat:41,floors:[{u:'n16',t:'找了二十分钟没找到我的',img:'g_parcels'},{u:'n2',t:'粉色那个是我的！！'},{u:'n9',t:'建议按楼号分'}]},
 {id:'ph4',day:2,bar:'湖畔大学',title:'晚上十点的操场，一个人都没有',author:'n10',heat:15,floors:[{u:'n10',t:'跑了五圈',img:'g_track'},{u:'n0',t:'太冷了吧'},{u:'n10',t:'跑起来就不冷了'}]},
 {id:'ph5',day:3,bar:'湖畔大学',title:'今晚篮球场三缺一，速来',author:'n18',heat:19,floors:[{u:'n18',t:'灯光球场',img:'g_bball'},{u:'n25',t:'期末周还打球？'},{u:'n18',t:'越是期末越要打'}]},
 {id:'ph6',day:3,bar:'湖畔大学',title:'凌晨一点的书桌，谁懂',author:'n2',heat:37,floors:[{u:'n2',t:'复习到怀疑人生',img:'g_desk'},{u:'n11',t:'荧光笔用完三支了'},{u:'n13',t:'台灯好看求链接'}]},
 {id:'ph7',day:4,bar:'湖畔大学',title:'谁捡到一本笔记本？上面全是现汉笔记',author:'n24',heat:14,floors:[{u:'n24',t:'拍了一页，认识字迹的同学来认领',img:'g_notes'},{u:'n3',t:'字好小'},{u:'n24',t:'放在图书馆前台了'}]},
 {id:'ph8',day:5,bar:'湖畔大学',title:'考完现汉，和室友在校门口合影留念',author:'n5',heat:22,floors:[{u:'n5',t:'活着出来了',img:'g_gate'},{u:'n20',t:'后面的门好有年代感'},{u:'n9',t:'恭喜'}]},
);
DB.jz.posts.push(
 {id:'ph_j1',day:2,u:'n21',hm:'19:30',t:'自拍一张，期末也要美美的 #期末周#',img:'g_self3',tags:['#期末周#'],rp:12,cm:40,lk:880},
 {id:'ph_j2',day:3,u:'n6',hm:'12:10',t:'食堂的面，还行 👍',img:'g_self4',tags:[],rp:0,cm:6,lk:31},
 {id:'ph_j3',day:4,u:'n11',hm:'22:30',t:'图书馆自拍，头发已经炸了 #期末周#',img:'g_self5',tags:['#期末周#'],rp:1,cm:9,lk:57},
 {id:'ph_j4',day:2,u:'n13',hm:'23:00',t:'剪了短发，有人说好看吗',img:'g_self1',tags:[],rp:2,cm:25,lk:410},
 {id:'ph_j5',day:5,u:'n20',hm:'21:20',t:'初雪的夜晚 #寒潮#',img:'g_snow',tags:['#寒潮#'],rp:30,cm:11,lk:960},
);
})();

/* ---------- second batch of photos ---------- */
(()=>{
const sp=(id,o)=>{DB.spaces[id]=DB.spaces[id]||{title:U(id).n+'的空间',theme:'blue',talks:[]};DB.spaces[id].talks.push(o)};
sp('tang',{day:2,ord:2,t:'阳台晾满了！！粉色袜子是谁的，认领一下',img:'g_balcony',cm:[['tao','我的我的'],['yu','你袜子比我衣服还多']]});
sp('yu',{day:3,ord:4,t:'下雨了。今天谁都不想出门。',img:'g_rain'});
sp('me',{day:4,date:'12月4日',t:'今晚的晚饭',img:'g_noodles'});
DB.threads.push(
 {id:'ph9',day:2,bar:'湖畔大学',title:'5号楼楼梯上蹲着一只黑白花小猫，谁家的',author:'n9',heat:21,floors:[{u:'n9',t:'一直盯着我看',img:'g_tuxcat'},{u:'n20',t:'是流浪的，图书馆那边的胖橘是它大哥'},{u:'n6',t:'好凶的眼神哈哈'}]},
 {id:'ph10',day:3,bar:'湖畔大学',title:'三教301晚上没人，自习推荐',author:'n11',heat:17,floors:[{u:'n11',t:'安静，有暖气，就是黑板没擦',img:'g_board'},{u:'n3',t:'别说了，明天就满了'},{u:'n11',t:'……确实，我后悔了'}]},
 {id:'ph11',day:4,bar:'湖畔大学',title:'后门烧烤摊回来了！！！',author:'n18',heat:36,floors:[{u:'n18',t:'老板说期末周不涨价',img:'g_bbq'},{u:'n12',t:'烤馒头片yyds'},{u:'n2',t:'减肥的人哭了'}]},
 {id:'ph12',day:4,bar:'峡谷之巅',title:'今晚网吧通宵，兄弟们冲',author:'dz',heat:28,floors:[
  {u:'dz',t:'阿屿也来了，五连胜就在今晚',img:'g_netcafe',pinText:'大壮在峡谷之巅吧发「今晚网吧通宵，阿屿也来了」——同一天他说阿屿住院了',clue:'c13'},
  {u:'n18',t:'？？阿屿不是住院了吗'},{u:'dz',t:'……发错吧了'},{u:'n25',t:'楼主删帖前我已经截图了',dim:1}]},
);
DB.jz.posts.push(
 {id:'ph_j6',day:3,u:'n6',hm:'15:00',t:'校园里遇到一只小白狗，好乖',img:'g_dog',tags:[],rp:4,cm:15,lk:320},
 {id:'ph_j7',day:5,u:'n7',hm:'18:40',t:'考完了，坐地铁回家 #期末周#',img:'g_subway',tags:['#期末周#'],rp:0,cm:3,lk:28},
 {id:'ph_j8',day:5,u:'n13',hm:'20:20',t:'考完一门先火锅续命 #寒潮#',img:'g_hotpot2',tags:['#寒潮#'],rp:6,cm:20,lk:540},
);
})();
