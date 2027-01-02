'use strict';
// 自繪信鴿。翅膀沿肩、腕、初級飛羽分段轉動；棲息時換成收翼姿勢。
function pigeon(tag){
 const white=tag+'w',shade=tag+'g';
 return `<svg viewBox="0 0 200 160" class="pigeon" aria-hidden="true" overflow="visible">
 <defs>
  <linearGradient id="${white}" x1=".32" y1="0" x2=".59" y2="1">
   <stop stop-color="#fffdf0"/><stop offset=".51" stop-color="#fffbef"/><stop offset=".8" stop-color="#e4e4fa"/><stop offset="1" stop-color="#adb0c9"/>
  </linearGradient>
  <linearGradient id="${shade}" x1=".4" y1="0" x2=".2" y2="1">
   <stop stop-color="#fffff9"/><stop offset=".72" stop-color="#eeeaf2"/><stop offset="1" stop-color="#b7b8d1"/>
  </linearGradient>
 </defs>
 <g fill="url(#${white})" stroke="#74645c" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
  <g class="wings far"><path d="M94 92Q73 44 37 13Q33 25 45 39L28 26Q24 31 41 55Q21 40 28 55Q39 78 72 104Z"/></g>
  <g class="tailBird"><path d="M119 98q58 10 78 23-4 5-14 4l9 6q-5 5-22 1l5 4q-25 1-64-16Z"/><path stroke="#bcbccc" d="M145 113l37 12m-45-7 33 14"/></g>
  <g class="feet" fill="none" stroke="#ae4b29" stroke-width="4">
   <path d="M72 127l-5 15 3 6m-17 4 17-4 7 5m-8-4-10 7m34-29-3 19-14 8m14-8 8 6m-7-5-5 9"/>
   <path stroke-width="1.6" stroke="#ffe0a3" d="M71 127l-5 15m26-12-3 15"/>
  </g>
  <path d="M49 70C53 87 29 90 41 117Q51 138 81 138L91 135Q132 135 151 109Q126 82 76 79L69 67Z"/>
  <g class="birdHead">
   <path d="M43 102Q36 91 39 78L32 62C28 41 45 30 61 35C84 40 76 66 85 79L93 84" stroke="none"/>
   <path d="M39 97Q35 90 38 77L32 62C28 41 45 30 61 35C84 40 76 66 85 79" fill="none"/>
   <path d="M17 67Q21 59 36 55L40 62Z" fill="#e99952" stroke-width="1.7"/><path d="M23 62l12-2" fill="none"/>
   <ellipse cx="36" cy="57" rx="5" ry="3" fill="#fff9e0" stroke-width="1.2"/>
   <g class="blink"><circle cx="51" cy="53" r="6.4" fill="#fbc185" stroke-width="1.1"/><circle cx="51" cy="53" r="4.8" fill="#292334" stroke="none"/><circle cx="49.3" cy="51.3" r="2" fill="white" stroke="none"/></g>
   <path d="M42 77q14 8 34-6l1 7q-18 14-36 5Z" fill="#14685b" stroke="#425952"/>
   <path d="M42 78q12 7 34-5" stroke="#f2d080" fill="none"/>
   <circle cx="45.5" cy="86" r="5.6" fill="#e6a640" stroke="#835725"/>
   <circle cx="44" cy="84" r="2.2" fill="#fff9ac" stroke="none"/>
  </g>
  <path d="M48 115q3 8 16 13" stroke="#ffffff" stroke-width="5" fill="none"/>
  <g class="folded">
   <path d="M69 100Q74 69 115 85Q142 97 173 120L158 121L163 125Q126 126 90 117Q70 113 69 100Z" fill="url(#${shade})"/>
   <path d="M94 91q8-3 37 8m-49 2q13 8 19 4l8 5 13 2 40 11m-52-23 44 17m-57-9 27 9m-37-8 18 7" fill="none" stroke="#beb9c2" stroke-width="1.9"/>
  </g>
  <g class="wings nearWing" fill="url(#${shade})">
   <path d="M70 93Q76 62 111 48L146 38L146 72Q116 109 84 109Q71 108 70 93Z"/>
   <g class="primaries"><path d="M107 52Q154 25 177 2Q183 11 161 36Q176 29 192 16Q194 22 168 48L196 33Q201 44 168 62L193 55Q194 69 161 75L180 76Q175 92 139 88Q116 95 95 94" />
    <path d="M118 66l43-30m-37 36 44-24m-39 29 39-15m-42 19 35-6m-56-10q1 12 11 9-1 10 10 7" fill="none" stroke="#b9afbf" stroke-width="2.6"/>
   </g>
   <path d="M88 88q6 4 13-2 6 5 11-2" stroke="#bbb9c2" fill="none"/>
  </g>
 </g>
 <g class="cargo" transform="translate(61 125) rotate(-6)" stroke="#8b5927" stroke-width="2"><rect width="50" height="31" rx="3" fill="#fff6d8"/><path d="M0 1l24 18L50 1" fill="#f7e3ba"/><circle r="5" cx="25" cy="17" fill="#b83e21"/></g>
 </svg>`
}
function arriveBird(el,instant){
 if(!el||instant)return;
 const w=el.parentElement.offsetWidth,h=el.parentElement.offsetHeight;
 el.classList.add('flyingIn');
 const route=[[-.257,-.33,.30,-6,0],[-.173,-.41,.51,-2,.22],[-.04,-.324,.92,9,.54],[.050,-.215,1.09,1,.73],[.037,-.111,1.07,-13,.84],[.01,-.031,1.08,-8,.94],[0,0,1,0,1]];
 const flight=el.animate(route.map(([x,y,s,r,k])=>({transform:`translate(calc(-50% + ${x*w}px),calc(-50% + ${y*h}px)) rotate(${r}deg) scale(${s})`,offset:k})),{duration:3070,easing:'ease-out'});
 const landed=()=>el.classList.remove('flyingIn');
 flight.onfinish=landed;flight.oncancel=landed
}
