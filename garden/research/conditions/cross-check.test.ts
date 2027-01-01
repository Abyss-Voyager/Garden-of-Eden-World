import {expect,test} from 'bun:test'
import {groupedBounties,possibleRounding,sameUnit} from './cross-check'

test('an average of minima can differ from the minimum of averages',()=>{
  const table:Parameters<typeof sameUnit>[0]=[
    {parts:[900,600,900],domain:600,household:500,n:[100,100,100,100,100]},
    {parts:[600,900,900],domain:600,household:500,n:[100,100,100,100,100]},
    {parts:[600,null,900],domain:600,household:500,n:[100,0,100,100,100]}
  ]
  const v=sameUnit(table)
  expect(v).toEqual({complete:2,excluded:1,lower:2,range:[100,100],
    sumOfMinima:1200,minimumOfSums:1500,sumOfHouseholdEstimates:1000,differentSampleCounts:0})
  expect(()=>sameUnit([table[2]])).toThrow()
  expect(()=>sameUnit([{...table[2],n:[100,100,100,100,100]}])).toThrow()
  expect(()=>sameUnit([{...table[0],domain:900}])).toThrow()
  // The reported sample sizes may differ. Do not force an ordering on estimates.
  const other=sameUnit([{...table[0],household:620,n:[100,100,100,100,98]}])
  expect(other.lower).toBe(0)
  expect(other.differentSampleCounts).toBe(1)
})

test('two possible earlier tables can give identical rounded rows',()=>{
  // A smaller invented example. Five units before rounding, 5.02 after.
  const shown=[100,100,100,100,100,2]
  for(const [count,unit] of [[5,4],[10,2]]){
    const values=count===5?shown:[...Array(10).fill(50),2]
    expect(possibleRounding(values,200,1,count,unit))
      .toEqual({beforeThousandths:5000,afterHundredths:502,changed:0})
  }
  // Same rows and total before rounding. A different distribution is visible.
  const toy=[...Array(10).fill(50),2]
  expect(possibleRounding(toy,200,1,5,4)).toEqual(possibleRounding(toy,200,1,10,2))
  expect(possibleRounding(toy,200,1,2,10)).toEqual({beforeThousandths:5000,afterHundredths:500,changed:2})
  expect(()=>possibleRounding(shown,200,1,1,5)).toThrow()
  expect(()=>possibleRounding([0,100,100],100,1,1,2)).toThrow()
  expect(()=>possibleRounding([2,10],100,1,1,12)).toThrow()
})

test('one issue can carry several bounties, and the paper totals differ in opposite directions',()=>{
  const cols=Array.from({length:14},(_,i)=>'note'+i)
  const row=(n:string,value:string,label:string,id:string)=>[n,value,...cols,label,id].join(',')
  const header=row('I_B_cnt','I_B_total_value','Label','bountysource_issue_id')
  const testFile=[header,row('2','9','success','31'),row('1','4','fail','34')].join('\n')
  expect(groupedBounties(testFile)).toEqual({success:[1,2,9],fail:[1,1,4]})
  expect(()=>groupedBounties(testFile+'\n'+row('1','4','fail','31'))).toThrow()
  expect(()=>groupedBounties(testFile.replace('2,9','2,-9'))).toThrow()
  // Figure 4, table 2. These are printed comparisons, not received payments.
  expect(1508+1308+692-3509).toBe(-1)
  expect(218624+146435+41856-406425).toBe(490)
})

import {compatibleTotals} from './cross-check'

test('different prior totals above and below the displayed one match at every row',()=>{
  expect(compatibleTotals([0,250,100,200],250,1)).toEqual({rows:2,from:5492,through:5508,count:17})
  expect(compatibleTotals([0,250],250,1)).toEqual({rows:0,from:2500,through:2500,count:1})
  expect(()=>compatibleTotals([1,100],250,1)).toThrow()
  expect(()=>compatibleTotals([251],250,1)).toThrow()
  const toy=[...Array(75).fill(400000),...Array(8).fill(2500000),...Array(220).fill(0)]
  toy[0]+=4
  expect(compatibleTotals(toy,2500000,20000)).toEqual({rows:75,from:499999740,through:500000340,count:601})
})
