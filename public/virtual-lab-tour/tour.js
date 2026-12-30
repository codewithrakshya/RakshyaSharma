"use strict";
// This public page contains static illustrative data and canvas playback only.
// It has no network requests, authentication, live agent integrations, or task APIs.
const roles=[
  {
    "id": "dot",
    "name": "Dot",
    "title": "Lab Manager",
    "short": "Manager",
    "desc": "Turns ideas into plans, keeps tasks organized, and tracks decisions.",
    "hair": "#46392d",
    "skin": "#dda876",
    "shirt": "#587b5c",
    "style": 1,
    "x": 82,
    "y": 92
  },
  {
    "id": "lit",
    "name": "Mira",
    "title": "Literature Scientist",
    "short": "Literature",
    "desc": "Reads the literature, checks evidence, and asks what is still unknown.",
    "hair": "#473329",
    "skin": "#ad744f",
    "shirt": "#b99050",
    "style": 2,
    "x": 228,
    "y": 92
  },
  {
    "id": "stat",
    "name": "Sia",
    "title": "Statistical Geneticist",
    "short": "Genetics",
    "desc": "Connects ideas to testable hypotheses and sound statistical models.",
    "hair": "#252f32",
    "skin": "#dfa77d",
    "shirt": "#607e91",
    "style": 0,
    "x": 372,
    "y": 92
  },
  {
    "id": "eng",
    "name": "Ari",
    "title": "Bioinformatics Engineer",
    "short": "Engineering",
    "desc": "Builds reproducible research pipelines and checks data quality.",
    "hair": "#6a4b34",
    "skin": "#c89263",
    "shirt": "#577f73",
    "style": 0,
    "x": 518,
    "y": 92
  },
  {
    "id": "write",
    "name": "Maya",
    "title": "Scientific Writer",
    "short": "Writing",
    "desc": "Makes complex science clear without overstating the evidence.",
    "hair": "#362824",
    "skin": "#edb78a",
    "shirt": "#bd7773",
    "style": 2,
    "x": 82,
    "y": 323
  },
  {
    "id": "review",
    "name": "Tia",
    "title": "Independent Reviewer",
    "short": "Review",
    "desc": "Questions assumptions, identifies bias, and challenges conclusions.",
    "hair": "#5a4b3d",
    "skin": "#ab734f",
    "shirt": "#8163a0",
    "style": 0,
    "x": 228,
    "y": 323
  },
  {
    "id": "mentor",
    "name": "Zia",
    "title": "Research Mentor",
    "short": "Mentor",
    "desc": "Explains concepts, builds understanding, and encourages learning.",
    "hair": "#7b503b",
    "skin": "#e1aa80",
    "shirt": "#a57a4d",
    "style": 2,
    "x": 372,
    "y": 323
  },
  {
    "id": "human",
    "name": "Rakshya",
    "title": "Researcher",
    "short": "Researcher",
    "desc": "Brings these perspectives together and makes the scientific decisions.",
    "hair": "#2d2726",
    "skin": "#c68759",
    "shirt": "#37664c",
    "style": 2,
    "x": 518,
    "y": 323
  }
];
const stageOrder=["dot","lit","stat","eng","review","write","mentor","human"];

const shortLines=[
 "Let’s define the question.",
 "What do the studies say?",
 "Let’s test the interaction.",
 "Can we repeat the checks?",
 "Could sample size matter?",
 "Let’s stick to the evidence.",
 "How would you explain it?",
 "I’ll review the assumptions."
];
// Point from the clear space over the table toward each seat.
const callouts=[[39,66,'left'],[37,71,'top'],[50,71,'top'],[63,71,'top'],
 [61,66,'right'],[34,81,'left'],[66,81,'right'],[50,81,'bottom']];
const sample=[
  [
    "Let's turn this into a question we can actually answer.",
    "Dot frames an illustrative study and defines the scope.",
    "Define the question",
    "Does a polygenic score associate differently with Alzheimer's disease by sex?",
    "Specify the outcome and population"
  ],
  [
    "Before we model it, what does the literature actually tell us?",
    "Mira checks the literature and identifies evidence gaps.",
    "Review the evidence",
    "Study the existing findings and their limits.",
    "Check population, phenotype and prior methods"
  ],
  [
    "A difference in p-values isn't a difference in effects. Let's test the interaction.",
    "Sia converts the question into a testable model.",
    "Specify the model",
    "PRS + sex + PRS × sex + covariates",
    "Outcome: Alzheimer’s disease status"
  ],
  [
    "I want the quality checks to be reproducible before we trust the model.",
    "Ari outlines synthetic inputs, allele checks and reproducibility documentation.",
    "Plan quality checks",
    "Validate allele alignment, missingness and score scaling.",
    "Record versioned inputs and methods"
  ],
  [
    "Could ancestry or sample imbalance explain what we're seeing?",
    "Tia challenges possible confounding, power and interpretation.",
    "Challenge the assumptions",
    "Could ancestry structure, selection or power drive the result?",
    "Review sensitivity analyses and multiplicity"
  ],
  [
    "Let's say what the evidence supports, and no more.",
    "Maya outlines clear reporting and avoids claiming a result before evidence exists.",
    "Communicate the evidence",
    "Report estimates, confidence intervals and limitations.",
    "Separate hypotheses from findings"
  ],
  [
    "Could we explain that interaction from first principles?",
    "Zia makes sure the researcher can defend the analysis and learn from uncertainty.",
    "Teach it back",
    "What would a null PRS × sex interaction mean?",
    "Distinguish association from causation"
  ],
  [
    "I'll decide whether the methods and assumptions are ready for real analysis.",
    "The researcher retains responsibility for scientific decisions. No actual study or claim is approved here.",
    "Researcher review",
    "What evidence and assumptions can I defend?",
    "Record questions and limitations before proceeding"
  ]
];
const project="sex";const W=600,H=438;
const $=id=>document.getElementById(id),ctx=$("office").getContext("2d"),pc=$("portrait").getContext("2d"),sc=$("speakerPortrait").getContext("2d");
const byId=id=>roles.find(r=>r.id===id);
let motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let meeting=false,playing=false,finished=false,selected="dot",speakerIndex=0,meetingStart=0,meetingEnd=0,timer=null,focused=false;
// Pink 3D office. A tiny logical canvas preserves hard-edged sprites at any display size.
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function line(c,x1,y1,x2,y2,col,lw=1){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(Math.round(x1)+.5,Math.round(y1)+.5);c.lineTo(Math.round(x2)+.5,Math.round(y2)+.5);c.stroke()}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function rnd(n){return ((Math.sin(n*92.134+7.31)*9182.22)%1+1)%1}
function shadow(c,x,y,w,h){rect(c,x+3,y+3,w,h,"#37483a22")}
function plant(c,x,y,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);rect(c,-8,0,17,5,"#52654b60");rect(c,-6,-10,13,12,"#824f37");rect(c,-8,-12,17,4,"#b88157");rect(c,-5,-8,11,8,"#a36c48");rect(c,-1,-27,2,18,"#486044");poly(c,[[-2,-14],[-13,-19],[-16,-29],[-10,-29],[-1,-23]],"#476d43");poly(c,[[1,-14],[11,-18],[15,-29],[8,-26],[2,-22]],"#5b8950");poly(c,[[-1,-22],[-5,-32],[0,-38],[5,-32],[3,-23]],"#80a765");rect(c,-12,-25,3,3,"#9abb73");rect(c,8,-24,3,3,"#a8c182");c.restore()}
function shelf(c,x,y,w=42){shadow(c,x,y,w,37);rect(c,x,y,w,37,"#654e3e");rect(c,x+2,y+2,w-4,33,"#ba9670");for(let row=0;row<2;row++){let xx=x+5;const cc=["#9e6652","#6e8c65","#738b93","#bc9b5e","#d4c8a2"];while(xx<x+w-6){const k=Math.round(rnd(xx+row*22)*4),hh=9+Math.round(rnd(xx+row*6)*3);rect(c,xx,y+16+row*16-hh,4,hh,cc[k]);rect(c,xx+1,y+17+row*16-hh,1,hh-3,"#e9d7ad55");xx+=5}rect(c,x+2,y+16+row*16,w-4,3,"#7e6049")}}
function windowFrame(c,x,y,w=85){rect(c,x-3,y-3,w+6,44,"#c7a0b5");rect(c,x,y,w,39,"#f6e8e4");rect(c,x+3,y+3,w-6,32,"#a4c6be");rect(c,x+3,y+21,w-6,14,"#c8d4ae");poly(c,[[x+3,y+31],[x+17,y+17],[x+29,y+29],[x+39,y+19],[x+60,y+33],[x+w-3,y+27],[x+w-3,y+35],[x+3,y+35]],"#8db19a");for(let j=0;j<3;j++){rect(c,x+6+j*21,y+6,12,2,"#d5e4d4");rect(c,x+8+j*21,y+8,16,2,"#d5e4d4")}rect(c,x+w/2-1,y+2,3,34,"#f4e4e5");rect(c,x+2,y+18,w-4,2,"#f4e4e5");rect(c,x-4,y+36,w+8,5,"#fff1e7");rect(c,x-4,y+41,w+8,2,"#c49eac")}
function poster(c,x,y,w,h,type){rect(c,x-1,y-1,w+2,h+2,"#b58fa3");rect(c,x,y,w,h,"#f1e7c7");rect(c,x+3,y+3,w-6,h-6,"#fbf7e4");if(type==="dna"){for(let a=0;a<h-11;a+=3){let dx=Math.round(Math.sin(a/4)*5);rect(c,x+w/2+dx-1,y+5+a,3,3,"#5e907a");rect(c,x+w/2-dx-1,y+5+a,3,3,"#bc8669");line(c,x+w/2+dx,y+6+a,x+w/2-dx,y+6+a,"#b9b9a9")}}else{line(c,x+6,y+h-8,x+w-5,y+h-8,"#90a58c");line(c,x+6,y+6,x+6,y+h-8,"#90a58c");for(let a=0;a<w-13;a+=3)rect(c,x+8+a,y+8+Math.round(rnd(a+9)*(h-19)),2,2,["#648c79","#b98956","#789f8a"][a%3]);}}
function portrait(c,x,y,h,r,self,walking,wave=false){
 const reduce=!motion,i=self?7:roles.findIndex(v=>v.id===r.id),t=reduce?0:performance.now()/1000,phase=t*2.6+i*1.8;

 const skin=r.skin,hair=r.hair,shirt=['#be6686','#d78c66','#8985bf','#718ca5','#c67994','#a76778','#729d93','#9a4769'][i];
 function oval(x,y,w,h,color,rot=0){c.beginPath();c.ellipse(x,y,w,h,rot,0,Math.PI*2);c.fillStyle=color;c.fill()}
 function stroke(x,y,u,v,width,color){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()}
 c.save();c.translate(x,y);c.scale(h/100,h/100);
 oval(0,-3,28,6,'#71385430');
 const step=walking?Math.sin(t*10)*6:0;
 for(const side of [-1,1]){stroke(side*8,-24,side*9,-9+side*step,11,'#57435e');oval(side*10,-6+side*step,8,4,'#fff3ea')}
 c.translate(0,Math.sin(phase)*1.8+(wave?3*Math.sin(t*9):1.5*Math.sin(t*5))-Math.abs(step)/2);
 if([0,2,4,7].includes(i))oval(0,-56,30,31,hair);
 oval(0,-33,19,21,shirt);oval(0,-46,9,6,'#fff3ec');
 for(const side of [-1,1]){
 c.save();c.translate(side*15,-41);c.rotate(side===1&&wave?-2.02+.33*Math.sin(t*12):side*(-.35+.16*Math.sin(phase)));
 stroke(0,0,0,16,11,shirt);oval(0,19,5,5.6,skin);c.restore()}
 c.translate(0,-69);c.rotate(.065*Math.sin(phase*.7)+(wave?.1:0));
 if(i===0||i===5||self)oval(-12,-25,14,12,hair);
 if(i===1||i===6)for(const side of [-1,1])oval(side*26,2,9,15,hair,side*-.35);
 oval(0,-3,29,28,hair);
 for(const side of [-1,1])oval(side*24,6,5,6,skin);
 oval(0,3,25,23,skin);
 oval(-10,-15,18,8,hair,-.46);oval(14,-13,15,7,hair,.63);
 if(i===3||i===5)for(let k=-2;k<=2;k++)oval(k*10,-19+k*k*2,9,10,hair);
 if(i%2===0){oval(19,-15,6,3,'#ffd4df',-.4);oval(20,-11,5,1.6,'#ffe3ac',-.4)}
 const blink=!reduce&&(t+i*.67)%3.7<.16;
 for(const side of [-1,1]){
 const u=side*10+Math.sin(phase*.56)*1.6;
 oval(side*16,11,5,2.7,'#f16c8177');
 oval(u,5,2.7,blink?.55:4,'#382638');
 if(!blink)oval(u+.7,3.5,1,1,'white');
 if(i===2||i===6){c.beginPath();c.arc(side*10,5,8,0,Math.PI*2);c.strokeStyle='#654153';c.lineWidth=1.55;c.stroke()}}
 if(i===2||i===6)stroke(-2,5,2,5,1.4,'#654153');
 c.beginPath();c.moveTo(-4,13);c.quadraticCurveTo(0,wave?20:17,4,13);c.strokeStyle='#793d47';c.lineWidth=1.8;c.stroke();if(wave)oval(0,14,3,1.8+1.6*Math.sin(t*22),"#843d51");c.restore()
}

function sprite(c,x,y,r,s=1){
 const talking=focused&&playing&&r.id===stageOrder[speakerIndex];
 if(talking&&c===ctx){c.fillStyle='#fff4c8';c.beginPath();c.arc(x,y-23,33,0,Math.PI*2);c.fill()}
 portrait(c,x,y+19*s,40*s,r,r.id==='human',false,talking)
}
function chair(c,x,y,color){rect(c,x-11,y-5,22,17,"#72644d60");rect(c,x-10,y-9,20,15,"#53665b");rect(c,x-8,y-8,16,13,color);rect(c,x-7,y+5,14,10,"#788575");rect(c,x-12,y+16,24,2,"#677361");rect(c,x-2,y+12,4,5,"#54665b");}
function meetingView(c,t){
  rect(c,0,0,W,H,"#eed3e2");
  rect(c,0,0,W,240,"#e8bcd5");rect(c,76,15,448,208,"#f5dce9");rect(c,76,218,448,6,"#bd88aa");
  poly(c,[[0,0],[76,15],[76,222],[0,280]],"#d8ebea");poly(c,[[600,0],[524,15],[524,222],[600,280]],"#d8ebea");
  for(const side of [-1,1]) {
    const mirror=x=>side===1?600-x:x;
    for(const yy of [37,100,161,223])line(c,mirror(5),yy,mirror(72),yy+8,"#b5a0b4",3);
    for(const xx of [5,30,53,74])line(c,mirror(xx),5,mirror(xx),265-xx*.5,"#b49cb3",3);
    for(const yy of [32,119,187]){line(c,mirror(13),yy+36,mirror(31),yy,"#ffffffb5",3);line(c,mirror(32),yy+54,mirror(57),yy+4,"#ffffffa0",2)}
  }
  rect(c,78,15,444,5,"#c58fab");rect(c,78,218,444,5,"#b98ba9");
  // Whiteboard recessed frame, ledge, dry-erase markers and lamp.
  rect(c,108,39,384,174,"#ae7d9d");rect(c,112,42,376,167,"#fffaf3");rect(c,116,46,368,159,"#fffef8");
  rect(c,108,211,384,7,"#c69db4");rect(c,125,212,15,3,"#7d9d93");rect(c,146,212,12,3,"#b76b99");rect(c,164,212,20,3,"#9d798f");
  rect(c,226,24,148,5,"#d3a5bd");rect(c,244,25,112,4,"#fff4db");
  poly(c,[[0,280],[76,222],[524,222],[600,280],[600,438],[0,438]],"#e6c6b8");
  for(let y=230;y<438;y+=18)line(c,0,y,600,y,"#d7b4a8",1);
  for(let x=0;x<600;x+=70)line(c,300+(x-300)*.20,225,x,438,"#d1aba2",1);
  plant(c,45,253,1.1);plant(c,555,253,1.1);
  // Far-side seats and specialists sit behind the conference table.
  const far=[{id:"lit",x:180,y:260},{id:"stat",x:300,y:260},{id:"eng",x:420,y:260}];
  for(const a of far){const r=byId(a.id);chair(c,a.x,a.y+15,"#dba9c5");sprite(c,a.x,a.y-(motion&&r.id===stageOrder[speakerIndex]?Math.floor(t/380)%2:0),r,1.65)}
  // Draw the chairs and seated figures before the near table edge.
  const sideSeats=[
    {id:"dot",x:105,y:301},{id:"review",x:495,y:301},
    {id:"write",x:59,y:364},{id:"mentor",x:541,y:364}
  ];
  for(const a of sideSeats){
    const near=a.y>320, size=near?2:1.8;
    const outside=a.x<300?-1:1;
    c.save();
    c.translate(a.x+outside*10,a.y);
    c.fillStyle="#a86484";
    c.beginPath();c.roundRect(-21,-18,42,41,10);c.fill();
    c.fillStyle="#d592ae";
    c.beginPath();c.roundRect(-19,-17,38,35,9);c.fill();
    c.restore();
    c.save();
    c.beginPath();c.rect(a.x-50,a.y-65,100,85);c.clip();
    sprite(c,a.x,a.y,byId(a.id),size);
    c.restore();
  }
  // Conference tabletop drawn in perspective from the researcher's place.
  poly(c,[[151,278],[449,278],[567,438],[33,438]],"#a98375");
  poly(c,[[151,270],[449,270],[565,429],[35,429]],"#ead0b6");
  poly(c,[[159,276],[441,276],[550,421],[50,421]],"#f5dec8");
  line(c,51,421,550,421,"#c7a38e",3);
  // Laptops, open books, cups and note paper on the shared table.
  function book(x,y,w,h){rect(c,x,y,w,h,"#c38f9c");rect(c,x+2,y+2,w-4,h-4,"#fff7e5");rect(c,x+w/2,y+2,1,h-4,"#d3b5a4");for(let k=0;k<3;k++){rect(c,x+5,y+6+k*3,w/2-8,1,"#b2a0a2");rect(c,x+w/2+4,y+6+k*3,w/2-9,1,"#b2a0a2")}}
  function mug(x,y){rect(c,x,y,10,13,"#faf3e8");rect(c,x+1,y+1,8,3,"#a37158");rect(c,x+10,y+3,4,6,"#faf3e8");rect(c,x+11,y+4,2,4,"#dbb7a9")}
  book(204,286,46,23);book(350,287,45,24);mug(172,309);mug(416,309);
  rect(c,275,282,50,29,"#50776a");rect(c,278,285,44,23,"#344e49");rect(c,282,289,36,15,"#a8cbb9");for(let i=0;i<5;i++)rect(c,285,291+i*2,16+i*3,1,"#537b70");rect(c,272,310,56,5,"#899c93");
  // Researcher's own notebook and coffee at the bottom of the view.
  book(248,365,104,53);mug(368,391);rect(c,358,377,3,33,"#946280");rect(c,358,377,3,4,"#d9adbb");
  rect(c,0,432,600,6,"#b98a7f");
}
const huddleLabels={lit:[180,235],stat:[300,235],eng:[420,235],dot:[105,260],review:[495,260],write:[59,322],mentor:[541,322]};
function positionMeetingName(){
  const label=$("meetingName"),pos=huddleLabels[stageOrder[speakerIndex]];
  label.hidden=!focused||!pos;
  if(pos){label.textContent=byId(stageOrder[speakerIndex]).name;label.style.left=pos[0]/W*100+"%";label.style.top=pos[1]/H*100+"%";}
}
function setFocus(value){
  if(value===focused)return;focused=value;
  $("scene").classList.toggle("focused",focused);$("whiteboard").hidden=!focused;$("hotspots").hidden=focused;$("room").hidden=focused;
  $("sceneTitle").textContent=focused?"Inside the huddle room":"Meet the team";
  $("sceneEyebrow").textContent=focused?"Researcher’s-eye view":"The virtual office";
  $("wideView").hidden=!focused;
  $("cameraView").hidden=!focused;positionMeetingName();
  $("bubble").hidden=!meeting||focused;
  $("office").setAttribute("aria-label",focused?"First-person illustration from the researcher's seat facing the whiteboard and the seven specialist personas seated around the conference table":"Pink 3D office with eight workstations, a huddle room, and a whiteboard");
}
const renderStudio=(()=>{
 const crew=roles;
 return createStudio(crew);
 function createStudio(team){
 const roles=team.slice(0,7).map((r,i)=>({...r,...[{'x': -7.2, 'z': -5.5, 'prop': 'planner'}, {'x': -7.2, 'z': -1.6, 'prop': 'books'}, {'x': -7.2, 'z': 2.4, 'prop': 'charts'}, {'x': 7.2, 'z': -5.5, 'prop': 'compute'}, {'x': 7.2, 'z': -1.6, 'prop': 'writing'}, {'x': 7.2, 'z': 2.4, 'prop': 'review'}, {'x': -2.85, 'z': -7.1, 'prop': 'mentor'}][i],color:r.shirt,alias:r.name}));
 const player={x:0,z:7.6},view='overview',yaw=.1;
 let selected=0,zoom=1,now=0,faces=[],labels=[],hotspots=[],reduce=false,arriving=false,firstStep=0;
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const d=Math.hypot(a[0],a[1],a[2])||1;return a.map(v=>v/d)};
function joinTable(r,i){
 const side=i<3?-1:1;
 const seats=[[-2.55,-2.55],[-1.35,-4.12],[0,-4.12],[1.35,-4.12],[-2.55,-1],[2.55,-2.55],[2.55,-1]];
 const [x,z]=seats[i],lane=i===6?-4.35:side*(4.15+(i%3)*.34);
 const route=[[r.x,r.z+.83],[lane,r.z+.83],[lane,1.05],[Math.sign(x||-1)*.7,1.05],[Math.sign(x||-1)*.7,-.74],[Math.sign(x||-1)*2.55,-.92],[Math.sign(x||-1)*2.55,z],[x,z]];
 const lengths=route.slice(1).map((p,j)=>distance(p,route[j]));
 const start=[1.35,.45,1.05,.02,2.8,1.9,3.35][i];
 const elapsed=(now-firstStep)/1000-start;
 let d=clamp(elapsed/4.9,0,1)*lengths.reduce((a,b)=>a+b,0);
 for(let j=0;j<lengths.length;j++){
 const l=lengths[j];
 if(d<=l&&l>.001){const [a,b]=route[j], [u,v]=route[j+1];character(a+(u-a)*d/l,b+(v-b)*d/l,r,0,false,elapsed>0&&elapsed<4.9);return}
 d-=l
 }
 character(x,z,r)
}
function shade(hex,k){if(typeof hex!=='string'||hex[0]!=='#')return hex;const n=parseInt(hex.slice(1),16),v=[n>>16,(n>>8)&255,n&255].map(x=>Math.min(255,Math.round(x*k)));return 'rgb('+v.join(',')+')'}
function camera(){
 let p,target,factor;
 if(view==='overview'){p=[Math.sin(yaw)*25/zoom,19/zoom,Math.cos(yaw)*25/zoom];target=[0,0,0];factor=Math.min(1.37,1.07*W/H)}
 else if(view==='huddle'){p=[0,2.05,-.1];target=[0,1.35,-3.9];factor=1.13}
 else if(view==='whiteboard'){p=[0,2.05,-.15];target=[0,1.55,-4.82];factor=1.6}
 else if(view==='lounge'){p=[-4.3,2.2,8.7];target=[-7.1,1.0,5.7];factor=.91}
 else if(view==='kitchen'){p=[4.4,2.15,8.7];target=[7.1,1.05,5.7];factor=.91}
 else{p=[player.x,1.65,player.z];target=[player.x+Math.sin(player.heading)*5,1.5+Math.sin(pitch)*3,player.z-Math.cos(player.heading)*5];factor=.92}
 const fw=norm(sub(target,p)),rt=norm(cross(fw,[0,1,0])),up=norm(cross(rt,fw));
 return {p,fw,rt,up,f:Math.min(W,H)*factor}
}
let cam;
function project(p){const v=sub(p,cam.p),z=dot(v,cam.fw);if(z<.16)return null;return [W/2+dot(v,cam.rt)*cam.f/z,H*.51-dot(v,cam.up)*cam.f/z,z]}
function face(points,color,stroke){const clipped=[];
 for(let i=0;i<points.length;i++){
 const a=points[i],b=points[(i+1)%points.length],da=dot(sub(a,cam.p),cam.fw)-.18,db=dot(sub(b,cam.p),cam.fw)-.18;
 if(da>=0)clipped.push(a);
 if((da>=0)!==(db>=0))clipped.push(a.map((v,k)=>v+(b[k]-v)*da/(da-db)));
 }
 if(clipped.length<3)return;
 const q=clipped.map(project);if(q.some(p=>!p))return;faces.push({layer:points.every(v=>v[1]<=.06)?-2+points[0][1]:0,q,color,stroke,z:q.reduce((s,p)=>s+p[2],0)/q.length})}
function box(x,y,z,w,h,d,color,glass=false){
 const a=x-w/2,b=x+w/2,j=z-d/2,k=z+d/2,u=y+h,p=[[a,y,j],[b,y,j],[b,y,k],[a,y,k],[a,u,j],[b,u,j],[b,u,k],[a,u,k]];
 const shades=[.79,.87,.94,.84,1.08,.75];
 const sides=[[[0,1,5,4],0],[[1,2,6,5],1],[[2,3,7,6],2],[[3,0,4,7],3],[[4,5,6,7],4]];
 for(const [idx,si] of sides)face(idx.map(n=>p[n]),glass?'rgba(133,190,186,.16)':shade(color,shades[si]),glass?'rgba(69,117,111,.52)':null);
}
function floorPoly(x,z,w,d,color,y=.035){face([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],color)}
function ellipseFloor(x,z,rx,rz,color){const pts=[];for(let i=0;i<12;i++){const a=i*Math.PI/6;pts.push([x+Math.cos(a)*rx,.038,z+Math.sin(a)*rz])}face(pts,color)}
function line3(a,b,color,width=1){const p=project(a),q=project(b);if(!p||!q)return;faces.push({line:true,p,q,color,width,z:(p[2]+q[2])/2})}
function label(x,y,z,text,color='#703653',bg='#fff9fbeb'){
 const p=project([x,y,z]);if(p&&view==='overview')labels.push({x:p[0],y:p[1],text,color,bg})
}
function hotspot(kind,x,y,z,r,data){const p=project([x,y,z]);if(p)hotspots.push({kind,x:p[0],y:p[1],r,data})}
function plant(x,z,size=1){
 box(x,.02,z,.38*size,.34*size,.38*size,'#a87852');
 box(x,.36*size,z,.12*size,.48*size,.12*size,'#73936c');
 for(let i=0;i<5;i++){const a=i*1.26;box(x+Math.cos(a)*.18*size,.38*size+(i%2)*.1*size,z+Math.sin(a)*.17*size,.2*size,.34*size,.18*size,i%2?'#74976e':'#8ba678')}
}
function books(x,z,count=5,scale=1,base=.82*scale){
 const colors=['#9b5f56','#688b76','#d3ac67','#7087a0','#bd8779','#d7d1ba'];
 for(let i=0;i<count;i++){const h=(.2+(i%3)*.035)*scale;box(x+(i-count/2)*.14*scale,base,z,.11*scale,h,.22*scale,colors[i%colors.length])}
}
function chair(x,z,color='#6c8174',rot=0){
 box(x,.02,z,.12,.58,.12,'#81684f');box(x-.28,.42,z,.56,.12,.52,color);box(x-.28,.54,z-.2,.56,.56,.12,color);
 box(x-.5,.02,z-.19,.08,.42,.08,'#81684f');box(x-.05,.02,z-.19,.08,.42,.08,'#81684f');box(x-.5,.02,z+.19,.08,.42,.08,'#81684f');box(x-.05,.02,z+.19,.08,.42,.08,'#81684f')
}
function monitor(x,z,w=.78,h=.55,accent='#75b7a2',style='lines'){
 box(x,.88,z,w+.1,h+.1,.1,'#3b4a4b');box(x,.92,z+.06,w,h,.035,'#b7cfc1');
 if(style==='chart'){
  for(let i=0;i<4;i++)box(x-w*.34+i*w*.22,.96,z+.09,.07,.12+(i%2)*.12,.018,accent);
  line3([x-w*.43,1.02,z+.08],[x+w*.42,1.02,z+.08],'#697b75',.025)
 }else{
  for(let i=0;i<4;i++)box(x-w*.34+(i%2)*.21,.98+Math.floor(i/2)*.12,z+.09,.15,.018,.018,accent)
 }
 box(x,.76,z,.11,.16,.13,'#4d615c');box(x,.71,z+.03,.47,.035,.34,'#556660')
}
function board(x,y,z,w=1.5,h=.92,kind='notes'){
 box(x,y,z,w,h,.1,'#81785f');box(x,y+.07,z+.06,w-.14,h-.14,.035,'#f3f0df');
 if(kind==='chart'){for(let i=0;i<5;i++)box(x-w*.32+i*w*.14,y+.15,z+.09,.11,.2+(i%2)*.14,.02,['#73a591','#d0a85d','#7c91a7'][i%3]);line3([x-w*.38,y+.22,z+.08],[x+w*.38,y+.22,z+.08],'#879286',.025)}
 else{for(let i=0;i<3;i++){box(x-w*.34,y+.17+i*.18,z+.09,.55+i*.16,.025,.02,'#8aa296');box(x+w*.22,y+.15+i*.19,z+.09,.2,.14,.02,['#e6ce8a','#c6d9c7','#d7c2d4'][i])}}
}

 function character(x,z,r,phase,self,walking){
 const p=project([x,0,z]);if(!p)return;
 faces.push({z:p[2]-.4,paint:()=>portrait(ctx,p[0],p[1],42*zoom,self?team[7]:r,self,walking)});
 }
 function desk(x,z,roleIndex=-1,width=2.4){
 box(x,.60,z,width,.12,1.12,'#9d7657');box(x,.72,z,width,.09,1.12,'#c29a70');
 for(const side of [-1,1]){box(x+side*(width/2-.14),.22,z,.12,.68,.12,'#81634c');box(x+side*(width/2-.14),.02,z+.37,.1,.08,.62,'#81634c')}
 monitor(x,z-.34,.8,.53,roleIndex===2?'#6688bb':'#75ad97',roleIndex===2?'chart':'lines');
 box(x-.12,.82,z+.24,.68,.035,.22,'#6b756b');
 if(roleIndex===0){box(x+.76,.29,z+.22,.18,.28,.18,'#e6ddca');box(x+.76,.52,z+.22,.18,.05,.18,'#bf8c49')}
 if(roleIndex===1){books(x-.78,z-.29,4,.78);box(x+.77,.25,z-.18,.18,.32,.18,'#d8b36d')}
 if(roleIndex===2){box(x+.78,.25,z+.15,.34,.33,.22,'#506c9a');box(x+.78,.4,z+.27,.14,.07,.02,'#ddd6b9')}
 if(roleIndex===3){monitor(x+.91,z-.27,.5,.37,'#95a1d2','lines');box(x+.92,.22,z+.34,.42,.67,.5,'#4e5266');for(let i=0;i<3;i++)box(x+.92,.34+i*.16,z+.6,.28,.035,.018,i%2?'#7ab99a':'#9fa9d1')}
 if(roleIndex===4){box(x-.77,.24,z+.24,.42,.045,.31,'#f3e9d5');box(x-.77,.29,z+.25,.35,.025,.24,'#d1ba8d');plant(x+.8,z-.22,.58)}
 if(roleIndex===5){box(x+.78,.26,z+.19,.24,.05,.25,'#f0e8d6');for(let i=0;i<3;i++)box(x+.78,.31+i*.07,z+.22,.2,.018,.018,'#b76c65');box(x+.86,.31,z+.35,.08,.12,.02,'#cb9b4d')}
 if(roleIndex===6){books(x-.8,z-.25,4,.85);box(x+.82,.28,z+.22,.22,.34,.22,'#5b927e');box(x+.82,.64,z+.22,.06,.48,.06,'#d5b46c')}
}
function station(r,i){
 const x=r.x,z=r.z,side=x<0?-1:1;
 floorPoly(x,z,3.55,3.0,i===selected?'#f9b6cd':'#ffe9ee');
 box(x,.02,z-1.48,3.5,1.32,.13,shade(r.color,.78));
 box(x+side*1.72,.02,z-.15,.13,1.05,2.8,shade(r.color,.86));
 box(x,.02,z-1.48,3.5,1.32,.13,shade(r.color,.78));
 desk(x,z-.18,i,2.55);chair(x,z+.8,'#a26983');
 if(r.prop==='books'){box(x-1.25,.02,z-.9,.82,1.72,.23,'#99775a');for(let j=0;j<3;j++){box(x-1.25,.5+j*.43,z-.75,.72,.07,.4,'#775b45');books(x-1.25,z-.9,5,.76)}}
 if(r.prop==='planner'){board(x-1.25,.83,z-1.39,1.1,.63,'notes');box(x+1.15,.16,z-.65,.2,.22,.2,'#dfc58a')}
 if(r.prop==='charts'){board(x+1.15,.83,z-1.39,1.05,.63,'chart')}
 if(r.prop==='compute'){box(x+1.24,.02,z-.97,.54,1.18,.62,'#4a5363');for(let k=0;k<4;k++){box(x+1.24,.2+k*.22,z-.63,.38,.025,.015,'#90c6aa');box(x+1.42,.2+k*.22,z-.62,.045,.045,.02,'#e0bb70')}}
 if(r.prop==='writing'){box(x-1.16,.83,z-.95,.5,.055,.65,'#eee3c9');box(x-1.16,.89,z-.95,.4,.025,.5,'#d8c8a4');box(x+1.12,.88,z-.92,.08,.34,.08,'#c58c53');plant(x+1.15,z-.35,.58)}
 if(r.prop==='review'){board(x+1.15,.83,z-1.39,1.03,.63,'notes');box(x+.8,.29,z+.23,.09,.44,.09,'#ad615b');box(x+1.25,.31,z+.28,.2,.2,.2,'#cfac67')}
 if(r.prop==='mentor'){books(x-1.2,z-.76,6,.9);for(let k=0;k<5;k++){box(x+1.05+(k%2)*.18,.87+(k%3)*.13,z-.97+(k%2)*.08,.09,.12,.09,k%2?'#5e9b83':'#d3b767')}}
 if(arriving)joinTable(r,i);else character(x,z+.83,r,i*1.4,false,false);
 ellipseFloor(x,z+.82,.65,.5,i===selected?'rgba(64,117,91,.22)':'rgba(64,82,65,.09)');
 label(i===6?x:x-side*1.85,i===6?2.55:1.25,z+.65,r.alias,'#703653');
 const p=project([x,1.05,z+.82]);if(p)hotspots.push({kind:'agent',x:p[0],y:p[1],r:36,data:i});
}
function glassRoom(){
 floorPoly(0,-2.72,7.25,4.95,'#c28da2',.045);
 floorPoly(0,-2.72,6.8,4.5,'#f6dbe5',.06);
 box(0,0,-5.12,7.2,2.52,.13,'#9bb5a8',true);
 box(-3.55,0,-2.68,.13,2.52,4.75,'#9bb5a8',true);
 box(3.55,0,-2.68,.13,2.52,4.75,'#9bb5a8',true);
 box(-2.5,0,-.3,2.05,2.52,.12,'#9bb5a8',true);box(2.5,0,-.3,2.05,2.52,.12,'#9bb5a8',true);
 box(0,2.42,-.3,2.95,.12,.12,'#778a7f');box(-3.55,0,-.3,.12,2.5,.12,'#788c80');box(3.55,0,-.3,.12,2.5,.12,'#788c80');
 box(-3.55,0,-5.12,.12,2.5,.12,'#788c80');box(3.55,0,-5.12,.12,2.5,.12,'#788c80');
 box(0,.59,-2.65,3.65,.12,1.95,'#986f51');box(0,.71,-2.65,3.75,.12,2.05,'#c29970');
 for(let i=0;i<3;i++){chair(-2.4+i*2.4,-4.15,'#b77591');chair(-2.4+i*2.4,-1.15,'#b77591')}
 board(0,1.08,-4.98,3.35,1.38,'chart');
 box(-2.95,.02,-4.5,.45,.4,.45,'#ad8159');plant(-2.95,-4.48,.78);
 label(0,1.7,-.4,'Huddle','#703653');
 hotspot('huddle',0,1.1,-2.7,100);
 hotspot('whiteboard',0,1.7,-4.85,50);
}
function lounge(){
 floorPoly(-7.1,6.2,5.2,4.2,'#f4bdcb',.05);
 box(-7.1,.03,5.5,3.6,.72,.95,'#c87893');box(-7.1,.76,5.08,3.6,1.15,.24,'#c87893');
 for(let i=0;i<3;i++)box(-8.2+i*1.1,.77,5.5,.98,.1,.76,['#d1b68b','#c6a780','#d1b68b'][i]);
 for(const x of [-8.4,-7.6])box(x,.87,5.43,.54,.58,.25,x<-8?"#fff1db":"#f9bdd4");
 box(-7.1,.02,7.8,2.15,.48,1.05,'#9b7557');box(-7.1,.5,7.8,2.25,.12,1.12,'#c9a679');
 box(-9.25,.02,5.2,.58,1.82,.28,'#967455');for(let j=0;j<3;j++){box(-9.25,.52+j*.43,5.0,.48,.07,.65,'#735940');books(-9.18,5.21,5,.76,.59+j*.43)}
 box(-4.9,.02,5.55,.46,.58,.46,'#8c6c4d');box(-4.9,.6,5.55,.12,.82,.12,'#6b6655');box(-4.9,1.35,5.55,.42,.08,.42,'#d9b66e');
 plant(-5.0,7.8,.9);drawCat(-6.5,5.8);
 label(-7.1,1.3,7.7,'Lounge','#703653');
 hotspot('lounge',-7.1,1,6.1,65);
}
function drawCat(x,z){
 const base=box;function catPart(x,y,...args){base(x,y+.71,...args)};const tail=.16+(reduce?0:Math.sin(now/360)*.12);
 catPart(x,.18,z,.62,.35,.32,'#d7a35d');catPart(x+.34,.31,z,.4,.3,.3,'#d7a35d');catPart(x+.24,.55,z-.1,.12,.23,.12,'#d7a35d');catPart(x+.46,.55,z+.08,.12,.23,.12,'#d7a35d');
 catPart(x+.28,.37,z+.165,.04,.045,.02,'#3d4239');catPart(x+.43,.37,z+.165,.04,.045,.02,'#3d4239');catPart(x+.35,.34,z+.18,.06,.035,.02,'#a86b5c');
 catPart(x-.38,.3,z-.08,.45,.1,.1,'#b9854c');catPart(x-.56,.4,z-.08,.1,.1,.1,'#b9854c');
}
function kitchen(){
 floorPoly(7.1,6.2,5.2,4.2,'#f9e3eb',.05);
 for(let i=0;i<3;i++){box(7.1,.08,4.55+i*.77,4.0,.92,.72,i===1?'#789784':'#ad8a67');box(7.1,1.01,4.55+i*.77,4.05,.1,.78,'#dfc79e')}
 box(5.65,1.12,4.48,.36,.42,.3,'#4b5f5a');box(5.65,1.47,4.48,.27,.16,.22,'#c8a25e');box(5.9,1.17,4.53,.1,.08,.14,'#eee1c0');
 box(8.55,.03,4.72,1.35,2.15,.85,'#e5e4d8');box(8.55,1.0,4.29,1.2,.05,.02,'#96aaa0');
 box(7.15,.02,7.45,2.1,.76,.12,'#9b7654');box(7.15,.79,7.45,2.12,.1,.12,'#c79d70');chair(6.25,7.1,'#718c7d');chair(8.05,7.1,'#718c7d');
 box(6.75,1.14,4.12,.18,.19,.18,'#d6a153');box(7.05,1.14,4.12,.18,.19,.18,'#f0e9d9');plant(9.15,5.15,.68);
 label(7.1,1.4,7.4,'Kitchen','#703653');
 hotspot('kitchen',7.1,1,6.1,65);
}
function ownerDesk(){
 floorPoly(0,6.35,4.8,3.65,'#f2bdcd',.05);
 box(0,.60,5.95,3.05,.13,1.25,'#9c7656');box(0,.73,5.95,3.08,.09,1.28,'#c69f76');
 for(const x of [-1.25,1.25])box(x,.22,6.25,.14,.73,.14,'#80614b');
 monitor(0,5.56,1.02,.68,'#78ad99','chart');
 books(-1.02,6.0,4,.74);box(.95,.28,6.18,.12,.44,.12,'#d6ae61');
 chair(0,7.45,'#506c60');
 label(0,.65,7.6,'My desk','#703653');
 hotspot('desk',0,1.1,6.0,50);
}
function userAvatar(){if(arriving)return;if(view==='eye'||view==='huddle'||view==='whiteboard'||view==='lounge'||view==='kitchen')return;const fake={color:'#385e52',skin:'#cf9a76',hair:'#312d32'};character(player.x,player.z,fake,2.4,true,false)}
function scene(){
 faces=[];labels=[];hotspots=[];
 const floor=[[-10,0,-9],[10,0,-9],[10,0,9],[-10,0,9]];face(floor,'#f2d6c6');
 for(let i=-9;i<10;i++){line3([i,.012,-9],[i,.012,9],'rgba(112,87,57,.15)',.018)}
 for(let z=-8;z<9;z+=1.5)line3([-10,.014,z],[10,.014,z],'rgba(112,87,57,.11)',.018);
 for(const x of [-4.6,4.6]){plant(x,-7,1.6);plant(x,2.4,1.2)}
 box(0,0,-9.15,20.3,3.25,.28,'#ffdee5');
 box(-10.05,0,0,.28,3.25,18.3,'#ffdee5');
 box(10.05,0,0,.28,3.25,18.3,'#ffdee5');
 box(-5,2.35,-8.98,5.8,.48,.06,'#a8c0b2');box(5,2.35,-8.98,5.8,.48,.06,'#a8c0b2');
 floorPoly(0,3.3,19.4,4.5,'#f4d7c9',.04);
 for(let i=0;i<roles.length;i++)station(roles[i],i);
 glassRoom();lounge();kitchen();ownerDesk();userAvatar();
 for(const r of roles){const ax=r.x<0?r.x+2.2:r.x-2.2;const az=r.z+1.05;hotspot('agent',r.x,1.0,r.z+.83,34,roles.indexOf(r));}
 hotspot('huddle',0,.7,-2.7,85);hotspot('whiteboard',0,1.65,-4.8,46);
}

 return (t,id,elapsed)=>{
 now=t;selected=team.findIndex(r=>r.id===id);reduce=!motion;arriving=meeting;firstStep=t-elapsed;
 zoom=1.04+.45*clamp((elapsed-5500)/3200,0,1);cam=camera();scene();
  const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#f5cedd');sky.addColorStop(.58,'#ffeef3');sky.addColorStop(1,'#f4c7d6');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
 faces.sort((a,b)=>(a.layer||0)-(b.layer||0)||b.z-a.z);
 for(const f of faces){if(f.paint){f.paint();continue}if(f.line){ctx.strokeStyle=f.color;ctx.lineWidth=f.width;ctx.beginPath();ctx.moveTo(f.p[0],f.p[1]);ctx.lineTo(f.q[0],f.q[1]);ctx.stroke();continue}
 ctx.beginPath();ctx.moveTo(f.q[0][0],f.q[0][1]);for(let i=1;i<f.q.length;i++)ctx.lineTo(f.q[i][0],f.q[i][1]);ctx.closePath();ctx.fillStyle=f.color;ctx.fill();if(f.stroke){ctx.strokeStyle=f.stroke;ctx.lineWidth=1;ctx.stroke()}}

 if(!meeting)document.querySelectorAll('.desk').forEach((b,i)=>{
 const r=roles[i],p=project(r?[r.x,.55,r.z+.83]:[0,.55,7.6]);
 b.style.left=p[0]/W*100+'%';b.style.top=p[1]/H*100+'%';b.style.height='10%';b.style.width='11%';b.firstChild.style.transform=i<3?'translateX(115%)':i<6?'translateX(-115%)':i===6?'translate(-130%,-80%)':'translateY(100%)';
 })
 }
 }
})();
let elapsed=0,previous=0;
function frame(t){
 if(meeting&&playing)elapsed+=Math.min(80,t-previous);
 previous=t;
 const inside=meeting&&(!motion||elapsed>=8700);
 if(inside&&!focused){setFocus(true);render();schedule()}
 if(inside){meetingView(ctx,t)}
 else{renderStudio(t,selected,meeting?elapsed:0);if(meeting){$('bubble').hidden=true;$('sceneStatus').textContent='Walking to the huddle room…';$('meetingDetail').hidden=true;$('advance').disabled=true}}
 requestAnimationFrame(frame)
}
function fillPortrait(r,c){c.clearRect(0,0,42,42);rect(c,0,0,42,42,"#f5dce9");rect(c,2,2,38,38,"#f2cce1");portrait(c,21,42,39,r,r.id==="human",false)}
function chooseRole(id){selected=id;render()}
function build(){
  for(const r of roles){
    const b=document.createElement("button");b.className="desk";b.dataset.role=r.id;b.style.left=r.x/W*100+"%";b.style.top=(r.y+26)/H*100+"%";b.setAttribute("aria-label","Meet "+r.title);
    const name=document.createElement("span");name.className="nameplate";name.textContent=r.name;name.style.setProperty("--persona",r.shirt);b.append(name);b.addEventListener("click",()=>chooseRole(r.id));$("hotspots").append(b);
    const profile=document.createElement("button");profile.dataset.role=r.id;profile.setAttribute("aria-label","Profile: "+r.title);const icon=document.createElement("span");icon.className="team-icon";icon.setAttribute("aria-hidden","true");icon.style.background=r.shirt;profile.append(icon,document.createTextNode(r.name+" · "+r.short));profile.addEventListener("click",()=>chooseRole(r.id));$("team").append(profile);
  }
}
function render(){
  const r=byId(selected),speaker=byId(stageOrder[speakerIndex]);$("scene").classList.toggle("meeting",meeting);
  $("profileRole").textContent=r.title;$("profileName").textContent=r.name;$("profileDesc").textContent=r.desc;fillPortrait(r,pc);positionMeetingName();
  for(const b of document.querySelectorAll("[data-role]")){b.classList.toggle("selected",b.dataset.role===selected);b.classList.toggle("active",meeting&&b.dataset.role===speaker.id);b.setAttribute("aria-pressed",String(b.dataset.role===selected))}
  $("play").textContent=playing?"Ⅱ Pause playback":meeting?"▶ Resume playback":finished?"↻ Replay sample meeting":"▶ Watch sample meeting";
  $("room").classList.toggle("active",meeting);$("room").querySelector("span").textContent=meeting?"Sample meeting":"Huddle room";$("room").setAttribute("aria-label",meeting?"View the sample meeting":"Watch a scripted sample meeting");
  $("sceneStatus").textContent=meeting?speaker.name+" speaking":finished?"Sample meeting complete":r.name+" · "+r.title;
  $("motion").textContent=motion?"Motion on":"Motion off";$("motion").setAttribute("aria-pressed",String(motion));
  $("advance").disabled=!meeting||speakerIndex>=7;$("return").disabled=!meeting;
  $("meetingDetail").hidden=!meeting&&!finished;$("meetingHint").hidden=meeting||finished;
  $("speakerCount").textContent=meeting?(speakerIndex+1)+" / 8":finished?"Complete":"Ready to watch";
  const count=meeting?speakerIndex+1:finished?8:0;$("meter").style.width=(count/8*100)+"%";document.querySelector(".meter").setAttribute("aria-valuenow",count);
  if(meeting||finished){$("speakerName").textContent=speaker.name;fillPortrait(speaker,sc);$("speakerQuote").textContent=sample[speakerIndex][0];$("speakerNote").textContent=finished?"Sample meeting complete.":"";$("speakerNote").hidden=!finished}
  $("boardSpeaker").textContent=speaker.name+" · "+speaker.title; $("boardHeading").textContent=sample[speakerIndex][2];$("boardMain").textContent=sample[speakerIndex][3];$("boardNote").textContent=sample[speakerIndex][4];$("boardStep").textContent=(speakerIndex+1)+"/8";
  const bubble=$("bubble");
  bubble.hidden=!(meeting&&focused);
  if(!bubble.hidden){
    const [x,y,side]=callouts[speakerIndex];
    bubble.style.left=x+"%";bubble.style.top=y+"%";
    bubble.dataset.side=side;
    if(bubble.textContent!==shortLines[speakerIndex]){
      bubble.textContent=shortLines[speakerIndex];
      if(motion)bubble.animate([{opacity:0},{opacity:1}],{duration:250});
    }
  }
}
function cancelTimer(){clearTimeout(timer);timer=null}
function schedule(){cancelTimer();if(playing&&focused)timer=setTimeout(()=>{if(speakerIndex===7){finish()}else{speakerIndex++;render();schedule()}},6500)}
function start(){elapsed=0;previous=performance.now();cancelTimer();setFocus(false);meeting=true;playing=true;finished=false;speakerIndex=0;meetingStart=performance.now();meetingEnd=0;render();schedule()}
function finish(){cancelTimer();playing=false;meeting=false;setFocus(false);finished=true;meetingEnd=performance.now();render()}
function stop(){cancelTimer();playing=false;meeting=false;setFocus(false);finished=false;meetingEnd=performance.now();speakerIndex=0;render()}
$("play").addEventListener("click",()=>{if(playing){playing=false;cancelTimer();render()}else if(meeting){playing=true;render();schedule()}else start()});
$("room").addEventListener("click",()=>{if(!meeting)start();else $("meetingDetail").scrollIntoView({block:"nearest",behavior:motion?"smooth":"auto"})});
$("motion").addEventListener("click",()=>{motion=!motion;render()});
$("advance").addEventListener("click",()=>{if(meeting&&focused&&speakerIndex<7){speakerIndex++;render();schedule()}});
$("return").addEventListener("click",stop);$("wideView").addEventListener("click",stop);
ctx.canvas.width=1200;ctx.canvas.height=876;ctx.scale(2,2);build();render();requestAnimationFrame(frame);
