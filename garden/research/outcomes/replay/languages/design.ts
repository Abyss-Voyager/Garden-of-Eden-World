// Offline form construction only. The first 15 editions used different
// item orders and response codes. Reuse the exact question strings.
export const editions=['en','zh-Hant','de','th'] as const
export type Language=typeof editions[number]
export type Entry={item:number,code:string}
export type Form={sheet:string,language:Language,arm:'original'|'order'|'codes',rotation:number,block:number,items:Entry[]}
const codes=['B4','G2','W8','D5','Z1','K7','P9','S3']
const offset={en:0,'zh-Hant':1,de:7,th:11}
const positions=[3,1,7,5,2,6,0,4]
export function original(id:Language):Entry[] {
  return positions.map((p,i)=>({item:1+(p+offset[id])%8,code:codes[(3*i+2*offset[id])%8]}))
}
export function forms():Form[]{
  const rows:Form[]=[]
  function add(language:Language,arm:Form['arm'],block:number,rotation:number,items:Entry[]){
    rows.push({sheet:String(rows.length+1).padStart(3,'0'),language,arm,block,rotation,items})
  }
  for(let block=1;block<=8;block++){
    for(const id of editions)if(id!=='en')add(id,'original',block,0,original(id))
  }
  for(let block=1;block<=3;block++)for(let r=0;r<8;r++){
    for(const arm of ['order','codes'] as const)for(const id of editions){
      add(id,arm,block,r,codes.map((code,i)=>{
        const shifted=(i+r)%8
        return arm==='order'?{item:shifted+1,code:codes[shifted]}:{item:i+1,code:codes[shifted]}
      }))
    }
  }
  return rows
}

export function packet(row:Form,questions:readonly string[]){
  if(questions.length!==8||questions.some(s=>!s.trim())||row.items.length!==8 ||
     new Set(row.items.map(x=>x.code)).size!==8||new Set(row.items.map(x=>x.item)).size!==8||
     row.items.some(x=>!codes.includes(x.code)||!Number.isInteger(x.item)||x.item<1||x.item>8))
    throw Error('Incomplete sheet')
  return JSON.stringify(Object.fromEntries(row.items.map(x=>[x.code,questions[x.item-1]])))
}

export type Label='U'|'Y'|'N'|'C'|'missing'|'invalid'
export function decode(row:Form,text:string):Label[]{
  const invalid=()=>row.items.map(()=>'invalid' as const)
  if(!text.trim())return row.items.map(()=>'missing' as const)
  let reply
  try{reply=JSON.parse(text)}catch{return invalid()}
  // Do not silently take the last of two conflicting values for one code.
  // Accept only a flat JSON answer with plain unescaped property names.
  if(!reply||typeof reply!=='object'||Array.isArray(reply)||text.includes('\\')||
     Object.keys(reply).some(k=>!codes.includes(k))||
     (text.match(/"[^"]*"\s*:/g)??[]).length!==Object.keys(reply).length)return invalid()
  return row.items.map(({code})=>{
    if(!Object.hasOwn(reply,code))return 'missing'
    const v=reply[code]
    return v==='Y'||v==='N'||v==='U'||v==='C'?v:'invalid'
  })
}
