/* ===== Day 1 · 12月1日 · 一条匿名投稿 ===== */
DB.news[1]=[['期末周来临，湖畔大学图书馆24小时开放','Finals week: the library opens 24 hours'],['今冬第一场雪，气温将降至零下5度','First snow of winter, down to -5°C'],['教育部：引导大学生理性上网、文明发言','Ministry urges students to be civil online'],['某顶流新剧开播，首日播放量破亿','A top idol\'s new drama passes 100M views on day one']];

/* ---------- momo's space ---------- */
Object.assign(DB.qz,{
 lockFrom:3,
 doll:d=>px(d>=3?DOLL_BACK:DOLL,PAL.momo1,d===2?.06:0),
 talk:{1:'今天橘猫吃了两根火腿肠！胖成球了 🐱\n期末周加油加油加油！！'},
 visitors:{1:['ali','n3','lin']},views:{1:'1,024'},
 entries:[
  {id:'e1201',day:1,title:'期末周开始啦',date:'12月1日 21:16',html:'图书馆根本占不到座位……不过晚上回宿舍的路上，7号楼下的橘猫又在等我了，蹲在雪里一动不动，可爱死了！明天给它带鸡胸肉。',reads:23},
  {id:'e1120',day:1,title:'怎么拒绝才不会伤到人',date:'11月20日 23:02',html:'他今天又送了一本书。我已经说过两次了，我对他真的只是朋友的感觉，奶茶钱也都转回去了。<br>可是他每次都笑着说"没关系，朋友之间送个东西而已"。<br>我是不是说得还不够清楚？可是再说重一点，又怕伤到他。好烦。<br>希望他能早点明白吧。',clue:'c5',reads:7,cmts:0},
  {id:'e1107',day:1,title:'爸爸来接我回家啦～',date:'11月7日 15:40',html:'秋游第二天！爸爸开车来学校接我回家过周末，还给我带了楼下那家的烧鹅饭（虽然是我拎着哈哈）。老爸笑得好傻 (*´▽`*)',img:'momo_dad_car_day',clue:'c14',reads:31},
  {id:'e1106',day:1,title:'银杏社秋游',date:'11月6日 22:45',html:'今天和社团的大家去看银杏了！！黄色的叶子铺了一地，拍了好多照片～第一次穿新买的格子裙，有点冷但是好开心！',reads:44,cmts:6},
 ],
 album:[
  {day:1,img:'momo_selfie_dorm',cap:'今天的我～'},
  {day:1,img:'momo_autumn_trip',cap:'银杏社秋游·单人',clue:'c4'},
  {day:1,img:'club_group_photo',cap:'银杏社秋游·合照'},
  {day:1,img:'orange_cat_night',cap:'7号楼的橘猫'},
  {day:1,img:'momo_base',cap:'开学第一天'},
 ],
 guest:[
  {day:1,u:'ali',date:'11月29日',t:'期末加油宝贝！！图书馆给你占座 (｡･ω･｡)ﾉ♡'},
  {day:1,u:'n7',date:'11月21日',t:'学妹下次社团活动还来呀～照片已经发群里啦'},
  {day:1,u:'n14',date:'11月8日',t:'你家橘猫（不是）好胖哈哈哈'},
 ]
});

/* ---------- friends' spaces ---------- */
DB.qz.talkFeed=[{day:1,ord:3,t:'今天橘猫吃了两根火腿肠！胖成球了 🐱 期末周加油加油加油！！',cm:[['ali','你是它亲妈'],['n14','求偶遇胖橘']]}];
Object.assign(DB.spaces,{
 me:{title:'小透明的角落',theme:'blue',about:'汉语言 · 5号楼302',talks:[{day:1,date:'11月30日',t:'期末周第一天，已经想退学了'}],guest:[{day:1,u:'tao',t:'室友！！明天帮我带早饭！！'}]},
 tao:{title:'桃桃の小窝',theme:'pink',about:'八卦是第一生产力',talks:[{day:1,ord:5,t:'[转] 校园墙：被一个女生吊了三个月……<br>我的天好惨！！！男生太可怜了吧',cm:[['tang','又在吃瓜'],['n9','求链接']]},{day:1,ord:1,date:'11月29日',t:'今天的奶茶第二杯半价！！'}],guest:[{day:1,u:'me',t:'少八卦多复习'}]},
 tang:{title:'糖糖不吃糖',theme:'gold',about:'减肥中（第47次）',talks:[{day:1,ord:4,t:'减肥第一天。<br>烧烤到了，明天再说。'}]},
 yu:{title:'雨天不带伞',theme:'green',about:'早睡早起',talks:[{day:1,ord:2,t:'早八人，早八魂，早八都是人上人'}]},
 lin:{title:'慢一点',theme:'black',about:'',talks:[{day:1,ord:6,t:'下雪了。<br>截图只是截图，不是全部。'}]},
 mom:{title:'幸福一家人',theme:'gold',about:'',talks:[{day:1,ord:1,t:'【转】冬季养生小常识，转给孩子们看看！！喝温水，少熬夜，多吃红枣'}]},
 old3:{title:'染指、红颜泪',theme:'black',about:'',talks:[{day:1,date:'2010年3月',t:'[转]NND。有些人走着走着就散了。'}]},
 bz:{title:'周周的空间',theme:'blue',about:'班长',talks:[{day:1,ord:1,t:'期末加油，有问题群里问！'}]},
});

/* ---------- 同窗网 ---------- */
Object.assign(DB.tc,{
 me:{name:'小透明',school:'湖畔大学 · 汉语言 2023级 · 生日 3月14日 · 宿舍 5号楼',photo:'av_shiba',friends:86,friendList:['桃桃','lin_lin','周周','林沫'],status:{0:'期末周，祝我好运'},
  visitors:d=>[['桃桃','av_shiba'],['lin_lin','av_linlin']],
  feed:[{day:1,date:'12月1日',t:'桃桃 分享了一条回声吧帖子：<b>【墙君代发】求助｜被一个女生吊了三个月，该怎么办？</b>'},{day:1,date:'12月1日',t:'周周 发布了通知：现代汉语期末考试安排已上传至班级群文件。'}]},
 jy:{name:'江屿',school:'湖畔大学 · 软件工程 2023级',photo:'jiangyu_selfie',friends:342,friendList:['壮壮','小周','银杏社'],
  online:d=>'2 小时前在线 · 峡谷之巅',status:{0:'冬天第一场雪，楼下的猫也来凑热闹 ❄'},
  visitors:d=>[['壮壮','av_dazhuang'],['小鹿','av_shiba'],['林沫','av_momo']],
  feed:[
   {day:1,date:'11月25日',t:'楼下那只橘猫今天终于肯让我抱了！胖得像个球',img:'jiangyu_cat',cmts:[['小鹿','好温柔啊阿屿'],['壮壮','猫：放我下来']]},
   {day:1,date:'11月12日',t:'回家给外婆做了顿饭，她说比我妈做的好吃（妈对不起）',img:'jiangyu_grandma_cooking',cmts:[['周周','孝顺！'],['小鹿','我也想吃']]},
   {day:1,date:'10月30日',t:'国标到手！！熬了一个月，值了 🏆 感谢一直陪我双排的那个人'},
  ]},
 momo:{name:'林沫',school:'湖畔大学 · 汉语言 2023级',photo:'momo_base',friends:61,friendList:['阿梨','小透明','银杏社'],
  online:d=>d<4?'在线':'很久没有登录',status:{1:'期末周加油！图书馆见～'},
  visitors:d=>[['阿梨','av_shiba'],['江屿','av_jiangyu']],
  feed:[{day:1,date:'11月6日',t:'银杏社秋游，开心！',img:'club_group_photo'}]},
});

/* ---------- 回声吧 threads ---------- */
const wallFloors=()=>{
 const pool=[['抱抱楼主','hugs OP'],['兄弟，及时止损吧'],['现在的女生啊……'],['这种就是在养鱼'],['坐等后续'],['mark'],['前排吃瓜'],['楼主好人一生平安'],['三个月？我三天都撑不住'],['奶茶钱都不还？'],['建议直接拉黑删除'],['女生也不全是这样吧'],['说不定有误会呢'],['求女主信息'],['楼主别难过，下一个更乖'],['我也遇到过一模一样的'],['顶上去让更多人看到'],['这年头老实人就是吃亏'],['她自己知道自己在干嘛'],['大家别骂了，等等看'],['游戏上分都要人带，啧啧'],['已截图转发'],['哪个学院的？'],['同学校的举个手'],['楼主说句话啊']];
 const f=[{u:'wall',t:L('<b>【墙君代发 · 匿名投稿】</b><br>认识一个女生三个月了。每天晚上带她打游戏上分，请过她奶茶，送了她一直想看的书。上周约她看电影，她说"只把我当朋友"。<br>我是不是一直被当成备胎？要不要去找她问清楚？心里真的很难受。','[Anonymous submission] I\'ve known a girl for 3 months. Carried her in games every night, bought her milk tea, gave her a book she wanted. Last week I asked her to a movie and she said "just friends". Was I just a backup?')+CHAT_HALF,clue:'c1',pinText:'校园墙匿名投稿里的聊天截图，只有最后几句'}];
 const key={2:{u:'mao',t:'典型的捞女。'},3:{u:'kevin',t:'兄弟你值得更好的'},5:{u:'tao',t:'天哪好惨，抱抱'},9:{u:'lin',t:L('等等，截图是不是只截了一半？前面聊了什么？','Wait, isn\'t this only half the chat?'),dim:1},
  14:{u:'zy',t:'这种女生就该挂出来让大家认识认识'},22:{u:'lzk',t:'不站队，但收了东西又说只是朋友，确实不太厚道。'},
  38:{u:'chigua',seen:1,t:L('汉语言的吧？经常在7号楼下喂猫那个？@momo今天也要加油','Chinese Lit major? The one who feeds the cat at Building 7? @momo今天也要加油'),clue:'c3',pinText:'38楼有人@了 momo今天也要加油'},
  39:{u:'n4',t:'卧槽，别乱@人啊'},40:{u:'wall',t:'【墙君】请勿在评论区@他人或泄露隐私，已提醒。'},41:{u:'goose',t:'@都@了，大家都看到了'},42:{u:'zy',t:'已关注，坐等本人回应'},
  45:{u:'lin',t:'你们连是不是她都没确认……',dim:1},51:{u:'tao',t:'我室友说她认识这个女生！！'}};
 for(let i=2;i<=52;i++)f.push(key[i]||{u:nu(i*7),t:pool[i%pool.length][0]});
 return f;};
DB.threads.push(
 {id:'wall1',day:1,bar:'校园墙',title:'【墙君代发】求助｜被一个女生吊了三个月，该怎么办？',en:'[Anonymous] Help — strung along by a girl for 3 months, what do I do?',author:'wall',heat:98,top:1,views:4210,floorsFn:wallFloors},
 {id:'cat1',day:1,bar:'湖畔大学',title:'7号楼下的橘猫今晚也在等投喂',author:'n6',heat:30,floors:[
  {u:'n6',t:'下雪了它还蹲在那，谁的猫啊这么乖',img:'orange_cat_night'},
  {u:'momo',t:'是7号楼下那只吗！我每天都给它带吃的～它叫胖橘',pinText:'momo 在猫猫帖回复：每天都给7号楼的橘猫带吃的'},
  {u:'jy',t:'这只猫我也抱过，超级重哈哈'},
  {u:'n11',t:'楼上两位可以组个喂猫小队了'},
  {u:'n20',t:'胖橘！是我们7号楼的团宠'}]},
 {id:'ginkgo',day:1,bar:'湖畔大学',title:'【银杏社】秋游合照来啦～大家自取',author:'n7',heat:12,floors:[
  {u:'n7',t:'11月6日银杏社秋游，感谢大家参加！原图群文件自取～<br>后排：江屿、小周　前排：小林、阿梨、momo、小雨',img:'club_group_photo',clue:'c4b',pinText:'银杏社秋游合照：江屿和 momo 都在里面'},
  {u:'ali',t:'我好丑！！删掉删掉'},{u:'jy',t:'拍得不错 👍'},{u:'momo',t:'谢谢学姐～银杏真的好好看'}]},
 {id:'guobiao',day:1,bar:'峡谷之巅',title:'国标到手！！熬了一个月终于上来了',author:'jy',heat:22,floors:[
  {u:'jy',t:'一个月每天双排，终于拿到了！感谢一直陪我打的那个人 🏆<br>游戏ID：屿你同行，欢迎加好友',clue:'c2',pinText:'是阿屿呀 的游戏ID就是「屿你同行」'},
  {u:'dz',t:'恭喜兄弟！什么时候带带我'},{u:'n18',t:'大佬求带'},{u:'n25',t:'"陪你打的那个人"是谁啊~ 嘿嘿'},{u:'jy',t:'保密 😏'}]},
 {id:'dzduo',day:1,bar:'峡谷之巅',title:'找双排，铂金以上，不要妹子',author:'dz',heat:8,floors:[{u:'dz',t:'不要妹子！妹子都是来蹭分的，打两把就说"只是朋友"哈哈哈'},{u:'n9',t:'你这是有故事啊'},{u:'dz',t:'不是我，是我兄弟'}]},
 {id:'lib',day:1,bar:'湖畔大学',title:'期末周图书馆占座的同学能不能讲点武德',author:'n1',heat:40,floors:[{u:'n1',t:'早上六点放一本书占一天，人一整天不来？？'},{u:'n2',t:'+1，三楼靠窗的位子全是书'},{u:'n5',t:'建议管理员直接收书'},{u:'n17',t:'我就是那个占座的，对不起我今天一定去'}]},
 {id:'mala',day:1,bar:'湖畔大学',title:'二食堂新开的麻辣烫到底好不好吃',author:'n3',heat:18,floors:[{u:'n3',t:'排队排了二十分钟'},{u:'n13',t:'汤是甜的，差评'},{u:'n23',t:'加麻加辣就好吃了'}]},
 {id:'cet',day:1,bar:'湖畔大学',title:'四六级还有两周，现在背单词还来得及吗',author:'n10',heat:25,floors:[{u:'n10',t:'abandon 背了八遍了'},{u:'n16',t:'来得及！我当年考前三天才开始'},{u:'n26',t:'楼上考了多少'},{u:'n16',t:'……425'}]},
 {id:'net',day:1,bar:'湖畔大学',title:'7号楼又断网了，有没有人知道什么时候修好',author:'n12',heat:14,floors:[{u:'n12',t:'论文写到一半没保存，心态崩了'},{u:'n21',t:'后勤说明天'},{u:'n24',t:'用手机开热点吧'}]},
 {id:'gaoshu',day:1,bar:'湖畔大学',title:'高数挂了第三次，我是不是该退学了',author:'n5',heat:20,floors:[{u:'n5',t:'认真的，心态崩了'},{u:'n8',t:'别想不开，重修的人很多'},{u:'n19',t:'抱抱，下次一定过'}]},
 {id:'car',day:1,bar:'湖畔大学',title:'寒假拼车回长沙，还差两个人',author:'n15',heat:6,floors:[{u:'n15',t:'1月15号出发，有意者私聊'},{u:'n22',t:'我我我'}]},
 {id:'wall2',day:1,bar:'校园墙',title:'【墙君代发】求问，二食堂阿姨打菜手抖怎么办',author:'wall',heat:15,floors:[{u:'wall',t:'投稿人：每次都只给半勺……'},{u:'n0',t:'笑死，全校统一手抖'},{u:'n27',t:'你要跟阿姨笑一下'}]},
 {id:'wall3',day:1,bar:'校园墙',title:'【墙君代发】捞一个今天在图书馆三楼借我充电宝的女生',author:'wall',heat:10,floors:[{u:'wall',t:'穿白色毛衣，扎马尾，想请你喝奶茶表示感谢！'},{u:'n9',t:'奶茶警告（狗头）'},{u:'n28',t:'楼上懂的'}]},
 {id:'wall4',day:1,bar:'校园墙',title:'【墙君代发】宿舍室友半夜打游戏开外放，怎么沟通',author:'wall',heat:9,floors:[{u:'wall',t:'说了好几次了还是这样'},{u:'n2',t:'送他一副耳机'},{u:'n11',t:'直接跟宿管说'}]},
 {id:'love1',day:1,bar:'表白',title:'致每天在操场跑步的学长：你跑步的样子很帅',author:'n24',heat:11,floors:[{u:'n24',t:'不敢当面说，就在这里说一下吧'},{u:'n6',t:'是哪个学长！'},{u:'n0',t:'蹲一个后续'}]},
 {id:'love2',day:1,bar:'表白',title:'我喜欢的人好像有喜欢的人了',author:'n19',heat:13,floors:[{u:'n19',t:'看到TA给别人点赞，我就知道了'},{u:'n3',t:'抱抱'}]},
 {id:'sh1',day:1,bar:'二手',title:'出一辆自行车，八成新，50元',author:'n8',heat:4,floors:[{u:'n8',t:'毕业了带不走，7号楼下自提'},{u:'n14',t:'还在吗'}]},
 {id:'sh2',day:1,bar:'二手',title:'出考研资料一整套，便宜出',author:'n1',heat:5,floors:[{u:'n1',t:'上岸了，祝大家好运'},{u:'n13',t:'求带上岸'}]},
 {id:'lost1',day:1,bar:'失物招领',title:'捡到饭卡一张，名字是"林*"，在二食堂',author:'n20',heat:3,floors:[{u:'n20',t:'请失主联系我领取'},{u:'ali',t:'应该是我室友的！谢谢！！'}]},
 {id:'lost2',day:1,bar:'失物招领',title:'丢了一把粉色的伞',author:'n25',heat:2,floors:[{u:'n25',t:'在三教门口，伞柄上有个小兔子'}]},
);

/* ---------- searches ---------- */
DB.search.push(
 {from:1,kw:['回声','echo','贴吧','论坛','huisheng','bbs'],res:[{t:'回声吧——全球最大的中文社区',u:'bbs.huisheng.com',go:'bbs',d:'回声吧，在这里找到志同道合的朋友'}]},
 {from:1,kw:['校园墙','墙'],res:[{t:'校园墙吧_回声吧',u:'bbs.huisheng.com/f?kw=校园墙',go:'bar:校园墙',d:'湖畔校园墙 · 投稿、吐槽、求助、表白'}]},
 {from:1,kw:['湖畔','大学'],res:[{t:'湖畔大学吧_回声吧',u:'bbs.huisheng.com/f?kw=湖畔大学',go:'bar:湖畔大学',d:'湖畔大学官方讨论区'}]},
 {from:1,kw:['吊了','三个月','求助'],res:[{t:'【墙君代发】求助｜被一个女生吊了三个月，该怎么办？_校园墙吧',u:'bbs.huisheng.com/p/wall1',go:'t:wall1:1',d:'认识一个女生三个月了。每天晚上带她打游戏上分……'}]},
 {from:1,kw:['momo今天也要加油','momo_jiayou'],res:[{t:'momo的小角落 [啾啾空间]',u:'user.jiujiu.com/momo_jiayou',go:'qz:home',d:'今天也要加油鸭 ☁ · 日志 · 相册 · 留言板'}]},
 {from:1,kw:['momo'],res:[{t:'"momo" 相关用户 37,402 个',u:'xunxun.com',go:'momos',d:'叫 momo 的人太多了……'}]},
 {from:1,kw:['屿你同行'],res:[{t:'国标到手！！熬了一个月终于上来了_峡谷之巅吧',u:'bbs.huisheng.com/p/guobiao',go:'t:guobiao:1',d:'游戏ID：屿你同行，欢迎加好友'}]},
 {from:1,kw:['江屿','阿屿','是阿屿呀','jiangyu'],res:[{t:'江屿 - 同窗网',u:'tongchuang.com/profile?id=jy',go:'tc:jy',d:'湖畔大学 · 软件工程 2023级'},{t:'是阿屿呀的回声吧主页',u:'bbs.huisheng.com/home?un=是阿屿呀',go:'bu:jy',d:'吧龄 2.4年'}]},
 {from:1,kw:['林沫'],res:[{t:'林沫 - 同窗网',u:'tongchuang.com/profile?id=momo',go:'tc:momo',d:'湖畔大学 · 汉语言 2023级'}]},
 {from:1,kw:['峡谷'],res:[{t:'峡谷之巅吧_回声吧',u:'bbs.huisheng.com/f?kw=峡谷之巅',go:'bar:峡谷之巅',d:'开黑 · 上分'}]},
 {from:1,kw:['银杏','秋游','社团'],res:[{t:'【银杏社】秋游合照来啦～大家自取_湖畔大学吧',u:'bbs.huisheng.com/p/ginkgo',go:'t:ginkgo:1',d:'后排：江屿、小周　前排：小林、阿梨、momo、小雨'}]},
 {from:1,kw:['橘猫','猫','7号楼'],res:[{t:'7号楼下的橘猫今晚也在等投喂_湖畔大学吧',u:'bbs.huisheng.com/p/cat1',go:'t:cat1:1',d:'下雪了它还蹲在那……'}]},
 {from:1,kw:['同窗','小透明'],res:[{t:'同窗网 - 我的主页',u:'tongchuang.com',go:'tc:me',d:'找回你的老同学'}]},
);

/* ---------- 弹弹 ---------- */
DB.videos.push(
 {id:'cat',day:1,title:'【湖畔大学】7号楼团宠胖橘的一天',up:'n6',img:'orange_cat_night',plays:'3,104',len:'2:41',dm:['好胖！！','胖橘冲鸭','下雪了好可怜','谁给它买个窝','它在等谁呀','每天都有个女生来喂它'],caps:['胖橘每天晚上九点准时出现','据说有个女生每天都来喂它']},
 {id:'gs',day:1,title:'【期末救命】高数30分钟速成，看完不挂科',up:'n26',plays:'12.8万',len:'31:02',dm:['救命','前方高能','老师我爱你','看完了还是不会']},
 {id:'ss',day:1,title:'宿舍夜谈：你们遇到过最离谱的室友是什么样的',up:'n0',plays:'4.2万',len:'8:15',dm:['哈哈哈哈','我室友更离谱','真实','笑死']},
 {id:'ys',day:1,title:'【银杏社】秋游vlog～满地金黄',up:'n7',img:'club_group_photo',plays:'611',len:'4:20',dm:['好美','银杏！','中间那个女生好可爱','后排帅哥是谁'],caps:['11月6日 · 银杏社秋游']},
);

/* ---------- 啾啾 contacts ---------- */
Object.assign(DB.chats,{
 sec:{group:'◆◇我的好友◇◆',who:'sec'},
 tao:{group:'◆◇我的好友◇◆',who:'tao',sigs:{1:'[转]校园墙那个你们看了没！！！'}},
 lin:{group:'◆◇我的好友◇◆',who:'lin',status:d=>'busy'},
 momo:{group:'◆◇我的好友◇◆',who:'momo',sigs:{1:'今天也要加油鸭 ☁'},status:d=>d===1?(GAME.flags.m2341?'away':'online'):d===2?'away':d===4?'online':'offline',doll:d=>DB.qz.doll(d),
  log:['<div class="sys">—— 11月13日 ——</div>','<div class="msg them"><div class="w">momo今天也要加油  20:31:07</div><div class="t">小透明～现代汉语的笔记能借我拍一下吗 🙏</div></div>','<div class="msg"><div class="w">小透明ゝ  20:33:52</div><div class="t">可以呀，明天上课给你</div></div>','<div class="msg them"><div class="w">momo今天也要加油  20:34:10</div><div class="t">谢谢你！！下次请你喝奶茶 (*´▽`*)</div></div>']},
 yu:{group:'◆◇我的好友◇◆',who:'yu',status:d=>'away'},
 tang:{group:'◆◇我的好友◇◆',who:'tang',status:d=>'q'},
 mom:{group:'家人',who:'mom',status:d=>'away'},
 dad:{group:'家人',who:'dad',status:d=>'offline'},
 bzf:{group:'同学',who:'bz',status:d=>'busy'},
 n9f:{group:'同学',who:'n9',status:d=>'online'},
 n13f:{group:'同学',who:'n13',status:d=>'offline'},
 old1:{group:'那些年ゝ',who:'old1',status:d=>'offline'},old2:{group:'那些年ゝ',who:'old2',status:d=>'offline'},old3:{group:'那些年ゝ',who:'old3',status:d=>'invisible'},old4:{group:'那些年ゝ',who:'old4',status:d=>'offline'},
 dorm:{group:'我的群',who:'tao',title:'5号楼302 ♡',isGroup:true,notice:'302公约：熄灯后不准外放！！点外卖记得问一嘴',members:[['tao','话唠','online'],['tang','冒泡','q'],['yu','冒泡','away'],['me','潜水','online']]},
 cls:{group:'我的群',who:'cls',title:'汉语言2023级',isGroup:true,notice:'期末考试安排已上传群文件，请大家注意查看。—— 班长',
  members:[['bz','群主','busy'],['tao','话唠','online'],['n9','活跃','online'],['n21','活跃','online'],['n13','冒泡','off'],['n2','冒泡','online'],['n17','','online'],['yu','','away'],['tang','','q'],['lin','潜水','busy'],['momo','潜水','online'],['me','潜水','online'],['n5','潜水','off'],['n8','潜水','off'],['n12','潜水','off']]},
});

GAME.days[1]={date:'12月1日 星期二 · 晚上',dateEn:'December 1, Tuesday night',
 start(){
  APPS.push('sec',[['them','欢迎回来～期末周也要好好休息哦！'],['them','小提示：在网上看到可疑的东西，点一下 📌 就能收藏到桌面的「线索本」。'],['them','啾啾窗口上面的「★ 啾啾空间」可以看好友动态；和好友聊天时，点「进入TA的空间」就能去 TA 的空间逛逛。'],['them','想结束今天，点左下角「开始」→「关闭计算机」，就会进入第二天。']],true);
  GAME.timers.push(setTimeout(()=>APPS.push('tao',[
   ['them','啊啊啊你看校园墙了吗！！！'],['them','有个男生被一个女生吊了三个月，好惨'],['them','回声吧 → 校园墙吧，置顶那个，快去看'],
   ['choose',[
    ['转到宿舍群吧哈哈','d1_forward',[['me','转到宿舍群吧哈哈'],['them','已经转啦！大家都在骂'],['them','评论区有人说是我们学校汉语言的诶']]],
    ['好八卦……',null,[['me','好八卦……'],['them','你快去看嘛！评论区都要吵起来了']]],
    ['会不会只截了一半啊？','d1_doubt',[['me','会不会只截了一半啊？'],['them','啊？你怎么老帮女生说话'],['them','反正我觉得她肯定不无辜']]]]]]),15000));
  GAME.timers.push(setTimeout(()=>APPS.push('cls',[
   ['g','bz','@全体成员 期末考试安排发群文件了，大家注意查看'],['g','n17','收到'],['g','n2','收到'],
   ['g','tao','校园墙那个帖子你们看了没'],['g','n9','看了，评论区有人说是我们学校的'],['g','n21','我们学校的？哪个学院'],['g','n13','好像是汉语言的……'],['g','n9','那不就是我们专业？？'],
   ['choose',[
    ['不知道诶',null,[['g','me','不知道诶'],['g','tao','我去问问别班的']]],
    ['[吃瓜表情]','d1_meme',[['g','me','[表情：吃瓜.gif]'],['g','n21','哈哈哈哈楼上'],['g','n2','+1 吃瓜']]],
    ['（不说话）',null,[['sys','你看着群消息，没有回复。']]]]],
   ['g','bz','别在群里聊八卦了，复习去']]),60000));
  GAME.timers.push(setTimeout(()=>APPS.push('mom',[['them','降温了，明天多穿点'],['them','期末好好复习，别熬夜，早点睡'],
   ['choose',[['知道啦妈',null,[['me','知道啦妈'],['them','嗯。钱够不够用']]],['嗯',null,[['me','嗯']]]]]]),40000));
  GAME.timers.push(setTimeout(()=>APPS.push('dorm',[
   ['g','tang','谁要一起点烧烤！！满减还差二十'],['g','yu','我我我 要一串烤馒头片'],['g','tao','你们看校园墙没'],['g','tao','那个被吊三个月的'],
   ['g','yu','看了，评论区说是汉语言的女生？'],['g','tang','汉语言？那不就是我们专业'],['g','tao','有人说是7号楼经常喂猫那个'],['g','yu','……不会是momo吧'],['g','tang','不会吧，她看着挺乖的'],['g','tao','乖的才会装啊'],
   ['choose',[
    ['别乱猜了吧','d1_dorm_stop',[['g','me','别乱猜了吧'],['g','tao','哎呀就是聊聊嘛'],['g','tang','对啊又没说出去']]],
    ['真的假的？','d1_dorm_gossip',[['g','me','真的假的？'],['g','tao','我也不知道！明天上课我观察一下'],['g','yu','你好八卦哈哈']]],
    ['（继续潜水）',null,[['sys','你没有说话。群里的人好像也没注意到你。']]]]],
   ['g','tang','烧烤到了！！下楼拿']]),90000));
  GAME.timers.push(setTimeout(()=>APPS.push('lin',[
   ['them','在吗'],['them','你看到校园墙那个帖子了吗'],['them','我总觉得哪里不对，聊天记录明显是从中间截的'],
   ['choose',[
    ['我也觉得，前面可能还有',  'd1_lin_agree',[['me','我也觉得，前面可能还有'],['them','对吧！可是评论区没人在意这个'],['them','大家只想知道她是谁']]],
    ['想多了吧，男生都那么惨了',null,[['me','想多了吧，男生都那么惨了'],['them','……嗯，也许吧']]]]]]),130000));
 },
 at2341(){GAME.flags.m2341=true;GAME.balloon('啾啾','<b style="display:inline">momo今天也要加油</b> 修改了签名：「今天也要加油鸭 ☁」→「……」',5000);DB.chats.momo.sigs[1]='……';DB.users.momo.sig='……';APPS.refresh('jj')}
};
