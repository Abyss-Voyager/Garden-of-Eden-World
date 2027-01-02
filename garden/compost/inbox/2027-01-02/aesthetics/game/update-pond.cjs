// 手動執行一次。使用現有 gh 的讀取權限，只有倉庫名稱及流量合計會寫入遊戲。
'use strict';
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const repo = 'Abyss-Voyager/Garden-of-Eden-World';
const get = name => JSON.parse(execFileSync('gh',['api','--hostname','github.com','--method','GET','repos/'+repo+'/traffic/'+name], {timeout:20000,encoding:'utf8',stdio:['ignore','pipe','pipe']}));
const number = v => {
  if(!Number.isSafeInteger(v)||v<0)throw new Error('回傳資料不完整');
  return v;
};
function snapshot(paths, views, now) {
  if (!Array.isArray(paths)|| !Array.isArray(views.views) || !views.views.length) throw new Error('缺資料');
  const hits=paths.filter(e=>e.path.replace(/\/$/,'').toLowerCase()==='/'+repo.toLowerCase());
  const home=hits.length===1 ? number(hits[0].count) : null;
  const days=views.views.map(e=>{
    if(!/^\d{4}-\d\d-\d\dT00:00:00Z$/.test(e.timestamp))throw new Error('無日期');
    return [e.timestamp.slice(0,10),number(e.count)];
  });
  const count=number(views.count);
  if(days.length>14 || days.some(([day],i)=>i>0 && day<=days[i-1][0]) || days.reduce((n,d)=>n+d[1],0)!==count)throw new Error('流量合計與日期不符');
  return {repo,asOf:now,home,total:count,days};
}
if(require.main===module){
  const filename=path.join(__dirname,'pond.js'),temp=filename+'.'+process.pid+'.tmp';
  try {
    const result=snapshot(get('popular/paths'),get('views?per=day'),new Date().toISOString());
    fs.writeFileSync(temp,'const POND = '+JSON.stringify(result,null,2)+';\n',{flag:'wx'});
    fs.renameSync(temp, filename);
    console.log('水池已更新，重新打開遊戲即可。近 14 天首頁 '+(result.home??'無法單列')+'，全庫 '+result.total+' 次瀏覽。');
  } catch {
    process.exitCode=1;console.error('未取得完整資料，舊快照保留。請確認 gh 可以讀取世界版的流量。');
  }
}
module.exports=snapshot;
