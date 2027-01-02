
'use strict';
const $ = sel=>document.querySelector(sel), garden=$('#garden'), back=$('#back'), overlay=$('#sheet'), view=$('#view'), header=$('#top'), nodes=$('#nodes'), play=$('#play');
const C=EdenCycle, reduced=matchMedia('(prefers-reduced-motion: reduce)'), sky=GardenSky($('#spark'),reduced), audio=GardenSound();
const tint=GardenAccents($('#accents'));
let firstArrival=true;
const saveKey='eden:hillside:1';
const art={
 peace:'金髮騎手在伸向中央的樹枝下打坐，紅髮賽伯格坐在樹根旁。寶箱在她前方，工作木箱在右下草坪。',
 cyborg:'賽伯格在樹根前打坐。金髮騎手陪著白馬。',
 hill:'陽光照著樹、池水、白馬和工作屋。工作木箱放在右下方的草坪，另一只拱蓋寶箱靠著左側樹根。',
 ask:'小農坐在工作桌中央提問。',guide:'金髮騎手在小農左邊陪她拆題。',test:'紅髮賽伯格到小農身旁示範怎麼試。',
 both:'小農在中間動筆，金髮騎手與賽伯格在兩旁討論。',glade:'樹下休息片刻。',honor:'大家在樹下見證圖紙併入主線。'
};
const icons={
 leaf:'<path d="M4 19C1 8 10 5 21 3c0 11-5 18-15 16M2 22l14-13m-6 6 5-.8m-3-1.3.7-4"/>',
 paper:'<path d="M5 3h14v18H5zM8 7h8M8 11h6M8 15h3M13 17l6-6 2 2-6 6-3 1z"/>',
 wave:'<path d="M2 12h1m3-4v8m3-12v16m3-13v10m3-11v12m3-9v6m3-3h1"/>',
 box:'<path d="M3 7l9-4 9 4-9 4zM3 7v11l9 4 9-4V7m-9 4v11m-5-6-1-4m2-7 9 4v5"/>',
 seal:'<circle cx="12" cy="10" r="7"/><path d="M8 16l-2 6 6-3 6 3-2-6M9 10l2 2 4-4"/>',
 branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="19" r="2.5"/><path d="M6 8v8m12-7c0 7-12 1-12 7"/>',
 robot:'<rect x="4" y="6" width="16" height="13" rx="4"/><path d="M9 11v3m6-3v3M2 11v4m20-4v4M12 6V2"/>',
 check:'<path d="M4 12l5 6L21 5"/>', cross:'<path d="M6 6l12 12M18 6 6 18"/>',
 back:'<path d="M20 12H4m7 7-7-7 7-7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',small:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',
 sound:'<path d="M3 10h4l5-5v14l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12"/>',
 mute:'<path d="M3 10h4l5-5v14l-5-5H3zM16 10l5 5m0-5-5 5"/>',
 book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M5 9l4 1m6 0 4-1"/>',
 water:'<path d="M12 2c0 0-4 5-4 8a4 4 0 0 0 8 0c0-3-4-8-4-8zM6 13q-8 4 6 4 14 0 6-4M3 17c-5 5 23 5 18 0"/>',
 clock:'<path d="M3 5v5h5M4 9a9 9 0 1 1 0 7M12 7v6l4 2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-9 15-9 16 0"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
 star:'<path d="M12 2q0 9 10 10-10 1-10 10Q11 13 2 12 11 11 12 2Z"/>',
 play:'<path d="M7 4v16l12-8Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
 eye:'<path d="M1 12q11-15 22 0Q12 27 1 12Z"/><circle cx="12" cy="12" r="3"/>',
 link:'<path d="M10 5H4v15h15v-6m-6-10h7v7M20 4 9 15"/>',
 crownless:'<path d="M12 22V4m0 0L3 12l9 8 9-8-9-8Zm0 12c-6-1-9-5-9-10 6 1 8 5 9 10Zm0 0c6-1 9-5 9-10-6 1-8 5-9 10Z"/>'
};
const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[n]||''}</svg>`;
const clean=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,symbol,css='',args='')=>`<button type="button" class="btn ${css}" data-do="${action}" ${args}>${symbol?icon(symbol):''}<span>${label}</span></button>`;
const small=(action,label,symbol,extra='')=>`<button class="disk ${extra}" data-do="${action}" aria-label="${label}" title="${label}">${icon(symbol)}</button>`;
const label=(text)=>`<div class="eyebrow"><i></i>${text}<i></i></div>`;
const roles=['小農','賽伯格','金髮騎手'];
let s=C.blank(),saves=true,place='',mission=-1,pausedClock=false,freeTry=false,locked=false,mode='hill',page='',focusReturn,toastTimer,drag=null,hideClick=false;
let handles=[],pageToken=0,journey=null,replay=null,sealOrder=[],queueIndex=0;
try{s=C.restore(JSON.parse(localStorage.getItem(saveKey)))}catch{saves=false}
function save(){try{localStorage.setItem(saveKey,JSON.stringify(s))}catch{saves=false}}
function sound(effect){if(s.sound)audio(effect)}
function notify(message,ms=2600){
 const n=$('#toast');clearTimeout(toastTimer);n.textContent=message;n.classList.add('seen');
 toastTimer=setTimeout(()=>n.classList.remove('seen'),ms)
}
function later(fn,ms){const token=pageToken;handles.push(setTimeout(()=>{if(pageToken===token)fn()},ms))}
function clearWork(){
 pageToken++;handles.forEach(clearTimeout);handles=[];locked=false;
 if(journey)cancelAnimationFrame(journey.frame);
 journey=null;replay=null;$('#flies').replaceChildren();$('#toast').classList.remove('seen')
}
function paint(image){
 if(place!==image){
  place=image;
  back.onload=()=>{if(place===image)$('#accents').hidden=false};
  back.src=`assets/${image}.png`;back.alt=art[image];
  $('#accents').hidden=!back.complete;
  if(!reduced.matches)back.animate([{opacity:.6},{opacity:1}],{duration:340,fill:'none'});
 }
 tint(image,mode==='hill');
 sky.set(image,C.progress(s));
}
function enter(next,image){
 clearWork();mode=next;garden.dataset.place=next;nodes.replaceChildren();play.replaceChildren();
 paint(image);buildHeader();$('#announce').textContent=art[image];
}
function buildHeader(){
 const home=mode==='hill',work=mode==='work',readable=work||mode==='story';
 if(home||mode==='desk'){header.replaceChildren();return}
 const leaves=C.missions.map((m,i)=>`<b class="${C.won(s,i)?'saved':''}">${icon('leaf')}</b>`).join('');
 const badges=`<button class="leaves" title="查看收集進度" aria-label="進度 ${C.progress(s)}／3，查看信件" data-do="mail">${leaves}</button>`;
 const left=btn('home','回山坡','back','tarnish');
 header.innerHTML=`<div class="hdrL">${left}${work?`<span class="serial">#${C.missions[mission].id}</span>`:''}</div>
  <nav aria-label="園內選單">${readable?btn('read','看圖紙','paper','tarnish'):badges}
   ${small('menu','園中手冊','book')}${small('sound',s.sound?'關閉音效':'開啟音效',s.sound?'sound':'mute')}
   ${document.fullscreenEnabled?small('full',document.fullscreenElement?'離開全螢幕':'全螢幕',document.fullscreenElement?'small':'full','expand'):''}</nav>`
}
function hot(action,name,x,y,w,h,style='',caption=''){
 return `<button class="hot ${style}" data-do="${action}" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%;" aria-label="${name}"><i class="halo" aria-hidden="true"></i><i class="beacon" aria-hidden="true"></i><span class="hint">${caption||name}</span></button>`
}
function pondRing(){
 let n=POND.home;
 if(n===null)return '<i class="mist"></i>';
 if(!n)return '';
 const sec=Math.max(1.8,8/Math.sqrt(1+n/5)).toFixed(2);
 return `<div class="water" style="--breath:${sec}s"><i></i><i></i><i></i><b></b></div>`
}
function home(){
 mission=-1;freeTry=false;
 enter('hill',hillImage()); renderHill();
}
function hillImage(){return 'peace'}
function renderHill(){
 back.alt=art[s.red?s.gold?'peace':'cyborg':'hill'];
 sky.set(s.red?'peace':'hill',C.progress(s));
 if(s.gold&&!s.red)back.alt='金髮騎手在青果下打坐，賽伯格走在小徑上。';
 garden.dataset.red=s.red;garden.dataset.gold=s.gold;
 const num=C.progress(s),ready=num===3;

 nodes.innerHTML=pondRing()+groveLight()+[
  hot('canopy','樹冠 · 哲學與數學',23,16,43,29,'treeHot'),
  hot('archive','木箱 · 翻原始圖紙',77.6,77.8,11.8,14.6),
  hot('mail','白信鴿 · 收信',77.3,67,6.8,9.66,'dove',ready?'白信鴿 · 再玩一次':s.started?`白信鴿 · 還有 ${3-num} 封信`:'白信鴿 · 收三封信'),
  hot('treasure','樹下的寶箱',18.2,72,9.2,11.8,ready?'lit':'quiet',ready?'寶箱 · 展開召令':`寶箱 · 葉子 ${num} / 3`),
  hot('pond','池塘 · 首頁流量',55.4,38.8,20.5,7.2,'pool',POND.home===null?'首頁瀏覽 · 未單列':`首頁 · 近 14 天 ${POND.home} 次瀏覽`),
  hot('fruit','果實 · 看當時發生的事',52.1,32.9,4.8,6,'fruit'),
  hot('queue','年輪 · 回放這一圈',37.5,31.5,16.3,13.6,'treeHot'),
  hot('desk','工作屋 · 翻圖紙',78.4,32,22,24),
  hot('glade','樹下 · 靜坐修行',21,39,12,23),
  s.gold?hot('rider','金髮騎手 · 起身',51.5,54.6,10.7,18.6):hot('rider','金髮騎手 · 打坐',30.2,57,6.4,23),
  hot('horse','白馬',38,53,9.8,27),
  s.red?hot('fixer','賽伯格 · 起身',13.4,58.4,9.4,16.4):hot('fixer','賽伯格 · 打坐',60.8,56.4,8.1,23),
  hot('kid','小農想提問',69.25,53.6,6.3,15),
  hot('menu','AI 農民 · 手冊和設定',80,52,7,15),
  hot('archive','圖紙名簿',86.6,56.7,5,9)
 ].join('');
 const bird=nodes.querySelector('.dove');
 bird.insertAdjacentHTML('afterbegin',pigeon('restDove'));
 arriveBird(bird,!firstArrival||reduced.matches);firstArrival=false;
 play.replaceChildren();
 nodes.classList.toggle('opened',s.opened)
}

function modal(name,title,body,sub='山坡上的工作屋',wide=false){
 clearHint();touchChoice=null;
 if(!overlay.open){
  focusReturn=document.activeElement;
  sky.pause(true);freezeTimers(true);
  overlay.showModal()
 }
 page=name;overlay.className=wide?'wide':'';
 overlay.innerHTML=`<div class="leafpage"><div class="cap"><div><span class="micro">${sub}</span><h2 id="heading" tabindex="-1">${title}</h2></div>${small('close','闔上','cross')}</div><div class="inner">${body}</div></div>`;
 $('#heading').focus({preventScroll:true});$('.inner').scrollTop=0;
}
function closeSheet(){
 if(!overlay.open)return;
 overlay.close();page='';sky.pause(false);freezeTimers(false);
 if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true})
}
function mail(){
 sound('wood');s.started=true;save();
 const all=C.progress(s)===3;
 modal('mail','白信鴿捎來的信',`<p class="lead">${all?'三片葉子齊了，樹根旁的寶箱正等妳回去。':'小農把三封信攤在桌上。想先拆哪一封？'}</p>
 <div class="letters">${C.missions.map((m,i)=>`<button class="letter ${C.won(s,i)?'done':''}" data-do="start" data-id="${i}">
  <span class="stamp">${icon(m.sign)}</span><span class="note"><small>${['Rust','Hermes','VS Code'][i]}　#${m.id}</small><strong>${m.title}</strong><em>${m.line}</em></span>
  <span class="more">${C.won(s,i)?icon('leaf'):(s.parts[i]?'接續':'')+icon('next')}</span></button>`).join('')}</div>
 <div class="actions">${btn('queue','回看年輪','clock','lite')}${all?btn('treasure','去開寶箱','star','primary'):btn('archive','翻原始圖紙','book','lite')}</div>`,'一圈年輪　·　'+C.progress(s)+' / 3')
}
function showPond(){
 const {home,total,days,asOf,repo}=POND;
 if(!days.length){
  modal('pond','池塘的呼吸',`<p class="lead">這一圈還沒有流量資料，所以水面有一層薄霧。</p>
  <p>霧裡看不見來客有幾位。只有確實記下零次瀏覽，水面才會平靜無波。</p>
  <p class="muted">${repo}<br>單機草稿不會連線，也不會記錄你來過幾次。</p>
  <div class="actions">${btn('close','回池邊','water','primary')}</div>`,'世界版　·　尚無快照');
  return;
 }
 const stamp=new Date(Date.parse(asOf)+8*3600000).toISOString().slice(0,16).replace('T',' ');
 const pct=Math.max(1,...days.map(d=>d[1]));
 const micro=home===null?'沒有單列首頁，水面覆著薄霧。':home===0?'這期首頁記錄為零，池面平靜。':'首頁瀏覽越多，兩道水紋間隔越短。';
 modal('pond','池塘的呼吸',`<p class="lead">${micro}</p>
 <div class="pondNums"><div><span>倉庫首頁</span><b>${home??'待查'}</b>${home===null?'':' 次'}</div><div><span>全庫瀏覽</span><b>${total}</b> 次</div></div>
 <h3>全庫每天的水位</h3>
 <div class="chart" role="group" aria-label="全庫每日瀏覽">${days.map(([date,count],i)=>`<button data-do="day" data-id="${i}" aria-pressed="${i===days.length-1}" aria-label="${date}，${count} 次" title="${date}　${count} 次"><span style="--n:${count/pct*100}%"></span></button>`).join('')}</div>
 <div class="axis"><small>${days[0][0].slice(5).replace('-','/')}</small><output id="level" aria-live="polite"></output><small>${days.at(-1)[0].slice(5).replace('-','/')}</small></div>
 <p class="muted">${repo}<br>取自 GitHub 近 14 天統計，於台灣時間 ${stamp} 存下。長條按 UTC 日界，點任一天看次數。首頁只有整期合計，瀏覽次數含重複造訪。</p>
 <div class="actions">${btn('close','回池邊','water','primary')}</div>`,'世界版　·　離線快照');
 selectDay(days.length-1)
}
function selectDay(i){
 const [date,count]=POND.days[i];
 $('#level').textContent=date.replaceAll('-','/')+'　'+count+' 次';
 overlay.querySelectorAll('.chart button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
}
function book(){
 modal('menu','園中手冊',`<p class="lead">打開信鴿捎來的信，陪小農把三封信送完。遇到疑問，點桌上的圖紙。</p>
 <div class="links">${btn('mail','白信鴿來信','paper','lite')}${btn('archive','圖紙名簿','paper','lite')}${btn('queue','年輪回放','clock','lite')}${btn('pond','倉庫流量','water','lite')}${btn('glade','樹下修行','leaf','lite')}${btn('treasure','樹下寶箱','seal','lite')}</div>
 <p>在山坡點騎手或賽伯格，可以各自起身、打坐。點樹幹可靜靜賞景。</p>
 <h3>今天想坐哪個位置？</h3>
 <div class="roles">${roles.map((r,i)=>btn('role',r,null,'choice',`aria-pressed="${s.role===i}" data-id="${i}"`)).join('')}</div>
 <p id="roleText" class="muted">${roleLine()}</p>
 <div class="options">${btn('slow',s.slow?'改回一般節奏':'傳話放慢一點','wave','lite')}${btn('reset','重玩一圈','clock','lite')}</div>
 <div class="options">${btn('sound',s.sound?'關閉音效':'開啟音效',s.sound?'sound':'mute','lite')}${document.fullscreenEnabled?btn('full',document.fullscreenElement?'離開全螢幕':'全螢幕','full','lite'):''}${btn('helper','看筆記','robot','lite')}</div>
 <p class="muted">Esc 返回　·　空白鍵傳話　·　F 全螢幕<br>${saves?'進度留在這台裝置的瀏覽器。':'瀏覽器未允許存檔，關閉後會失去進度。'}四張公開圖紙採用 2027/01/02 保存的紀錄，練習不影響 GitHub 和功勳。</p>`,'伊甸園　·　單機試玩')
}
function roleLine(){return ['我先提問，兩位姊姊陪我試。','我跟著賽伯格，先找能重現的例子。','我跟著金髮騎手，先拆開問題。'][s.role]+'　名簿共用，隨時能換。'}

function archive(){
 modal('archive','圖紙名簿',`<p class="lead">${roleLine()}</p>
 <div class="letters">${C.ids.map(id=>{const r=RECORDS[id];return `<button class="letter compact" data-do="record" data-id="${id}"><span class="stamp">${icon(r.merged?'seal':'paper')}</span><span class="note"><small>${r.repo} #${id}</small><strong>${C.subjects[id]}</strong><em>@${clean(r.author)} · ${C.status(r)}</em></span><span class="more">${icon('next')}</span></button>`}).join('')}</div>
 <div class="actions">${btn('queue','回看年輪','clock','lite')}${btn('mail','拿一封信','paper','primary')}</div>`,'2027/01/02　·　四份原單')
}
function record(id,tab='text'){
 const r=RECORDS[id];if(!r)return;
 const tabs=[['text','原文'],['events','紀錄'],['notes','繁中速讀']];
 if(r.html)tabs.splice(1,0,['raw','原始文字']);
 const textBody=tab==='events'?`<ol class="log">${r.events.map(e=>`<li><time>${C.clock(e)}</time><span>${clean(C.describe(e))}<small>${clean(e.event+' '+(e.what==='-'?'':e.what)+' · '+e.key)}</small></span></li>`).join('')}</ol>`:
 tab==='notes'?`<h3>${C.subjects[id]}</h3><p>${C.remarks[id]}</p><p>原單有 ${r.commits} 筆提交，改了 ${r.changed_files} 個檔案。原單和遊戲各自保留結果。</p>${btn('history','回放這份圖紙','clock','primary',`data-id="${id}"`)}`:
 tab==='text'&&r.html?r.html:`<pre>${clean(r.body)}</pre>`;
 modal('record',`#${id}　<span class="state">${C.status(r)}</span>`,
 `<div class="docHdr"><h3>${clean(r.title)}</h3><p>@${clean(r.author)}　→　${clean(r.base)}　·　${r.head_sha.slice(0,7)}<br>建立於 ${C.format(r.created_at)} UTC　${r.merged_at?' · 已合併 '+C.clock({date:r.merged_at}):''}</p></div>
 <div class="tabs">${tabs.map(([key,title])=>btn('tab',title,null,'choice',`data-id="${id}" data-tab="${key}" aria-pressed="${tab===key}"`)).join('')}</div>
 <article class="original" tabindex="0">${textBody}</article>
 <div class="actions">${btn('archive','全部圖紙','book','lite')}<a class="btn lite" href="${r.display_url}" target="_blank" rel="noreferrer noopener">${icon('link')}連網看 GitHub</a></div>`,`${r.repo} · 離線存本`,true)
}
function askAgain(){
 modal('reset','重玩這一圈？',`<p class="lead">清掉遊戲進度與已開寶箱，保留聲音、角色與節奏。原始圖紙不會改變。</p><div class="actions">${btn('close','先保留',null,'lite')}${btn('new','重新出發','clock','primary')}</div>`,'單機存檔')
}

function mid(a){const t=a.getBoundingClientRect();return [t.left+t.width/2,t.top+t.height/2]}
function fly(a,b){
 if(reduced.matches||!a||!b)return;
 const from=Array.isArray(a)?a:mid(a),end=Array.isArray(b)?b:mid(b),pos=garden.getBoundingClientRect();
 const token=document.createElement('span');token.className='flying courier '+(end[0]>from[0]?'east':'west');token.innerHTML=pigeon('sendDove');
 token.style.left=from[0]-pos.left+'px';token.style.top=from[1]-pos.top+'px';$('#flies').append(token);
 const dx=end[0]-from[0],dy=end[1]-from[1];
 const anim=token.animate([{transform:'translate(-50%,-50%) rotate(-12deg)'},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% + ${dy*.5-99}px)) rotate(15deg)`,opacity:1,offset:.56},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(-7deg)`,opacity:.85}],{duration:690,easing:'cubic-bezier(.2,.5,.3,1)'});
 anim.onfinish=()=>token.remove()
}
function stage(title,part,max,instr,body){
 play.innerHTML=`<div class="tray"><div class="ribbon">${icon(C.missions[mission].sign)}<h2>${title}</h2><span>${part} / ${max}</span></div>
 <p class="directive" id="cue" role="status">${instr}</p>${body}</div>`;
}
function retry(why,el){
 const cue=$('#cue');if(cue){cue.textContent=why;cue.classList.add('warn')}
 if(el&&!reduced.matches)el.animate([0,-6,5,-4,0].map(n=>({transform:'translateX('+n+'px)'})),{duration:280});
 sound('no')
}
let part=0;
function start(i){
 closeSheet();mission=i;part=C.won(s,i)?0:s.parts[i];freeTry=C.won(s,i);
 enter('work',['both','ask','test'][i]);s.started=true;save();sound('paper');
 if(i===2){
  sealOrder=[0,1,2,3,4];
  for(let j=4;j;j--){const k=Math.floor(Math.random()*(j+1));[sealOrder[j],sealOrder[k]]=[sealOrder[k],sealOrder[j]]}
  if(sealOrder.filter(k=>k>=part).every((k,t)=>k===part+t))sealOrder.reverse()
 }
 step()
}
function step(){
 locked=false;
 if(mission===0)postStep();
 if(mission===1)voiceStep();
 if(mission===2)stampStep();
 workPaper()
}
function workPaper(){
 nodes.innerHTML=place==='ask'?hot('read','桌上的原始圖紙',55,86,10.5,15,'deskpage'):hot('read','桌上的原始圖紙',68.6,84,20.4,16.6,'deskpage')
}
function advance(success,from=null,to=null){
 if(locked)return;
 locked=true;
 if(from&&to)fly(from,to);
 sound('wood');
 part++;if(!freeTry){s.parts[mission]=part;save()}
 const cue=$('#cue');
 cue.className='directive success';cue.textContent=success;
 const end=part===[3,2,5][mission];
 if(end){sky.burst(.5,.71,44);buildHeader()}
 later(()=>{if(end)done();else step()},reduced.matches?520:840)
}

function done(){
 locked=false;mode='finished';garden.dataset.place=mode;buildHeader();
 const m=C.missions[mission],num=C.progress(s);
 workPaper();
 play.innerHTML=`<div class="tray finish"><div class="badge">${icon('leaf')}</div>
 <h2>${m.finish}</h2><p>${m.note}</p>
 <div class="actions">${btn('read','翻原單','paper','tarnish')}${btn('home','回山坡','back','tarnish')}${num===3?btn('treasure','去開寶箱','seal','golden'):btn('mail','下一封信','next','golden')}</div></div>`;
 sound('open')
}
function postStep(){
 const turn=C.moves[part],text=['圖紙剛送到，請人看看。','需要補充說明，把紙交還給畫圖的人。','補好的圖紙回來了，請人再看一次。'][part];
 paint(['both','test','guide'][part]);
 const hint=s.role===1?'追蹤標籤的變動':s.role===2?'分清楚誰在等誰':'點一席，或拖動信紙';
 stage('誰來接手',part+1,3,`<b>${C.clock(turn).slice(0,5)}</b>　${text}`,
 `<div class="handover">${btn('pass','審查席','eye','seat','data-side="review"')}
 <button class="slip" data-do="read" title="點開原始圖紙，或拖往兩側" aria-label="原始圖紙，可拖曳到左右兩席">${icon('paper')}<strong>#168410</strong></button>
 ${btn('pass','作者席','paper','seat','data-side="author"')}</div><p class="smallTip">${hint}　·　點紙看原單</p>`);
}
function pass(side,source){
 if(locked||mode!=='work'||mission!==0)return;
 const row=C.moves[part],target=$(`[data-side="${side}"]`);
 if(row.side!==side){retry(side==='review'?'這次要補說明，把紙交還給作者。':'這次要請人看，送到審查席。',target);return}
 target.classList.add('hit');
 const seat=mid(target), hand=mid($('.slip'));
 const from=source||hand;
 const bounds=view.getBoundingClientRect(),cx=side==='review'?.305:.714;
 const stepTo=[bounds.left+cx*bounds.width,Math.min(seat[1]-38,bounds.top+.711*bounds.height)];
 advance(`送到了，正等${C.roleName[side]}。`,from,stepTo)
}
function voiceStep(){
 paint(part?'both':'ask');
 stage('等我說完',part+1,2,part?'中間會停一下。看到最後的亮帶再傳。':'線走到金色亮帶時，按一次「傳話」。',
 `<div id="waveRow"><div id="bar" aria-label="傳話時機"><i class="zone"></i><div id="bars"></div><i class="needle"></i></div>${btn('voice','開始','play','golden','id="tap"')}</div>
 <div class="waveBottom"><button data-do="easy" class="plain">${s.slow?'慢速':'一般速度'} · 切換</button><span>模擬通話　·　也可按空白鍵</span></div>`);
 const end=part?.79:.68,win=part?.158:.216;
 const bar=$('#bar');bar.style.setProperty('--end',100*end+'%');bar.style.setProperty('--band',100*win+'%');
 $('#bars').innerHTML=Array.from({length:66},(_,i)=>{
  let x=i/66;
  const hush=part&&x>.33&&x<.49;
  const height=(x>end||hush)?5:15+Math.abs(Math.sin(i*1.44)*Math.cos(i*.28))*75;
  return `<b style="height:${height}%"></b>`
 }).join('');
 journey={running:false,elapsed:0,end,win,frame:0,last:0,bar,miss:0,interval:s.slow?6700:part?3420:3220}
}
function voiceLoop(t){
 const j=journey;
 if(!j?.running||pausedClock)return;
 if(j.last)j.elapsed+=Math.max(0,t-j.last);
 j.last=t;
 const p=j.elapsed/j.interval,ok=p>=j.end&&p<=j.end+j.win;
 j.bar.style.setProperty('--at',Math.min(p,1)*100+'%');j.bar.classList.toggle('ready',ok);
 const word=ok?'現在，傳一次！':part&&p>.33&&p<.49?'她在換氣……':p<j.end?['我是誰'+(p>.52?'？':'……'),'¿Quién soy?'][part]:'聲音消散了。';
 if($('#cue').textContent!==word)$('#cue').textContent=word;
 if(p>1){endVoice('慢了一點。亮帶一到就按下去。');return}
 j.frame=requestAnimationFrame(voiceLoop)
}
function stopVoice(){
 const j=journey;if(!j)return;
 j.running=false;cancelAnimationFrame(j.frame);j.bar.classList.remove('ready')
}
function endVoice(message){
 stopVoice();journey.miss++;
 retry(message,$('#tap'));$('#tap').innerHTML=icon('clock')+'再試';
 if(journey.miss>=2&&!s.slow)$('#cue').textContent+='　可以切慢速。'
}
function voiceTap(){
 const j=journey;if(!j||locked||pausedClock)return;
 if(!j.running){
  j.running=true;j.last=0;j.elapsed=0;
  $('#tap').innerHTML=icon('wave')+'傳話';$('#cue').className='directive';
  sound('tap');j.frame=requestAnimationFrame(voiceLoop);return
 }
 const x=j.elapsed/j.interval;
 if(x<j.end){endVoice('她還沒說完，等指針進入亮帶。');return}
 if(x>j.end+j.win){endVoice('亮帶走過了，這次提早一點。');return}
 stopVoice();sky.burst(.55,.63);
 advance(part?'有等到最後一個字，完整送出。':'這次只傳了一次。')
}
function stampStep(){
 const got=part;
 paint(got<2?'test':'both');
 stage('散落的回信',got+1,5,'從最早的時間開始，依序點信，蓋上封蠟。',
 `<div class="stamps">${sealOrder.map(k=>{
  const old=k<got,row=C.steps[k];
  return `<button class="wax ${old?'pressed':''}" data-do="stamp" data-id="${k}" ${old?'disabled':''}><time>${C.clock(row).slice(0,5)}</time>${icon(old?'seal':C.board[k].sign)}<span>${C.board[k].caption}</span></button>`
 }).join('')}</div><p class="smallTip">同一天的五件事　·　UTC 時間</p>`);
}
function stamp(k,el){
 if(locked||mission!==2||mode!=='work')return;
 if(k!==part){
  retry(`還有更早的一封。先找 ${C.clock(C.steps[part]).slice(0,5)}。`,el);return
 }
 el.classList.add('pressed');el.querySelector('svg').outerHTML=icon('seal');
 const desc=['機器留言了，還沒有人核准。','現在圖紙準備好讓人審查了。','收到第一筆人工核准。','又多一筆核准，還沒合併。','最後才併入主線。'][part];
 advance(desc)
}

function treasure(){
 closeSheet();
 if(C.progress(s)<3){
  const n=C.progress(s),m=C.missions.findIndex((_,i)=>!C.won(s,i));
  modal('treasure','樹根旁的寶箱',`<div class="lockleaf">${C.missions.map((m,i)=>`<b class="${C.won(s,i)?'lit':''}">${icon('leaf')}</b>`).join('')}</div>
   <p class="lead">綠寶石旁有三道葉形刻痕，${n?`其中 ${n} 道已經發亮。`:'還缺三片葉子。'}每送完一封信，就能點亮一片。</p>
   <div class="actions">${btn('close','再逛一逛',null,'lite')}${btn('start','拆開下一封','paper','primary',`data-id="${m}"`)}</div>`,'綠寶石鎖　·　'+n+' / 3');return
 }
 if(mode!=='hill')home();
 if(locked)return;
 locked=true;const first=!s.opened;
 const y=.72;
 sky.burst(.18,y,110);garden.classList.add('unsealed');sound('open');
 later(()=>{sky.burst(.18,y,60)},230);
 later(()=>{garden.classList.remove('unsealed');s.opened=true;save();honor(first)},reduced.matches?100:900)
}
function honor(first){
 enter('honor','honor');sky.burst(.5,.5,74);
 play.innerHTML=`<div class="homebar medal">${btn('home','回山坡','back','tarnish')}<button class="call" data-do="scroll">${icon('seal')}<span>${first?'青葉集齊，展開召令':'再看一次召令'}</span>${icon('next')}</button>${btn('queue','年輪','clock','tarnish')}</div>`;
 nodes.innerHTML=hot('scroll','展開召令',50,57,32,36)
}
function scrollLetter(){
 modal('scroll','樹下召令',`<div class="award">${icon('seal')}<small>第 ${s.round} 圈　·　本機紀念</small><h3>三封信都到了</h3><p>圖紙找到了下一雙手，小農的話也傳到了最後一字。<br>這一次，請妳見證兩張圖紙進入主線。</p></div>
  <div class="letters">${C.ids.filter(i=>RECORDS[i].merged).map(id=>btn('record',`#${id}　${C.subjects[id]}`,'branch','lite',`data-id="${id}"`)).join('')}</div>
  <p class="muted">上面兩筆已有 GitHub 合併紀錄。小農的遊戲進度另存，不改動原單，也不觸發分配。</p>
  <div class="actions">${btn('home','回山坡','back','lite')}${btn('glade','去樹下歇歇','leaf','primary')}</div>`,'伊甸園　·　山坡上的工作屋')
}
function gather(){
 enter('glade','glade');
 play.innerHTML=`<div class="homebar">${btn('home','回山坡','back','tarnish')}${btn('quiet','靜靜看一會','eye','tarnish')}${btn('mail','信鴿','paper','tarnish')}</div>`;
 nodes.innerHTML=hot('home','回到山坡',52,54,65,68)
}
function desk(which='ask',speaker=''){
  enter('desk',which);
  const leftHot=which==='ask'||which==='test',rightHot=which==='ask'||which==='guide';
  nodes.innerHTML=[
   hot('home','窗外 · 回山坡',10.8,22,20,39,'window'),
   hot('guideDesk',leftHot?'左席 · 請騎手拆題':'騎手 · 怎麼拆題',leftHot?25:29,leftHot?58:37,leftHot?19:22,leftHot?32:46),
   hot('testDesk',rightHot?'右席 · 請賽伯格示範':'賽伯格 · 怎麼試',rightHot?78:73,rightHot?58:38,rightHot?20:24,rightHot?31:50),
   hot('kid','小農 · 我想提問',50,47,17,40),
   hot('lesson','AI 農民 · 練習傳話',9,84,15.7,24,'deskbot'),
   hot('archive','木箱 · 翻其他圖紙',91.5,79,14,34),
   hot('voiceDraw','桌上的圖紙 · #180514 原單',which==='ask'?50:55,84,which==='ask'?25:49,19,'deskpage'),
   which==='guide'||which==='both'?hot('voiceDraw','騎手的圖紙 · #180514',28.5,65,14,14,'deskpage'):''
  ].join('');
  if(speaker){
   const words={ask:'小農　｜　我只說了一句，怎麼傳了兩次？',guide:'金髮騎手　｜　傳到了，跟等妳說完才傳，是兩件事。',test:'賽伯格　｜　請桌上的機器人陪妳試，注意中間那次停頓。'};
   notify(words[speaker],4000)
  }
 }
 function invite(side){
  const other=side==='test'?'guide':'test';
  const both=place===other||place==='both';
  desk(both?'both':side,side)
 }
function togglePose(key){
 let name=key==='red'?'賽伯格':'金髮騎手';
 s[key]=!s[key];save();sound('paper');renderHill();
 if(s[key])sky.burst(key==='red'?.135:.518,.58,12);
 $('#announce').textContent=name+(s[key]?'在樹下打坐。':'起身。')
}
function queue(){
 modal('queue','這一圈有幾張圖紙？',`<p class="lead">拖動時間，看四張圖紙陸續抵達。合併後，那只箱子就離開隊伍。</p>
  <div class="queueField"><div id="crates"></div><p id="statLine" role="status"></p></div>
  <div class="scrub">${small('prevQ','前一筆','back')}<input type="range" id="dateSlide" aria-label="這批圖紙的開啟與合併" min="0" max="${C.instants.length-1}" value="0">${small('nextQ','後一筆','next')}</div>
  <p class="muted">2026/12/31　UTC　·　只算這四份當時開啟的 PR。自選樣本，無法代表整個平台的待審量。</p>
  <h3>選一張，看它走過哪裡</h3>
  <div class="letters">${C.ids.map(id=>btn('history',`#${id}　${C.subjects[id]}`,'clock','lite',`data-id="${id}"`)).join('')}</div>`,'年輪　·　事件回放');
 scrub(queueIndex)
}
function scrub(i){
 queueIndex=Math.max(0,Math.min(i,C.instants.length-1));
 const ids=C.queueAt(queueIndex),t=C.instants[queueIndex],edge=C.ids.find(x=>RECORDS[x].created_at===t||RECORDS[x].merged_at===t);
 $('#dateSlide').value=queueIndex;
 $('#crates').innerHTML=ids.map(id=>`<button data-do="history" data-id="${id}" aria-label="回放 #${id}">${icon('box')}<small>#${id}</small></button>`).join('');
 $('#statLine').textContent=`${t.slice(11,19)}　#${edge} ${ids.includes(edge)?'送達':'已合併'}　·　開啟 ${ids.length} 份`;
 $('[data-do="prevQ"]').disabled=queueIndex===0;
 $('[data-do="nextQ"]').disabled=queueIndex===C.instants.length-1;
}
const destinations={box:[77,74],tree:[38,29],review:[28,55],author:[65,53],robot:[83,57],table:[55,55]};
const titles={box:'木箱',tree:'樹下',review:'審查席',author:'作者席',robot:'AI 農民',table:'工作桌'};
function story(id){
 enter('story','peace');replay={id,data:C.history(id),ix:0,running:false,timer:0};
 renderReplay();toggleReplay()
}
function renderReplay(){
 const {ix,data,id,running}=replay,e=data[ix];
 const scene=e.spot==='tree'?'honor':e.spot==='box'?'peace':e.spot==='robot'?'ask':'both';
 paint(scene);
 const [x,y]=destinations[e.spot];
 nodes.innerHTML=hot('read','看這張原單',x,y,14,16,'eventCard',titles[e.spot]);
 const el=nodes.firstElementChild;
 el.insertAdjacentHTML('afterbegin',`<em>${icon(e.spot==='tree'?'seal':'paper')}</em>`);
 if(ix&&!reduced.matches){
  const [px,py]=destinations[data[ix-1].spot];
  el.animate([{translate:`${(px-x)*view.offsetWidth/100}px ${(py-y)*view.offsetHeight/100}px`,rotate:'-16deg'},{translate:'0px 0px',rotate:'0deg'}],{duration:550,easing:'ease-out'})
 }
 play.innerHTML=`<div class="tray timeline">${label(`${RECORDS[id].repo}　#${id}`)}
  <p class="directive" role="status">${C.clock(e)}　${clean(e.name)}</p><div class="scrub">${small('prev','前一筆','back')}${small('auto',running?'暫停':'播放',running?'pause':'play')}
  <input type="range" id="storySlide" min="0" max="${data.length-1}" value="${ix}" aria-label="事件回放">${small('next','後一筆','next')} ${btn('queue','換一張','book','tarnish')}</div>
  <p class="smallTip">第 ${ix+1} 筆，共 ${data.length} 筆節選　·　2026/12/31 UTC</p></div>`;
 $('[data-do="prev"]').disabled=!ix;$('[data-do="next"]').disabled=ix===data.length-1;
}
function replayNext(){
 if(!replay?.running||pausedClock)return;
 clearTimeout(replay.timer);
 replay.timer=setTimeout(()=>{
  if(!replay?.running||pausedClock||mode!=='story')return;
  replay.ix++;
  if(replay.ix>=replay.data.length-1)replay.running=false;
  renderReplay();replayNext()
 },2450);
 handles.push(replay.timer)
}
function toggleReplay(){
 if(!replay)return;
 if(replay.ix===replay.data.length-1)replay.ix=0;
 replay.running=!replay.running;
 clearTimeout(replay.timer);renderReplay();replayNext()
}
function jump(i){
 if(!replay)return;
 clearTimeout(replay.timer);replay.running=false;
 replay.ix=Math.max(0,Math.min(replay.data.length-1,i));renderReplay()
}
function freezeTimers(value){
 const stop=value||document.hidden||overlay.open;
 if(pausedClock===stop)return;
 pausedClock=stop;
 if(journey?.running){
  cancelAnimationFrame(journey.frame);journey.last=0;
  if(!stop)journey.frame=requestAnimationFrame(voiceLoop)
 }
 if(replay){clearTimeout(replay.timer);if(!stop)replayNext()}
}

function full(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 else document.documentElement.requestFullscreen?.().catch(()=>notify('瀏覽器未開放全螢幕。'))
}
function read(){
 record(replay?.id||C.missions[mission]?.id||180514)
}
function closeAnd(fn){closeSheet();garden.classList.remove('watch','unsealed');fn()}
const commands={
 canopy:()=>canopy(0,2),fruit:()=>fruit(),layer:(i,b)=>canopy(Number(b.dataset.item),i),branchState:(i,b)=>canopy(i,Number(b.dataset.layer)),
 home:()=>closeAnd(home),mail,menu:book,pond:showPond,day:i=>selectDay(i),reset:askAgain,close:closeSheet,
 full,sound:()=>{s.sound=!s.sound;save();sound('tap');buildHeader();if(page==='menu')book();else notify(s.sound?'音效已開':'音效已關',1300)},
 role:i=>{s.role=i;save();overlay.querySelectorAll('[data-do="role"]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.id)===i));$('#roleText').textContent=roleLine()},
 slow:()=>{s.slow=!s.slow;save();if(journey&&!locked)voiceStep();book()},
 easy:()=>{if(!locked){s.slow=!s.slow;save();voiceStep()}},
 new:()=>{s={...s,parts:[0,0,0],opened:false,started:false,round:s.round+1};queueIndex=0;save();closeAnd(home)},
 start:i=>start(i),pass:(_,b)=>pass(b.dataset.side),voice:voiceTap,stamp:(i,b)=>stamp(i,b),treasure,scroll:scrollLetter,
 queue,prevQ:()=>scrub(queueIndex-1),nextQ:()=>scrub(queueIndex+1),
 history:i=>closeAnd(()=>story(i)),prev:()=>jump(replay.ix-1),next:()=>jump(replay.ix+1),auto:toggleReplay,
 archive,record:i=>record(i),read,voiceDraw:()=>record(180514),tab:(i,b)=>record(i,b.dataset.tab),
 glade:()=>closeAnd(gather),quiet:()=>garden.classList.add('watch'),
 desk:()=>desk('both'),kid:()=>desk('ask','ask'),lesson:()=>start(1),guideDesk:()=>invite('guide'),testDesk:()=>invite('test'),rider:()=>togglePose('gold'),fixer:()=>togglePose('red'),
 horse:()=>{sky.burst(.362,.532,24);notify(s.gold?'她在青果下打坐。點騎手，她會回到白馬身旁。':'點一下金髮騎手，讓她去樹下打坐。')},
 helper:()=>{sky.burst(.799,.494,20);modal('helper','AI 農民的筆記',`<p class="lead">機器留言後，還要等誰接手？</p><p>${C.remarks[355195]}</p><div class="actions">${btn('history','看回放','clock','lite','data-id="355195"')}${btn('start','去拼回信','seal','primary','data-id="2"')}</div>`,'工作屋　·　VS Code #355195')}
};
document.addEventListener('click',ev=>{
 if(garden.classList.contains('watch')){garden.classList.remove('watch');return}
 if(previewOnly(ev))return;
 const b=ev.target.closest('[data-do]');
 if(!b||b.disabled)return;
 if(hideClick&&b.classList.contains('slip')){hideClick=false;return}
 const a=b.dataset.do;
 if(locked&&mode==='hill')return;
 if(garden.classList.contains('unsealed'))return;
 if(locked&&mode==='work'&&!['home','sound','full'].includes(a))return;
 if(a!=='sound'&&a!=='mail'&&a!=='voice')sound('tap');
 commands[a]?.(Number(b.dataset.id),b)
});
document.addEventListener('input',ev=>{
 if(ev.target.id==='dateSlide')scrub(Number(ev.target.value));
 if(ev.target.id==='storySlide')jump(Number(ev.target.value))
});
document.addEventListener('keydown',ev=>{
 if(overlay.open)return;
 if(garden.classList.contains('watch')){garden.classList.remove('watch');ev.preventDefault();return}
 if(ev.key==='Escape'){
  if(mode!=='hill'){home()}else if(!locked)book();return
 }
 if(ev.ctrlKey||ev.metaKey||ev.altKey||ev.target.tagName==='INPUT')return;
 if(ev.code==='Space'&&(journey||replay)){
  if(!journey?.running&&ev.target.tagName==='BUTTON'&&ev.target.id!=='tap'&&ev.target.dataset.do!=='auto')return;
  ev.preventDefault();if(!ev.repeat)(journey?voiceTap:toggleReplay)();return
 }
 if(ev.repeat)return;
 if(ev.key.toLowerCase()==='f')full();
 if(mode==='work'&&mission===0&&!overlay.open){
  if(ev.key==='ArrowLeft')pass('review');
  if(ev.key==='ArrowRight')pass('author')
 }
 if(mode==='story'){
  if(ev.key==='ArrowLeft')jump(replay.ix-1);
  if(ev.key==='ArrowRight')jump(replay.ix+1)
 }
});
document.addEventListener('pointerdown',e=>{
 const slip=e.target.closest('.slip');
 if(!slip||locked||!e.isPrimary||e.button!==0)return;
 hideClick=false;drag={el:slip,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
 slip.setPointerCapture(e.pointerId)
});
function dropZone(e){
 return [...document.querySelectorAll('.seat')].find(b=>{const r=b.getBoundingClientRect();return e.clientX>=r.left-10&&e.clientX<=r.right+10&&e.clientY>=r.top-23&&e.clientY<=r.bottom+23})
}
document.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 let x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(x,y)<6)return;
 drag.moved=true;drag.el.style.transform=`translate(${x}px,${y}px) rotate(7deg)`;
 drag.el.classList.add('moving');const target=dropZone(e);
 document.querySelectorAll('.seat').forEach(b=>b.classList.toggle('near',b===target))
});
function drop(e){
 if(!drag||drag.id!==e.pointerId)return;
 const {moved,el}=drag;drag=null;
 el.style.transform='';el.classList.remove('moving');
 document.querySelectorAll('.near').forEach(b=>b.classList.remove('near'));
 if(!moved)return;
 hideClick=true;setTimeout(()=>hideClick=false,300);
 const t=dropZone(e);
 if(t&&e.type==='pointerup')pass(t.dataset.side,[e.clientX,e.clientY])
}
document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);
document.addEventListener('fullscreenchange',()=>{buildHeader();if(overlay.open&&page==='menu')book()});
document.addEventListener('visibilitychange',()=>freezeTimers(document.hidden));
overlay.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
overlay.addEventListener('click',e=>{if(e.target===overlay)closeSheet()});
let touchChoice=null,lastPointer='mouse';
function clearHint(){
 nodes.querySelectorAll('.over').forEach(el=>el.classList.remove('over'))
}
function markItem(el){
 if(el?.classList.contains('over'))return;
 clearHint();
 if(!el)return;
 el.classList.add('over');
 const tip=el.querySelector('.hint');
 if(!tip)return;
 tip.style.setProperty('--off','0px');
 const t=tip.getBoundingClientRect(),v=view.getBoundingClientRect();
 const drift=t.left<v.left+6?v.left+6-t.left:t.right>v.right-6?v.right-6-t.right:0;
 tip.style.setProperty('--off',drift+'px')
}
function previewOnly(e){
 if(!['hill','desk'].includes(mode)||overlay.open)return false;
 const el=e.target.closest('.hot');
 if(!el){touchChoice=null;clearHint();return false}
 if(!e.detail||lastPointer==='mouse'){touchChoice=null;clearHint();return false}
 if(el!==touchChoice){
  touchChoice=el;markItem(el);return true
 }
 touchChoice=null;clearHint();return false
}
document.addEventListener('pointerdown',e=>{lastPointer=e.pointerType||'mouse';if(lastPointer==='mouse')touchChoice=null},true);
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||overlay.open)return;
 const el=e.target.closest('#nodes .hot');
 markItem(el)
},{passive:true});
garden.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')clearHint()});
window.addEventListener('blur',()=>{clearHint();touchChoice=null});

function groveLight(){
 return `<svg id="grove" viewBox="0 0 1672 941" aria-hidden="true" preserveAspectRatio="none">
 <g class="kind"><path d="M352 413C345 285 284 289 225 221Q163 137 95 159M239 236Q264 112 183 84"/>
 <path d="M355 406C348 288 298 295 223 220Q163 138 95 159"/></g>
 <g class="count"><path d="M361 412C375 272 426 233 486 196Q577 136 680 108M502 189Q552 126 549 57"/>
 <path d="M366 405C380 271 424 233 486 196Q577 136 680 108"/></g>
 <g class="gem"><ellipse cx="861" cy="322" rx="11" ry="14"/><ellipse cx="882" cy="321" rx="11" ry="14"/></g></svg>`
}
function canopy(index,layer){
 const pending=C.instants.map((_,i)=>C.queueAt(i).length),rust=RECORDS[168410],code=RECORDS[355195];
 const approved=code.events.filter(e=>e.what==='approved'&&e.by==='User').length;
 const list=[
  ['工作流動',355195,'送審邀請、準備好送審、人工核准、合併，分成四件事。', `這張圖紙有 ${code.events.filter(e=>e.event==='review_requested').length} 次邀請、${approved} 筆人工核准、${code.events.filter(e=>e.event==='merged').length} 次合併。`],
  ['等待',168410,'這個專案有標籤，沿著標籤才知道在等誰。',C.moves.map(e=>C.roleName[e.side]).join(' → ')+'。首尾相同，中間換手兩次。'],
  ['返工',168410,'有更新版本的紀錄，還缺能對上要求的修改說明。',`分支有 ${rust.events.filter(e=>e.event==='head_ref_force_pushed').length} 次強制更新，返工次數待查。`],
  ['塞車',180520,'只看這批圖紙何時送達、何時離開。開啟中的圖紙也可能還沒準備好送審。','這四份的開啟數依序是 '+pending.join(' → ')+'。缺少完整待審名單，還看不出工作屋有沒有塞車。'],
  ['人機協作',355195,'機器留言和人核准分開看。要確認彼此有沒有回應，還得讀留言。',`機器審查意見 ${code.events.filter(e=>e.event==='reviewed'&&e.by==='Bot').length} 筆，人工核准 ${approved} 筆。`]
 ];
 const [item,id,kind,math]=list[index];
 modal('layers','樹冠上的這一圈',`
  <div class="tabs">${['哲學','數學','一起看'].map((name,i)=>btn('layer',name,null,'choice',`aria-pressed="${i===layer}" data-item="${index}" data-id="${i}"`)).join('')}</div>
  <div class="tabs activities">${list.map(([name],i)=>btn('branchState',name,null,'choice',`aria-pressed="${i===index}" data-layer="${layer}" data-id="${i}"`)).join('')}</div>
  <h3>${item}　·　${index===3?'四份圖紙':RECORDS[id].repo+' #'+id}</h3>
  ${layer===1?'':`<div class="branchNote"><b>哲學　·　怎麼分</b><span>${kind}</span></div>`}
  ${layer===0?'':`<div class="branchNote math"><b>數學　·　量到哪裡</b><span>${math}</span></div>`}
  <div class="actions">${btn('queue','年輪','clock','lite')}${index===3?btn('archive','看四張圖紙','book','primary'):btn('history','沿著圖紙走','play','primary',`data-id="${id}"`)}</div>`,'高頻活動　·　同一棵樹');
 overlay.classList.add('treePanel');overlay.dataset.layer=layer
}
function fruit(){
 const names=[['我是誰','提案人試打時，主線四通都沒交棒。分支五通都交給 Hermes。'],['西班牙語提問','前後各兩通都有交棒。分支有一通在對方說完前就交棒，後來又交了一次。']];
 modal('fruit','枝頭的兩顆果實',`<p class="lead">同一次修改，留下兩段不同的經過。</p>
  ${names.map(([n,v])=>`<div class="branchNote"><b>${n}</b><span>${v}</span></div>`).join('')}
  <p class="muted">這兩筆出自提案人的合成語音試打，在最後調整版本前留下。實際使用者受到什麼影響，原文沒有紀錄。</p>
  <div class="actions">${btn('record','查原始圖紙','paper','lite','data-id="180514"')}${btn('start','試一次傳話','wave','primary','data-id="1"')}</div>`,'Hermes　·　#180514');
 overlay.classList.add('witness')
}
if(location.hash==='#desk')desk('both');
else if(location.hash==='#glade')gather();
else home();
