/* ===== polish: hints · save · demo keys · sound · author page · footprint · 阿梨 · 江屿 D5 ===== */
const TRUE17=['c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12','c13','c14','c15','c16','c17'];

/* ---------- hints ---------- */
const HINTS={
 c1:[1,'校园墙吧那条投稿，第一楼的截图你仔细看过吗？','Look closely at the screenshot in the first post on the campus wall.'],
 c2:[1,'截图角落有一个游戏 ID。拿去寻寻搜搜看？','There\'s a game ID in the corner of the screenshot. Try searching it.'],
 c3:[1,'投稿帖往后翻翻，有人 @ 了谁。','Page further into the post — someone @-mentions her.'],
 c4:[1,'momo 的空间里有个相册。','momo\'s space has a photo album.'],
 c5:[1,'momo 的日志里，11月20日写了什么？（锁了的话，试试寻寻的网页快照）','What did momo write on Nov 20? If it\'s locked, try a search-engine cache.'],
 c6:[2,'同一句话，有多少个账号在发？去寻寻搜「985」。','How many accounts posted the same sentence? Search "985".'],
 c7:[2,'有人说「去查战绩」。战绩是公开的。','Someone says "check the match stats". They\'re public.'],
 c8:[2,'那个自称高中同学的人，账号是什么时候注册的？','When was the "high-school classmate" account created?'],
 c9:[3,'今天回声吧最热的那个帖子，第一楼。','The hottest forum post today — first floor.'],
 c10:[3,'「momo的室友」和另一个人的签名档，是不是在哪见过？','Have you seen the fake roommate\'s forum signature before?'],
 c11:[3,'「真相只有一个」是谁？同窗网上找找。','Who is "Only One Truth"? Try the classmates site.'],
 c12:[3,'江屿的前女友今天说话了。她的空间明天就看不到了。','His ex spoke up today. Her space won\'t be there tomorrow.'],
 c13:[4,'「住院」的人，同窗网上显示什么？','What does the "hospitalized" boy\'s profile say?'],
 c14:[4,'那辆车，momo 的日志里是不是出现过？搜「爸爸」试试。','Has that car appeared in momo\'s diary? Try searching "dad".'],
 c15:[4,'她删掉的长文，寻寻可能还记得。搜「我来说清楚」。','The search engine may remember her deleted post. Search "我来说清楚".'],
 c16:[4,'如果有人来找你说话，回答她。','If someone reaches out to you, answer her.'],
 c17:[4,'那段录音的视频，评论区有懂行的人。','Someone in the comments of the audio video knows what they\'re hearing.'],
};
function HINT(){const f=GAME.cluesFound();const n=TRUE17.filter(c=>f.has(c)).length;
 const next=TRUE17.find(c=>!f.has(c)&&HINTS[c][0]<=GAME.day&&!(c==='c12'&&GAME.day>3));
 GAME.balloon('💡 提示 · 真线索 '+n+' / 17',next?L(HINTS[next][1],HINTS[next][2]):L('今天能找到的线索，你都找到了。','You\'ve found every clue available today.'),7000);sfx('pop')}
const _notes=APPS.notes.bind(APPS);APPS.notes=function(){_notes();const b=GAME.body('notes');if(!b)return;const f=GAME.cluesFound();const n=TRUE17.filter(c=>f.has(c)).length;
 b.querySelector('h3')?.insertAdjacentHTML('beforeend',` <span style="font-size:12px;color:#c33;font-weight:400">· 真线索 ${n} / 17${n>=10?' ✓ 已足够拼出真相':''}</span> <button class="jbtn" id="hintBtn" style="font-size:11px">💡 我需要提示</button>`);
 b.querySelector('#hintBtn')?.addEventListener('click',HINT)};
document.getElementById('tray').insertAdjacentHTML('afterbegin','<button id="hintTray" title="提示 / Hint" style="background:none;border:0;color:#fff;cursor:pointer;font-size:13px">💡</button>');
document.getElementById('hintTray').onclick=HINT;

/* ---------- sound (synthesized, no samples) ---------- */
let AC=null;const sfx=k=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
 const beep=(f,s,d,type='square',v=.05)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t+s);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(g).connect(AC.destination);o.start(t+s);o.stop(t+s+d+.02)};
 if(k==='msg'){beep(1320,0,.08);beep(1320,.14,.08)}
 if(k==='pop')beep(880,0,.12,'sine',.08);
 if(k==='boot'){[523,659,784,1046].forEach((f,i)=>beep(f,i*.18,.5,'triangle',.06))}
 if(k==='low'){beep(55,0,2.5,'sine',.12);beep(58,.1,2.5,'sine',.08)}
 if(k==='knock'){beep(120,0,.06,'square',.1);beep(120,.25,.06,'square',.1);beep(120,.5,.06,'square',.1)}
}catch(e){}};
const _push=APPS.push.bind(APPS);APPS.push=function(id,steps,quiet){const r=_push(id,steps,quiet);if(steps&&steps.length)sfx('msg');return r};
const _a41=APPS.at2341.bind(APPS);APPS.at2341=function(d){sfx('low');return _a41(d)};
document.getElementById('power').addEventListener('click',()=>sfx('boot'));

/* ---------- save / continue ---------- */
const SAVE_K='topcomment_save_v1';
function saveGame(){try{localStorage.setItem(SAVE_K,JSON.stringify({day:GAME.day,flags:GAME.flags,pins:[...GAME.pins.entries()],likes:[...GAME.likes],login:GAME.login,reposts:GAME.reposts,myJz:GAME.myJz||[],myReposts:GAME.myReposts||[],shots:GAME.shots}))}catch(e){}}
function loadGame(){try{return JSON.parse(localStorage.getItem(SAVE_K)||'null')}catch(e){return null}}
const _sd2=GAME.startDay.bind(GAME);GAME.startDay=function(d){const r=_sd2(d);if(d<=5)saveGame();return r};
setInterval(()=>{if(GAME.day)saveGame()},20000);
(()=>{const s=loadGame();if(!s||!s.day||s.day>5)return;
 document.getElementById('power').insertAdjacentHTML('afterend',`<button class="pw" id="cont" style="margin-left:8px;background:#333">继续 · Day ${s.day}</button>`);
 document.getElementById('cont').onclick=()=>{sfx('boot');Object.assign(GAME.flags,s.flags||{});GAME.pins=new Map(s.pins||[]);GAME.likes=new Set(s.likes||[]);GAME.login=s.login;GAME.reposts=s.reposts||0;GAME.myJz=s.myJz;GAME.myReposts=s.myReposts;GAME.shots=s.shots||[];
  document.getElementById('boot').classList.add('hide');GAME.startDay(s.day)}})();

/* ---------- demo keys for the presentation ---------- */
document.addEventListener('keydown',e=>{if(!(e.ctrlKey&&e.shiftKey))return;
 if(/^Digit[1-5]$/.test(e.code)){e.preventDefault();document.getElementById('boot').classList.add('hide');GAME.startDay(+e.code.slice(5))}
 if(e.code==='Digit0'){e.preventDefault();GAME.clock.m=41;APPS.at2341(GAME.day)}
 if(e.code==='KeyE'){e.preventDefault();GAME.startDay(6)}
 if(e.code==='KeyH'){e.preventDefault();HINT()}});

/* ---------- title card on the boot screen ---------- */
document.querySelector('#boot .logo').insertAdjacentHTML('beforebegin','<div style="font:700 30px \'Microsoft YaHei\',sans-serif;letter-spacing:6px;color:#fff;margin-bottom:4px">热评 <span class="dupen" style="font-weight:400;font-size:20px;letter-spacing:2px;color:#bbb">Top Comment</span></div><div style="color:#888;font-size:12px;margin-bottom:22px">a browser horror game by Ziyan Wu · Making Monsters · Emerson College · 2026</div>');

/* ---------- ending: footprint + artist statement ---------- */
const _end=ENDING;ENDING=function(){_end();const o=document.getElementById('ending');if(!o)return;o.style.overflow='auto';o.style.placeItems='start center';o.style.paddingTop='6vh';sfx('low');
 const jz=[...GAME.likes].filter(k=>k.startsWith('jz-')).map(k=>DB.jz.posts.find(p=>p.id===k.slice(3))).filter(Boolean);
 const rp=(GAME.myJz||[]).map(id=>DB.jz.posts.find(p=>p.id===id)).filter(Boolean);const brp=GAME.myReposts||[];
 const lines=[...jz.map(p=>'👍 '+JZU(p.u).n+'：'+p.t.replace(/<[^>]+>/g,'').slice(0,34)),...rp.map(p=>'↻ 转发了 '+JZU(p.u).n+'：'+p.t.replace(/<[^>]+>/g,'').slice(0,30)),...brp.map(r=>'↻ 转发了回声吧：'+String(r.t).slice(0,30)),...GAME.shots.slice(0,8).map(s=>'✂ '+s.name)];
 o.querySelector('div[style*="max-width:560px"]').insertAdjacentHTML('beforeend',`<details style="margin-top:18px;text-align:left;color:#999;font-size:12px"><summary style="cursor:pointer;text-align:center">你的足迹 · Your footprint (${lines.length})</summary><div style="max-height:160px;overflow:auto;margin-top:8px;line-height:1.8">${lines.map(esc).join('<br>')||'（你什么都没有留下。也什么都没有做。）'}</div></details>
 <details style="margin-top:10px;text-align:left;color:#999;font-size:12px"><summary style="cursor:pointer;text-align:center">创作说明 · Artist statement</summary><div style="margin-top:8px;line-height:1.9">
 《热评》讲的不是一个怪物，而是怪物怎样被一点点制造出来：一张被裁掉一半的截图，一个营销号，三万个赞，五次反转，然后是遗忘。故事的原型来自真实的中文互联网事件，所有人物和平台都是虚构的。<br>
 玩家不能拯救她，也不能改变舆论。你能做的，只有点赞、转发、截图，或者对她说一句话。屏幕前的你，也是热评的一部分。<br><br>
 <i>Top Comment is not about a monster, but about how one is made: a half-cropped screenshot, a marketing account, thirty thousand likes, five reversals, and then forgetting. Inspired by real events on the Chinese internet; all people and platforms are fictional. You cannot save her or change the crowd. You can only like, repost, screenshot — or say one sentence to her. The player is part of the comment section, too.</i></div></details>`)};

/* ---------- 阿梨 writes to you on day 3 ---------- */
DB.chats.ali={group:'同学',who:'ali',status:d=>d>=3?'online':'offline',doll:()=>QQX('ali')};
const _d3=GAME.days[3].start;GAME.days[3].start=function(){_d3();GAME.timers.push(setTimeout(()=>APPS.push('ali',[['them','你好，你是小透明吧？我是阿梨，momo的室友。'],['them','她上次借了你的现汉笔记，回来说你人很好，字也好看。'],['them','我没别的意思，就是……想找一个她班上的人说说话。'],
 ['choose',[['「她还好吗？」','d3_ali_kind',[['me','她还好吗？'],['wait',2500],['them','不太好。'],['them','但谢谢你问。你是第一个问的。'],['them','我会告诉她的。']]],['「……我也不太清楚发生了什么」','d3_ali_meh',[['me','……我也不太清楚发生了什么'],['them','嗯，没关系。'],['them','大家都不清楚。可是大家都在骂。']]]]]]),150000))};

/* ---------- 江屿 on day 5 ---------- */
DB.jz.posts.push({id:'jy5',day:5,u:'jy',hm:'22:00',t:'谢谢大家这几天的陪伴和关心。我会好好生活的。新的一年，愿大家都被温柔以待。',img:'jiangyu_grandma_cooking',tags:[],rp:21000,cm:18000,lk:312000,comments:[['n13','阿屿要好好的！！',40000],['mao','心疼哥哥',22000],['n21','所以那件事到底谁对谁错？',30],['n4','又洗白了',5,null,1]]});

/* ---------- true ending: the uncropped original ---------- */
const _end2=ENDING;ENDING=function(){_end2();const o=document.getElementById('ending');if(!o||!o.innerHTML.includes('结局 · 形象'))return;
 o.querySelector('h2').insertAdjacentHTML('beforebegin',`<style>@keyframes ytin{0%,60%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:none}}</style><div style="animation:ytin 7s ease forwards;margin:0 auto 22px"><img src="${IMG('yuantu')}" alt="" style="width:260px;max-width:70vw;border:6px solid #f3efe6;box-shadow:0 6px 30px rgba(0,0,0,.6);transform:rotate(-2deg)"><div style="color:#9a8f80;font-size:12px;margin-top:10px;letter-spacing:2px">原图 · 阿梨 摄</div></div>`)};
