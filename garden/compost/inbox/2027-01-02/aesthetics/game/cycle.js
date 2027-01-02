'use strict';
// 回放採 GitHub 時間。遊戲的停頓、提示、按鍵都不會寫入這些紀錄。
const EdenCycle = (() => {
 const ids = [168410,180514,355195,180520];
 const missions = [
  {id:168410, sign:'paper',title:'誰來接手',line:'把圖紙送去下一雙手。',finish:'妳讓同一張紙走了個來回。',note:'Rust 這一天先等審查，再等作者，最後又等審查。兩端看來相同，中間有人接手了。'},
  {id:180514,sign:'wave',title:'等我說完',line:'看著聲波，幫小農傳話。',finish:'每句都傳到了，沒搶走最後一個字。',note:'提案人的西語試打前後都是兩通都轉交。新做法有一通太早轉了，後來又轉一次。這裡的節奏由遊戲模擬。'},
  {id:355195,sign:'seal',title:'散落的回信',line:'依照時間拼回工作屋的紀錄。',finish:'散開的五頁回到了同一封信裡。',note:'小幫手先留下意見，後來兩筆人工核准，最後才有合併紀錄。這份修改已經進入主線。'}
 ];
 const subjects={168410:'非同步函式只編譯一次',180514:'讓語音把問題交給 Hermes',355195:'移除重複的網路請求套件',180520:'更新桌面版的兩個測試'};
 const remarks={
  168410:'當天換過三次等待標籤。收到新提交的紀錄，還無法確認每一處修改都在回應前一則意見。',
  180514:'「我是誰」的轉交從 0/4 變成 5/5。西語試打前後都是 2/2，仍有一通太早交棒。試打在最後一次與主線對齊之前。',
  355195:'自動審查留了意見。兩筆人工核准和最後合併是各自的動作，紀錄無法證明核准是回應機器的哪句話。',
  180520:'兩個桌面測試跟上畫面變化。先合併，之後又多了標籤。貼標籤的時間不能當作合併時間。'
 };
 const roleName={review:'審查席',author:'作者席'};
 const moves=RECORDS[168410].events.filter(e=>e.event==='labeled' && Object.hasOwn(roleName,e.what.replace('S-waiting-on-','')) && e.what.startsWith('S-waiting-on-')).map(e=>({...e,side:e.what.slice(13)}));
 const steps=RECORDS[355195].events.filter(e=>['ready_for_review','reviewed','merged'].includes(e.event));
 const board=[
  {sign:'robot',caption:'機器留言'},{sign:'paper',caption:'準備送審'},
  {sign:'check',caption:'人工核准'},{sign:'check',caption:'人工核准'},{sign:'branch',caption:'併入主線'}
 ];
 const clock=e=>e.date.slice(11,19);
 const format=(d)=>d.replace('T',' ').replace('Z','');
 const status=r=>r.merged?'已合併':r.state==='closed'?'關閉未併':'仍開啟';
 function describe(e){
  const who=e.by==='Bot'?'機器':'參與者';
  switch(e.event){
   case 'labeled':return e.what.startsWith('S-waiting-on-')?'等待'+roleName[e.what.slice(13)]:who+'貼上 '+e.what;
   case 'unlabeled':return '移除 '+e.what;
   case 'assigned':return '指派工作';
   case 'head_ref_force_pushed':return '更新分支版本';
   case 'commented':return who+'留言';
   case 'ready_for_review':return '準備送審';
   case 'review_requested':return '發出審查邀請';
   case 'reviewed':return e.what==='approved'?'人工核准':who+'留下審查意見';
   case 'merged':return '併入主線';
   case 'closed':return '關閉修改單';
   default:return e.event;
  }
 }
 function place(e){
  if(e.event==='merged')return 'tree';
  if(e.event==='labeled'&&e.what==='S-waiting-on-author')return 'author';
  if(e.event==='labeled'&&e.what==='S-waiting-on-review')return 'review';
  if(e.by==='Bot')return 'robot';
  if(e.event==='reviewed'||e.event==='review_requested')return 'review';
  if(e.event==='head_ref_force_pushed')return 'author';
  return 'table';
 }
 function history(id){
  const r=RECORDS[id];
  return [{date:r.created_at,event:'new',name:'新圖紙送到工作屋',spot:'box'}].concat(r.events
   .filter(e=>!['unlabeled','assigned','closed'].includes(e.event))
   .map(e=>({...e,name:describe(e),spot:place(e)})))
 }
 // 固定選樣，求這幾張在該時刻已開、尚未關閉的數量。避免將開啟推斷為待審。
 function openAt(iso){
  return ids.filter(i=>{const r=RECORDS[i];return r.created_at<=iso && (!r.merged_at || r.merged_at>iso)})
 }
 const instants=[...new Set(ids.flatMap(i=>[RECORDS[i].created_at, RECORDS[i].merged_at]).filter(Boolean))].sort();
 function queueAt(n){return openAt(instants[n])}
 function blank(){return {parts:[0,0,0],opened:false,role:0,sound:false,slow:false,round:1,started:false,red:true,gold:true}}
 function restore(raw){
  const s=blank();
  if(!raw||typeof raw!=='object')return s;
  s.parts=[3,2,5].map((max,i)=>Number.isInteger(raw.parts?.[i])?Math.min(max,Math.max(0,raw.parts[i])):0);
  s.opened=!!raw.opened&&progress(s)===3;
  s.role=[0,1,2].includes(raw.role)?raw.role:0;
  s.red=raw.red!==false;s.gold=raw.gold!==false;
  s.sound=raw.sound===true;s.slow=raw.slow===true;
  s.started=raw.started===true||s.parts.some(Boolean);
  if(Number.isSafeInteger(raw.round)&&raw.round>0)s.round=raw.round;
  return s
 }
 const won=(s,i)=>s.parts[i]===[3,2,5][i];
 function progress(s){return missions.filter((m,i)=>won(s,i)).length}
 return {ids,missions,subjects,remarks,moves,steps,board,clock,format,status,describe,roleName,history,instants,queueAt,blank,restore,won,progress}
})();
