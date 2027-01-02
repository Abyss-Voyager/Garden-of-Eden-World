'use strict';
// 在遊戲資料夾執行 node --test cycle.test.cjs。只讀本機資料，不啟動瀏覽器或呼叫 gh。
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const pond=require('./update-pond.cjs');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const scripts=['records.js','pond.js','cycle.js','accents.js'].map(read).join('\n');
const {EdenCycle:C,POND,RECORDS, GardenAccents}=vm.runInNewContext(scripts+'\n;({EdenCycle, POND, RECORDS, GardenAccents})');
const plain=v=>JSON.parse(JSON.stringify(v));

test('同一張圖紙來回換手，五次事件分開讀',()=>{
 assert.deepEqual(plain(C.moves.map(e=>e.side)),['review','author','review']);
 assert.deepEqual(plain(C.steps.map(e=>C.describe(e))),['機器留下審查意見','準備送審','人工核准','人工核准','併入主線']);
 assert.ok(C.steps.every((e,i)=>i===0||C.steps[i-1].date<e.date));
 assert.equal(C.board.length,C.steps.length);
 assert.equal(C.steps[0].by,'Bot');
 assert.equal(C.steps.filter(e=>e.what==='approved'&&e.by==='User').length,2)
});
test('只數四張圖紙。結束時兩張有合併紀錄',()=>{
 assert.deepEqual(plain(C.instants.map((_,i)=>C.queueAt(i).length)),[1,2,3,4,3,2]);
 assert.deepEqual(plain(C.ids.filter(id=>RECORDS[id].merged)),[355195,180520]);
 for(const id of C.ids){
  const r=RECORDS[id];
  assert.equal(r.display_url,`https://github.com/${r.repo}/pull/${id}`);
  assert.equal(r.merged_at, r.events.find(e=>e.event==='merged')?.date??null);
 }
});
test('存檔限制進度，兩人可各自坐下或起身',()=>{
 const raw={parts:[9,-1,4.5],opened:true,red:false,gold:true,role:8};
 const s=C.restore(raw);
 assert.deepEqual(plain(s.parts),[3,0,0]);assert.equal(s.opened,false);assert.equal(s.red,false);assert.equal(s.gold,true);
 assert.equal(s.role,0);assert.equal(C.progress(s),1);
 assert.equal(C.restore({parts:[3,2,4],opened:true}).opened,false);
 const won=C.restore({parts:[3,2,5],opened:true,red:true,gold:false,role:2});
 assert.equal(C.progress(won),3);assert.equal(won.opened,true);assert.equal(won.gold,false);
 assert.deepEqual(plain(C.restore(null)),plain(C.blank()))
});
test('沒列出首頁不等於零。全庫合計、日期與首頁各自核對',()=>{
 assert.equal(POND.repo,'Abyss-Voyager/Garden-of-Eden-World');
 if(POND.days.length) assert.equal(POND.days.reduce((n,e)=>n+e[1],0),POND.total);
 else assert.deepEqual([POND.asOf,POND.home,POND.total],[null,null,null]);
 const root={path:'/'+POND.repo+'/',count:2},view={count:9,views:[{timestamp:'2027-01-01T00:00:00Z',count:9}]};
 const make=paths=>pond(paths,view,'2027-01-02T12:00:00Z');
 assert.equal(make([root]).repo,POND.repo);
 assert.equal(make([root]).home,2);
 assert.equal(make([{...root,count:0}]).home,0);
 assert.equal(make([root,root]).home,null);
 assert.equal(make([{path:root.path+'pull/4',count:8}]).home,null);
 assert.throws(()=>make([{...root,count:-1}]));
 assert.throws(()=>pond([],{...view,count:4},''));
 assert.throws(()=>pond([],{views:[...view.views,...view.views],count:18},''))
});
test('世界版池塘沒有快照時顯示薄霧，沒有日期也能打開',()=>{
 const code=read('garden.js');
 const src=code.slice(code.indexOf('function pondRing()'),code.indexOf('function home()'))+
           code.slice(code.indexOf('function showPond()'),code.indexOf('function selectDay('));
 let body;
 const render=(home)=>vm.runInNewContext(src+';if(POND.home===null)showPond();pondRing()',{
  POND:{...POND,home,days:[],asOf:null,total:null},btn:()=>'',
  modal:(_id,_title,content)=>{body=content}
 });
 assert.match(render(null),/mist/);
 assert.match(body,/還沒有流量資料/);
 assert.doesNotMatch(body,/NaN|undefined/);
 assert.equal(render(0),'');
 assert.match(render(10),/--breath/);
});
test('山坡分四個姿勢。工作桌只畫在席的兩位，打坐閉眼不畫虹膜',()=>{
 const host={innerHTML:''},draw=GardenAccents(host);
 const count=word=>(host.innerHTML.match(new RegExp('class="detail (gold|red|horse|robot) '+word,'g'))||[]).length;
 draw('peace',true);assert.equal(count('eyes'),0);
 assert.equal(count('lamps'),3);
 for(const pose of ['goldRest','goldWalk','redRest','redWalk'])assert.ok(host.innerHTML.includes('traces '+pose));
 for(const [scene,eyes,bands] of [['glade',0,2],['ask',0,0],['both',2,2],['guide',1,1],['test',1,1],['honor',2,2],['peace',0,2]]){
  draw(scene,false);assert.equal(count('eyes'),eyes);assert.equal(count('traces'),bands);
  assert.equal(count('lamps'),scene==='peace'?3:scene==='glade'?2:1);
  assert.equal((host.innerHTML.match(/class="rim"/g)||[]).length,eyes*2);
  assert.equal((host.innerHTML.match(/class="rise"/g)||[]).length,count('lamps'));
  const expected=({glade:'gladeHorse',honor:'honorHorse',peace:'meadowHorse'})[scene]||'deskBot';
  assert.ok(host.innerHTML.includes(expected));
  assert.doesNotMatch(host.innerHTML,/NaN|undefined/);
  const ids=Array.from(host.innerHTML.matchAll(/ id="([^"]+)"/g),m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for (const ref of host.innerHTML.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.includes(ref[1]))
 }
});
test('遊戲的腳本、圖檔、樣式都可離線讀取',()=>{
 const html=read('index.html');
 assert.match(html,/connect-src 'none'/);
 for(const [,file] of html.matchAll(/(?:src|href)="(?!data:)([^"]+)"/g)){
  assert.match(file,/^(assets\/)?[a-z.-]+$/);
  assert.ok(fs.statSync(path.join(__dirname,file)).isFile());
 }
 for(const image of ['ask','both','cyborg','glade','guide','hill','honor','original','peace','test']){
  const name=path.join(__dirname,'assets',image+'.png');
  assert.equal(fs.readFileSync(name).subarray(1,4).toString(),'PNG')
 }
});
