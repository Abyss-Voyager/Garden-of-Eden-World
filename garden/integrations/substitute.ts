// Optional comparison of public text data. No change to the inputs.
import {thirdEntry} from './two-entries'
if(import.meta.main){
  if(Bun.argv.length!==3||Bun.argv[2]!=='--fetch'){
    console.error('Usage: bun run integrations/substitute.ts --fetch')
    process.exitCode=2
  }else{
    try{console.log(JSON.stringify(await thirdEntry()))}
    catch{console.error('Public files unavailable, changed or inconsistent.');process.exitCode=1}
  }
}
