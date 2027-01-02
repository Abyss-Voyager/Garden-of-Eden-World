'use strict';

// 原畫像素座標。逐眼保留視線和睫毛，表格各列是眼瞼內緣、中心、半徑與傾角。
const lensColors={
 gold:['#052531','#07694e','#17cca2','#acffe4'],
 red:['#0c1c44','#1457ac','#39cfff','#c2f8ff']
};
const lensShapes={
 both:{
  gold:[
   ['M567 318 Q578 316.9 590 314 C591 322 583 327.6 574 327.4 Q567 326.5 567 318Z',578,318.6,11.9,10.4,-12],
   ['M640 302.8 Q648 296.3 656 294 C655 302.3 647.7 309 640.5 308 Q639.5 306 640 302.8Z',647.3,300,8.2,9.4,27]],
  red:[
   ['M1094.6 317.8 Q1102.4 317.2 1110.3 319.4 Q1115 322.8 1114 328.5 C1104 332.7 1095 326 1094.6 317.8Z',1103,321.6,10.4,8.6,24],
   ['M1166.7 302.6 Q1177 298.1 1188.3 295 Q1192 304 1186.6 309.4 C1178.8 315.2 1168.7 312.1 1166.7 302.6Z',1177.5,303.4,11.8,10.4,-13]]
 },
 honor:{
  gold:[
   ['M490.5 232.7 Q499 233.9 507.7 235.2 C506 242.5 500.3 244.3 490.3 241 Q489 237 490.5 232.7Z',498.1,235.7,9.3,8,-2],
   ['M541.2 244.4 Q545.3 241.4 552 240.7 C551 248.9 546.4 253 540.5 250.3Z',545.6,245,5.8,7.4,25]],
  red:[
   ['M1186 257.4 Q1193 255.4 1200 255.5 L1203.1 261 C1197.4 268 1189.2 264.7 1186 257.4Z',1194.3,259.2,8.4,6.8,13],
   ['M1236.6 232.3 Q1245.7 228.2 1252.2 225.9 C1259.4 234.8 1252.4 239.7 1244.8 240.1 Q1238.7 239.7 1236.6 232.3Z',1245.4,232.2,9.8,8.7,-16]]
 }
};
function drawLens([rim,x,y,rx,ry,angle],who,id){
 const [ink,deep,bright,light]=lensColors[who];
 const facets=Array.from({length:18},(_,i)=>`<path transform="rotate(${i*20})" fill="${i%4===0?light:i%3?bright:ink}" opacity="${i%2?.57:.33}" d="M-7 65L-11 88L-4 93L10 87L8 72L3 65Z"/>`).join('');
 return `<defs><clipPath id="lid${id}"><path d="${rim}"/></clipPath>
 <linearGradient id="iris${id}" x1=".33" x2=".56" y1=".18" y2="1"><stop stop-color="${ink}"/><stop offset=".45" stop-color="${deep}"/><stop offset=".84" stop-color="${bright}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>
 <g clip-path="url(#lid${id})">
  <path d="${rim}" fill="${ink}"/>
  <g transform="translate(${x} ${y}) rotate(${angle}) scale(${rx/100} ${ry/100})">
   <circle r="98" fill="url(#iris${id})"/>
   ${facets}
   <g fill="none">
    <circle r="80" stroke="${ink}" stroke-width="7" opacity=".75" stroke-dasharray="43 6 16 15 11 10"/>
    <circle class="rim" r="59" stroke="${light}" stroke-width="8.6" stroke-dasharray="53 13 81 22 109 13 50 31" opacity=".83"/>
    <circle r="43" stroke="${ink}" stroke-width="10"/>
    <path stroke="${light}" opacity=".67" stroke-width="4" d="M-90 6H-72L-62 18H-51 M80 -32L68 -15V8H56 M10 90V75L18 66"/>
   </g>
   <circle r="37" fill="#041122"/>
   <path fill="#0b1338" opacity=".19" d="M-98 -100H98V12 Q0 -15 -98 13Z"/>
   <path fill="${light}" opacity=".76" d="M-52 60L-43 43L-35 63L-42 75Z"/>
   <circle cx="57" cy="18" r="8.3" fill="#ffbd68"/>
   <ellipse cx="-31" cy="-17" rx="17" ry="14" fill="#fff" opacity=".96"/>
   <circle cx="-7" cy="-28" r="5" fill="#f6fffd"/>
   <ellipse cx="13" cy="74" rx="21" ry="6.2" opacity=".52" fill="#e0fffd"/>
   <path class="jump" pathLength="1" fill="none" stroke="${light}" stroke-width="14" d="M-80 -5L-74 24L-47 25L-27 46H22L61 14L76 12V-30"/>
   <circle r="96" fill="none" stroke="${ink}" stroke-width="9"/>
  </g>
 </g>`;
}
// 大臂、手腕各有自己的線。金髮沿著原有金飾走，紅髮沿著肌理分岔。
const gardenTraces={
 deskGold:[
  [5.6,'M251 518 C265 505 319 529 321 552'],
  [3.8,'M259 509 C271 496 323 524 326 539'],
  [4.8,'M277 608 C259 641 288 666 308 654'],
  [3.6,'M287 602 C271 632 297 653 319 644']
 ],
 deskRed:[
  [4.2,'M1384 437 C1400 455 1427 451 1428 484 Q1429 501 1419 540 L1454 579'],
  [3.8,'M1389 532 Q1404 539 1419 540'],
  [4.5,'M1468 604 C1477 620 1442 631 1425 637 C1407 636 1378 624 1365 633 L1341 654 L1323 654'],
  [3.5,'M1425 637 Q1469 653 1416 679']
 ],
 gladeGold:[
  [5.4,'M356 518 C363 511 394 513 403 523'],
  [4.2,'M357 509 C366 503 394 504 403 514'],
  [4.6,'M306 637 C319 626 345 651 331 663'],
  [4.6,'M600 659 C590 646 611 627 623 634']
 ],
 gladeRed:[
  [4.1,'M1346 464 C1363 478 1377 481 1360.7 533 Q1367 548 1373 573'],
  [3.8,'M1338 519 Q1346 529 1361 533'],
  [4.2,'M1358 617 C1366 595 1389 598 1397 617 Q1406 635 1428 641']
 ],
 honorGold:[
  [5.9,'M263 490 C268 473 320 484 324 507'],
  [4.1,'M276 469 Q304 455 328 486'],
  [4.5,'M179 494 Q189 510 211 505'],
  [5.6,'M524 500 Q561 503 564 480'],
  [4.2,'M519 491 Q551 502 559 472']
 ],
 honorRed:[
  [5.2,'M1428 434 C1439 453 1479 462 1435 517 L1441 569'],
  [4,'M1412 498 Q1420 512 1435 517'],
  [4.5,'M1447 631 L1420 609 C1430 595 1392 564 1362 556 L1313 543'],
  [3.5,'M1420 609 Q1398 612 1398 592 Q1394 574 1362 556 L1338 548 L1321 515']
 ],
 goldRest:[
  [2.5,'M839 519 Q842 517.8 845 518.5'],[2.5,'M883 519 Q886 517 889 518.5'],
  [1.95,'M826 546 Q830 546 828 551'],[1.95,'M903 551 Q903 547 906 546']
 ],
 redRest:[
  [1.8,'M240.6 547 L244.4 554 L243.4 559.4 L247.1 571.4 L260.6 583.4'],
  [1.4,'M245.9 556 L243.4 559.4'],[1.5,'M249.5 572 L253 576.5 L250.4 576.5']
 ],
 goldWalk:[
  [2.3,'M501.4 504 Q506 503 511.8 506.5'],
  [2.5,'M506.7 544.4 Q510.8 542.6 513.7 542.5'],
  [1.9,'M555.5 476 Q557.5 479 561 478.2']
 ],
 redWalk:[
  [1.95,'M1008.4 487 L1009.4 493.5 L1012.4 499 L1012.1 504.6 L1016.7 512.5 L1017.9 520.8 L1022.2 532.5'],
  [1.35,'M1016.7 512.5 L1019.4 511.4 L1019.3 508.9']
 ]
};
// 同一個身體用同一個起伏。馬的每個姿勢分開描，機器維持青色。
const lampPaths={
 meadowHorse:[
  [3.1,'M590 423 Q603 426 611 442'],[4.2,'M602 431 L607 435'],[2.1,'M615 456 L617 462'],
  [5.1,'M588 487 Q600 493 601 500 Q603 494 610 490'],
  [7.3,'M601 499 L601 506'],[4.5,'M623 507 Q637 494 644 485'],
  [2.2,'M649 470 L650 475'],[2.8,'M691 487 L691.5 489'],
  [3.5,'M582 572 L580.5 591'],[3.6,'M619 572 L619 591'],
  [2.0,'M666 573 L665.1 589'],[3.6,'M678 566 L677 586']
 ],
 gladeHorse:[
  [3.3,'M111 220 Q135 232 140 248 L146 263'],
  [3.7,'M140 248 Q143 236 154 232'],
  [3.6,'M97 231 C91 252 116 243 130 254'],[3,'M91 252 L101 266'],
  [3.6,'M211 250 C226 259 229 255 232 267'],
  [2.4,'M220 227 Q231 232 238 244'],
  [2.8,'M266 255 L283 264'],[2.8,'M272 268 Q294 275 296 287'],
  [2.3,'M279 285 L290 302'],[3.5,'M210 298 L217 315'],[1.8,'M98 308 L110 296'],
  [3.0,'M87 329 L85 350'],[3.1,'M140 333 L151 353'],
  [3.6,'M218 337 L213 357'],[3.0,'M259 337 L264 355']
 ],
 honorHorse:[
  [1.85,'M40 392 L52 398'],[1.55,'M49 383 L58 391 L63 386'],
  [1.75,'M99 390 L113 399'],[1.5,'M104 377 L112 383'],
  [1.35,'M101 425 L102 430']
 ],
 redRestCalf:[[1.65,'M190 607 Q200 610 215 613']],
 redGladeCalf:[[6.4,'M1131 740 C1182 748 1212 778 1267 789']],
 meadowBot:[[3.8,'M1322 464 L1321.7 469'],[3.8,'M1334.5 470 Q1336.8 462 1337.6 471.4'],[2.3,'M1363 472 L1363 474']],
 deskBot:[[8.4,'M155.4 746.2 L164.2 764.2'],[7.1,'M184.6 732.7 L192.6 751']]
};
function GardenAccents(host){
 let previous='';
 return (scene,hill)=>{
  // 山坡的角色會單獨起身。回放則使用當頁實際的姿勢。
  const key=hill?'poses':scene;
  if(previous===key)return;
  previous=key;
  const bits=[],dw=scene==='peace'||scene==='hill'?1670:scene==='test'?1671:1672;
  let serial=0;
  function patch(who,zone,rect,body,pose='',h=941){
   const [x,y,w,k]=rect;
   bits.push(`<svg class="detail ${who} ${zone} ${pose}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="${rect.join(' ')}" style="left:${100*x/dw}%;top:${100*y/h}%;width:${100*w/dw}%;height:${100*k/h}%">${body}</svg>`)
  }
  function lamps(who,part,box,pose='',h=941,shift=''){
   const leds=lampPaths[part];
   const rgb=who!=='robot';
   const line=(size,klass)=>leds.map(([w,d])=>`<path d="${d}" stroke-width="${w*size}" class="${klass}"/>`).join('');
   const id='shine'+serial++;
   const colors=who==='red'?['#87f7ff','#ffabd9','#95efff']:['#bfa2ff','#85f6ff','#d6bcff'];
   const strip=rgb?`url(#${id})`:'#9cffff';
   const body=`<defs><linearGradient id="${id}" x1=".1" x2=".6" y1="0" y2="1">
    ${colors.map((color,i)=>`<stop offset="${i/2}" stop-color="${color}"/>`).join('')}
    </linearGradient></defs>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"${shift?` transform="${shift}"`:''}>
     <g class="low" stroke="#0e284a">${line(1.12,'shade')}</g>
     <g class="rise" stroke="${strip}">
      <g opacity=".15">${line(2.45,'aura')}</g>
      <g opacity=".35">${line(1.34,'emission')}</g>
      <g opacity=".85">${line(.79,'litLine')}</g>
      <g opacity="${rgb?.59:.2}" stroke="#f2ffff">${line(rgb?.42:.9,'shine')}</g>
     </g>
    </g>`;
   patch(who,'lamps '+part,box,body,pose,h)
  }
  function wire(who,part,box,pose='',h=941,shift=''){
   const id='silk'+serial++;
   const paths=gardenTraces[part].map(([size,d],i)=>`<g stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke-width="${size*2.05}" opacity=".14" stroke="url(#${id})"/>
    <path d="${d}" stroke-width="${size*(who==='gold'?.84:1)}" stroke="url(#${id})"/>
    <path d="${d}" stroke-width="${size*.57}" class="hue"/>
    ${i%2===0?`<path class="jump" d="${d}" pathLength="1" stroke="#f6ffff" stroke-width="${size*.86}"/>`:''}
   </g>`).join('');
   const stops=who==='gold'?['#ffce77','#79ffd6','#95eaff','#ffb2df']:['#b091ff','#ff8dd9','#74ffff','#98a1ff'];
   const body=`<defs><linearGradient id="${id}" x1="0" y1=".2" x2="1" y2=".5">${stops.map((c,i)=>`<stop offset="${i/3}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
   <g fill="none"${shift?` transform="${shift}"`:''}>${paths}</g>`;
   patch(who,'traces',box,body,pose,h)
  }
  function face(who,box,shift=''){
   const faces=lensShapes[scene==='honor'?'honor':'both'][who];
   const body=faces.map(l=>drawLens(l,who,serial++)).join('');
   patch(who,'eyes',box,shift?`<g transform="${shift}">${body}</g>`:body)
  }
  // 遠景的臉完全用原畫。站立與打坐都不建立眼睛光層。
  if(hill||scene==='peace'){
   lamps('horse','meadowHorse',[561,409,150,196],'',942);
   lamps('robot','meadowBot',[1306,452,70,42],'',942);
   lamps('red','redRestCalf',[180,596,46,24],hill?'redRest':'',942);
   wire('red','redRest',[235,538,36,54],hill?'redRest':'',942);
   wire('gold','goldRest',[812,509,107,54],hill?'goldRest':'',942);
   if(hill){
    wire('red','redWalk',[999,477,35,67],'redWalk');
    wire('gold','goldWalk',[491,465,80,88],'goldWalk');
   }
  }else if(scene==='glade'){
   lamps('horse','gladeHorse',[72,205,238,169]);
   lamps('red','redGladeCalf',[1104,715,185,92]);
   wire('red','gladeRed',[1323,452,119,202]);
   wire('gold','gladeGold',[295,490,340,186])
  }else if(scene==='honor'){
   lamps('horse','honorHorse',[28,365,105,78]);
   wire('red','honorRed',[1302,418,174,230]);
   wire('gold','honorGold',[163,445,415,95]);
   face('gold',[480,219,88,44]);face('red',[1177,215,92,59])
  }else{
   lamps('robot','deskBot',[127,710,94,84],'',941,scene==='ask'?'translate(-2 0)':'');
   if(scene==='both'||scene==='guide'){
    wire('gold','deskGold',[230,485,125,192],'',941,scene==='guide'?'translate(2 0)':'');
    face('gold',[555,280,115,64],scene==='guide'?'translate(1 0)':'')
   }
   if(scene==='both'||scene==='test'){
    wire('red','deskRed',[1308,424,175,268],'',941,scene==='test'?'translate(-1 0)':'');
    face('red',[1080,280,127,64],scene==='test'?'translate(-1 0)':'')
   }
  }
  host.innerHTML=bits.join('');
 }
}
