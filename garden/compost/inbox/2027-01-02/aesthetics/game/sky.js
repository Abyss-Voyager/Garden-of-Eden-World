'use strict';
// 透明粒子層，山坡與人物的原畫固定。支援 WebGL 時僅上傳光點的位置、大小、亮度。
function GardenSky(node, reduced) {
 let w=0,h=0,last=0,frame=0,scene='hill',paused=false,extra=[],phase=0,context=null;
 // 同時留出坐姿和站姿的臉。飛過的浮塵和起身時的粒子也要避開。
 const hillFaces=[[.134,.542],[.518,.499],[.311,.484],[.589,.484],[.692,.50]];
 const dust=Array.from({length:72},(_,i)=>({x:Math.random(),y:Math.random(),speed:0.35+Math.random(),r:0.7+Math.random()*1.6,angle:i*3.81}));
 let draw;
 try{
  const gl=node.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
  if(!gl)throw Error('2d');
  const program=gl.createProgram();
  function compile(type,src){
   const s=gl.createShader(type);
   gl.shaderSource(s,src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('shader');
   gl.attachShader(program,s);gl.deleteShader(s);
  }
  compile(gl.VERTEX_SHADER,'attribute vec4 dotData; attribute vec3 rgb; varying vec4 c; void main(){gl_Position=vec4(dotData.xy*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);gl_PointSize=dotData.z;c=vec4(rgb,dotData.w);}');
  compile(gl.FRAGMENT_SHADER,'precision mediump float; varying vec4 c; void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=max(0.,1.-d);float core=1.-smoothstep(.025,.098,d);gl_FragColor=vec4(c.rgb,c.a*(.26*a*a+.74*core));}');
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('program');
  gl.useProgram(program);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  for (const [name,count,offset] of [['dotData',4,0],['rgb',3,16]]) {
   const ix=gl.getAttribLocation(program,name);
   gl.enableVertexAttribArray(ix);gl.vertexAttribPointer(ix,count,gl.FLOAT,false,28,offset);
  }
  draw=(pts)=>{gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,pts.length/7)};
  node.dataset.mode='webgl';
  node.addEventListener('webglcontextlost',ev=>{ev.preventDefault();node.style.visibility='hidden'});
  node.addEventListener('webglcontextrestored',()=>{fallback();size()});
 }catch{fallback()}
 function fallback(){
  let c=node.getContext('2d');
  if(!c){
   const repl=node.cloneNode(false);node.replaceWith(repl);node=repl;
   node.style.visibility='';c=node.getContext('2d')
  }
  draw=(pts)=>{
   if(!c)return;
   c.clearRect(0,0,w,h);
   for(let j=0;j<pts.length;j+=7){
    const x=pts[j]*w,y=pts[j+1]*h,s=pts[j+2]*.12;
    c.fillStyle=pts[j+4]===1?'#fff4a8':'#afebff';
    for(const r of [3,1]){c.globalAlpha=pts[j+3]*(r>1?.2:1);c.beginPath();c.arc(x,y,r*s,0,Math.PI*2);c.fill()}
   }
  };
  node.dataset.mode='2d'
 }
 function size(){
  const dpr=Math.min(1.75,window.devicePixelRatio||1);
  w=node.width=Math.min(2240,Math.round(node.clientWidth*dpr));h=node.height=Math.round(w*9/16)
 }
 size();new ResizeObserver(size).observe(node.parentElement);
 function burst(x=.5,y=.6,n=32){
  if(reduced.matches)return;
  extra=extra.slice(-220);
  for(let i=0;i<n;i++){
   const a=Math.random()*Math.PI*2,v=.03+Math.random()*.13;
   extra.push({x,y,vx:Math.cos(a)*v*.58,vy:Math.sin(a)*v-.13,t:0,end:.5+Math.random()*.98,r:1.55+Math.random()*2.4,c:i%5===2})
  }
 }
 function go(now){
  if(document.hidden||reduced.matches||paused){frame=0;draw([]);return}
  frame=requestAnimationFrame(go);
  const t=now*.001,dt=Math.min(.05,t-last);if(t-last<.030)return;last=t;
  const pts=[];const hill=['hill','peace','cyborg'].includes(scene);
  const light=(x,y,r,a,c=false)=>{
   if(hill && y>.39 && y<.64){
    for(const [cx,cy] of hillFaces){
     const d=((x-cx)/.024)**2+((y-cy)/.042)**2;
     if(d<=1)return;
     if(d<2)a*=d-1
    }
   }
   pts.push(x,y,r*w/260,Math.max(0,a),...(c?[.42,.97,1]:[1,.90,.52]))
  };
  for(const p of dust){
   const x=(p.x+t*p.speed*.009)%1,y=(2+p.y-(t*p.speed*.013)%1+Math.sin(p.angle+t*.6)*.012)%1;
   light(x,y,p.r,(.26+.23*Math.sin(p.angle+t*1.3))*(hill||scene==='honor'||scene==='glade'?1:.36))
  }
  if(hill){
   light(.195,.724,4,.2,true);
   light(.757,.774,4,.7*Math.pow(Math.max(0,Math.cos(t*1.7)),8));
   if(phase===3 && document.querySelector('.hot[data-do="treasure"].over')){
    for(let k=0;k<24;k++){
     const p=(k/24+t*.44)%1;
     light(.182+.041*Math.sin(k*1.9+p*2),.754-p*.18,2.1,Math.sin(p*3.14)*.85)
    }
   }
  }
  extra=extra.filter(p=>{
   p.t+=dt;p.vy+=.26*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
   light(p.x,p.y,p.r,Math.min(1,(p.end-p.t)*2),p.c);return p.t<p.end
  });
  draw(pts)
 }
 function resume(){if(!frame&&!document.hidden&&!reduced.matches&&!paused)frame=requestAnimationFrame(go)}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume);resume();
 return {burst,set:(name,k)=>{scene=name;phase=k;resume()},pause:(v)=>{paused=v;if(!v)resume()}}
}
// 只合成一次性的紙張、木質扣件與開箱聲，沒有背景播放。
function GardenSound(){
 let audio;
 function play(kind){
  if(!window.AudioContext)return;
  try{
   if(!audio)audio=new AudioContext();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
   const spec=({paper:[.16,1800,.13],wood:[.12,480,.31],no:[.18,230,.32],open:[.56,2800,.08],tap:[.08,870,.22]})[kind]||[.10,1100,.16];
   const [len,frequency,amp]=spec,n=Math.floor(audio.sampleRate*len);
   const buffer=audio.createBuffer(1,n,audio.sampleRate),p=buffer.getChannelData(0);
   for(let j=0;j<n;j++){
    const t=j/audio.sampleRate,x=t/len;
    const hiss=(Math.random()*2-1)*(kind==='paper'?Math.sin(x*9)**2:Math.exp(-8*x));
    const knock=Math.sin(6.283*frequency*t*(1-.18*x))*Math.exp(-12*x);
    p[j]=amp*(hiss+(kind==='paper'?0:knock*.6))*(1-x)
   }
   const source=audio.createBufferSource(),filter=audio.createBiquadFilter();
   source.buffer=buffer;filter.frequency.value=frequency*1.65;
   source.connect(filter).connect(audio.destination);source.start()
  }catch{ /* 裝置沒有音訊也可繼續 */ }
 }
 return play
}
