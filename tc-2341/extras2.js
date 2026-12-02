/* ===== more apps: 回音网盘 · 回收站 · spam mail ===== */
ICON.pan='<svg viewBox="0 0 40 40"><path d="M10 28a7 7 0 0 1 1-14a9 9 0 0 1 17-2a7 7 0 0 1 2 16z" fill="#7fc4ff" stroke="#2a6ab0" stroke-width="2"/><path d="M20 17v10m-4-4l4 4l4-4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
DESK.splice(5,0,['pan','pan','回音网盘']);

/* ---------- 回音网盘: the class "期末资料互助" shared drive ---------- */
const PAN={
 '期末资料互助（共享）':d=>[
  ['dir','现代汉语','12-01'],['dir','古代汉语','11-28'],['dir','往年真题 2018-2025','11-20'],['dir','大学英语III 听力','11-15'],
  ...(d>=2?[['dir','【热】吃瓜专用（勿删）','12-02']]:[]),['file','期末复习提纲_汇总版.doc','12-01','周周'],['file','四六级高频词汇.pdf','11-09','爱跑步的小周']],
 '现代汉语':d=>[['file','第六章 词汇 PPT.ppt','11-30','周周'],['file','林沫的笔记_拍照版.jpg','11-14','momo今天也要加油'],['file','期中试卷答案.doc','11-20','周周']],
 '古代汉语':d=>[['file','第七讲 词类活用.doc','11-28','雨天不带伞'],['file','古汉必背篇目.txt','11-27','周周']],
 '往年真题 2018-2025':d=>[['file','现汉_2024_A卷.pdf','11-20','周周'],['file','现汉_2023_B卷.pdf','11-20','周周'],['file','（缺2025，谁有私我）.txt','11-21','n']],
 '大学英语III 听力':d=>[['file','Unit 1-8.mp3','11-15','周周']],
 '【热】吃瓜专用（勿删）':d=>d>=5?[['gone','该文件夹内容因违反相关规定已被删除。','12-05']]:[
  ['zip','985捞女合集.zip','12-02 08:51','屿***（啾啾号 ****0614）'],
  ...(d>=4?[['zip','985捞女合集_第二弹_新照片.zip','12-04 15:20','扒皮小分队']]:[]),
  ['file','聊天记录_完整版.jpg','12-03 07:40','真相只有一个'],['file','【吃瓜】时间线整理.txt','12-03 22:00','每日吃瓜君']],
};
const ZIP1=`<div style="font-family:SimSun;font-size:12px;max-height:150px;overflow:auto;background:#fff;border:1px solid #ccc;padding:6px">${Array.from({length:86},(_,i)=>'银杏社秋游_1106_DSC_'+String(4100+i).padStart(4,'0')+'.jpg').join('<br>')}</div>`;
APPS.pan=function(path){path=path||'期末资料互助（共享）';const d=GAME.day;const list=(PAN[path]||(()=>[]))(d);
 const icon=t=>t==='dir'?ICON.folder:t==='zip'?ICON.rar:ICON.doc;
 const b=GAME.win('pan','回音网盘 - '+path,ICON.pan,620,420,`<div style="display:grid;grid-template-rows:auto 1fr;height:100%;background:#fff">
 <div style="background:linear-gradient(#eaf4ff,#cfe4fb);padding:6px 10px;border-bottom:1px solid #9cc0e8;display:flex;gap:10px;align-items:center">${ICON.pan.replace('<svg','<svg width="22" height="22"')}<b style="color:#2a6ab0">回音网盘</b>
 <span style="color:#567">我的网盘 › ${path==='期末资料互助（共享）'?'':`<button class="a" data-p="期末资料互助（共享）">期末资料互助（共享）</button> › `}${esc(path)}</span><span style="margin-left:auto;color:#888;font-size:11px">已用 1.9G / 2T</span></div>
 <div style="overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:12px"><tr style="background:#f3f6fa;color:#567"><th style="text-align:left;padding:4px 8px">文件名</th><th>修改时间</th><th>上传者</th></tr>
 ${list.map(([t,n,dt,by])=>t==='gone'?`<tr><td colspan="3" style="padding:30px;text-align:center;color:#999">${n}</td></tr>`:`<tr style="border-bottom:1px solid #eef"><td style="padding:4px 8px"><button class="a" style="color:#222;text-decoration:none;display:flex;gap:6px;align-items:center" data-${t==='dir'?'p':'f'}="${esc(n)}">${icon(t).replace('<svg','<svg width="18" height="18"')}${esc(n)}</button></td><td style="color:#888;text-align:center">${dt}</td><td style="color:#888;text-align:center">${esc(by||'我')}</td></tr>`).join('')}</table></div></div>`);
 b.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>APPS.pan(x.dataset.p));
 b.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>APPS.panFile(x.dataset.f));
};
APPS.panFile=function(n){let h;
 if(n==='985捞女合集.zip')h=`<p><b>985捞女合集.zip</b>　共 86 个文件 · 412MB</p><p style="color:#888">上传时间：12月2日 08:51（回声日报发帖是 09:02）<br>上传者：屿***（啾啾号 ****0614）</p>${ZIP1}<p style="color:#888">文件名和银杏社网盘里的秋游原图一模一样。</p>${GAME.pinBtn('pan-zip','网盘「985捞女合集.zip」：86张银杏社秋游原图，12/2 08:51由「屿***」上传，比回声日报发帖早11分钟','回音网盘','c4d')}`;
 else if(n.startsWith('985捞女合集_第二弹'))h=`<p><b>${esc(n)}</b>　共 23 个文件</p><img src="${IMG('other_momo')}" style="max-width:200px" alt=""><p style="color:#888">……里面全是财经学院那个 momo 的照片。开错人了。</p>`;
 else if(n==='聊天记录_完整版.jpg')h=CHAT_FULL_SAFE();
 else if(n==='【吃瓜】时间线整理.txt')h='<pre style="font-family:SimSun;white-space:pre-wrap">12.1 校园墙投稿：被吊三个月\n12.2 回声日报：捞女，旧照曝光\n12.2 高中同学爆料\n12.3 反转！完整聊天\n12.3 室友晒转账（又反转？）\n12.3 前女友发声\n……\n（持续更新，求关注）</pre>';
 else if(n==='林沫的笔记_拍照版.jpg')h=`<p>她把自己的笔记拍照传上来给大家。</p><img src="${IMG('ss_notes')}" style="max-width:280px" alt=""><p style="color:#888">下载次数：47</p>`;
 else h=`<p>${esc(n)}</p><p style="color:#888">下载中…… 0KB/s（开通会员享受极速下载）</p>`;
 GAME.win('panf','回音网盘 - 预览',ICON.pan,420,360,`<div style="padding:12px;line-height:1.7;overflow:auto;height:100%">${h}</div>`)};
const CHAT_FULL_SAFE=()=>typeof CHAT_FULL!=='undefined'?CHAT_FULL:'';

/* ---------- 回收站 ---------- */
DB.binFiles=[
 {day:1,n:'新建文本文档(2).txt',t:'<pre style="font-family:SimSun">期末加油期末加油期末加油</pre>'},
 {day:1,n:'论文_废稿_不要了.doc',t:'<p>网络舆论中的"围观"……（写了三行就删了）</p>'},
 {day:2,n:'Screenshot_1202_热搜.jpg',img:'crop_legs',t:'<p style="color:#888">你截了这张图，又删了。</p>'},
 {day:3,n:'IMG_2341_.jpg',img:'momo_face_closeup',t:'<p style="color:#888">你不记得自己截过这张，也不记得删过。</p>'},
 {day:4,n:'挂人帖_我的ID.jpg',t:'<div class="shot" style="background:#fff"><div>👍 正义路人甲</div><div>👍 桃桃ζ﹏</div><div style="background:#fff3a0;font-weight:700">👍 小透明ゝ</div></div><p style="color:#888">删了也没用，人家说截图了。</p>',if:()=>GAME.likes.size>0||(GAME.myReposts||[]).length||(GAME.myJz||[]).length},
 {day:5,n:'我想对她说.txt',t:'<pre style="font-family:SimSun;min-height:80px"></pre><p style="color:#888">创建于 12月4日 23:41 · 大小 0 字节<br>你写了，又删了。</p>'},
];
APPS.bin=function(){const fs=DB.binFiles.filter(f=>f.day<=GAME.day&&(!f.if||f.if()));
 const b=GAME.win('bin','回收站',ICON.bin,460,320,`<div class="files">${fs.map((f,i)=>`<button class="file" data-b="${i}" style="background:none;border:0;cursor:pointer">${(f.img||/\.jpg$/.test(f.n)?ICON.img:ICON.doc).replace('<svg','<svg width="44" height="44"')}<div>${esc(f.n)}</div></button>`).join('')||'<p style="padding:12px;color:#888">回收站是空的。</p>'}</div>`);
 b.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{const f=fs[+x.dataset.b];GAME.win('binf','回收站 - '+f.n,ICON.bin,380,320,`<div style="padding:12px;overflow:auto;height:100%">${f.img?`<img src="${IMG(f.img)}" style="max-width:100%" alt="">`:''}${f.t||''}</div>`)})};

/* ---------- spam & notifications in 鸿雁邮箱 ---------- */
DB.mail.unshift(
 {day:5,from:'momo今天也要加油',sub:'（无主题）',date:'12月4日 23:41',body:'<div style="min-height:120px;color:#bbb">（这封邮件没有内容。）</div>'},
 {day:5,from:'叽喳',sub:'您关注的话题 #985女大学生白嫖三个月# 已不在热搜榜',date:'12月5日',body:'猜你喜欢：#某顶流分手# #2026年度十大反转#'},
 {day:4,from:'湖畔大学学生处',sub:'【提醒】关于文明上网、理性发言的倡议',date:'12月4日',body:'各位同学：近期网络上出现涉及我校学生的不实信息，请大家不信谣、不传谣、不参与人身攻击……<br><span style="color:#888">（全校群发，没有提到任何人的名字。）</span>'},
 {day:4,from:'回声吧',sub:'您收到了 1 条新的 @ 提醒',date:'12月4日',body:'「挂人小能手」在帖子《【挂人】昨天给江屿点赞……》中提到了你。'},
 {day:3,from:'吃了吗外卖',sub:'【吃了吗】期末周专属红包已到账！满20减8',date:'12月3日',body:'考试再忙也要吃饭哦～红包有效期至12月7日。'},
 {day:3,from:'叽喳',sub:'您的转发被 1,203 人看到了',date:'12月3日',body:'您昨天转发的内容获得了大量曝光，继续创作吧！<br><span style="color:#888">（你不记得自己转发过什么。）</span>'},
 {day:2,from:'叽喳',sub:'欢迎加入叽喳！您的好友 桃桃ζ﹏ 邀请了您',date:'12月2日',body:'热搜榜第一：#985女大学生白嫖三个月#　点击查看>>'},
 {day:2,from:'淘淘网',sub:'双十二预售开启！您购物车里的商品降价了',date:'12月2日',body:'冬季加厚珊瑚绒睡衣 少女心　¥59.00 → ¥49.00'},
 {day:2,from:'系统通知',sub:'恭喜您成为第 10000 位幸运用户！！！',date:'12月2日',body:'请回复您的银行卡号领取奖品……<br><span style="color:#888">（你删了。）</span>'},
);

APPS.open=(o=>function(k){if(k==='pan')return this.pan();if(k==='bin')return this.bin();return o.call(this,k)})(APPS.open);
DB.recon.push({need:['c4c','c4d'],zh:'江屿11月30日下载了86张秋游原图；12月2日早上，同样的86张被打包传到网盘，比回声日报发帖早11分钟。',en:'He downloaded 86 outing photos on Nov 30; the same 86 were uploaded as a "collection" 11 minutes before the marketing post.'});
