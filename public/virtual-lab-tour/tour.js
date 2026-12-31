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
// Cartoon office. A tiny logical canvas preserves hard-edged sprites at any display size.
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
 const blink=sleeping||!reduce&&(t+i*.67)%3.7<.16;
 for(const side of [-1,1]){
 const u=side*10+Math.sin(phase*.56)*1.6;
 oval(side*16,11,5,2.7,'#f16c8177');
 oval(u,5,2.7,blink?.55:4,'#382638');
 if(!blink)oval(u+.7,3.5,1,1,'white');
 if(self||i===2||i===6){c.beginPath();c.arc(side*10,5,8,0,Math.PI*2);c.strokeStyle='#654153';c.lineWidth=1.55;c.stroke()}}
 if(self||i===2||i===6)stroke(-2,5,2,5,1.4,'#654153');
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
  $("office").setAttribute("aria-label",focused?"First-person illustration from the researcher's seat facing the whiteboard and the seven specialist personas seated around the conference table":"Cartoon office with eight workstations, a huddle room, and a whiteboard");
}
let greetingAt=-5000;
let frontDesks,sleeping=false;
let closed=false,fold=0,lastFold=0,manualLight=false;
function drawCurtains(){
 closed=!closed;manualLight=true
}
function roomLit(){
 return closed||(!manualLight&&(skyClock.night||skyClock.dusk||skyClock.dawn))
}
$('scene').addEventListener('click',event=>{
 if(meeting||event.target.closest('button'))return;
 const b=$('office').getBoundingClientRect(),x=(event.clientX-b.left)*560/b.width-20,y=(event.clientY-b.top)*347/b.height;
 if(y>10&&y<80&&((x>18&&x<155)||(x>365&&x<502)))drawCurtains()
});
function clockScene(reduced){
 const date=new Date(),hour=date.getHours()+date.getMinutes()/60;
 const t=performance.now(),step=Math.min(1,(t-lastFold)/580);lastFold=t;
 fold=reduced?Number(closed):closed?Math.min(1,fold+step):Math.max(0,fold-step);
 return {night:hour>=19||hour<6,dawn:hour>=6&&hour<8,dusk:hour>=17&&hour<19,hour}
}
let skyClock=clockScene(false);
function outside(c,x,y,w,h,sun=true){
 const {night,dawn,dusk,hour}=skyClock;
 c.save();c.translate(x,y);c.beginPath();c.roundRect(0,0,w,h,6);c.clip();
 const g=c.createLinearGradient(0,0,0,h);
 const colors=night?['#19204b','#605984']:dawn?['#aaa9da','#ffdfad']:dusk?['#9779b8','#ffaf81']:['#90cfe9','#e3f7f3'];
 g.addColorStop(0,colors[0]);g.addColorStop(1,colors[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
 function disc(a,b,r,col){c.beginPath();c.arc(a,b,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
 if(night){
  for(let i=0;i<w/6;i++){
   const a=(i*73.71+7)%w,b=(i*i*13.59+4)%(h*.7);
   c.fillStyle='#fff9da';c.fillRect(a,b,1.35,1.35);
   if(i%6===0){c.fillRect(a-1.7,b,4.8,1);c.fillRect(a,b-1.7,1,4.8)}
  }
 }else{
  for(let j=0;j<3;j++)for(let k=-1;k<=1;k++)disc(w*(.16+j*.34)+k*h*.12,h*(j%2?.48:.28),h*(k?.085:.13),'#fff9efad')
 }
 if(sun){
 const a=w*(night?.70:.16+.58*(hour-6)/13),b=h*(night?.30:.24+.34*Math.pow((hour-12.5)/6.5,2));
 disc(a,b,h*.19,night?'#fff7d6':'#ffe29a');
 if(night)disc(a+h*.071,b-h*.047,h*.16,'#353564')
 }
 for(let j=0;j<14;j++)disc(w*j/13,h*.99,h*(.18+.08*(j%3)),night?(j%2?'#283452':'#384663'):(j%2?'#8abd9f':'#acd09c'));
 c.restore()
}
function drapes(c,x,y,w,h){
 c.save();c.translate(x,y);
 for(const side of [0,1]){
 c.save();if(side){c.translate(w,0);c.scale(-1,1)}
 const width=w*(.064+fold*.44);
 for(let i=0;i<6;i++){
 c.fillStyle=['#be6e89','#da8fa1','#eca7af'][i%3];
 c.beginPath();c.roundRect(i*width/6,0,width/6+.7,h-(i%2)*2,2);c.fill()
 }
 if(fold<.12){c.fillStyle='#efc17e';c.fillRect(0,h*.65,width+1,4)}
 c.restore()
 }
 c.fillStyle='#ae7067';c.fillRect(-2,-2,w+4,3);c.restore()
}
function roomLight(c,kind){
 const night=skyClock.night;
 if(!roomLit())return;
 c.save();
 c.fillStyle=night?'#271c533d':'#9f526314';c.fillRect(-20,0,560,347);
 const lamps=kind==='tea'?[16,504]:kind==='lounge'?[148,372]:kind==='office'?[172,348]:[38,482];
 for(const x of lamps){
 const y=kind==='tea'?51:kind==='lounge'?32:30;
 const glow=c.createRadialGradient(x,y,0,x,y,135);
 glow.addColorStop(0,'#fff0a8bb');glow.addColorStop(.35,'#ffe49a55');glow.addColorStop(1,'#ffc57a00');
 c.fillStyle=glow;c.fillRect(x-135,y-135,270,270);
 if(kind!=='tea'){
 c.fillStyle='#82506c';c.fillRect(x-1,0,2,y);
 c.fillStyle='#fff6b9';c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill();
 c.fillStyle='#ce795f';c.beginPath();c.arc(x,y-1,10,Math.PI,2*Math.PI);c.fill()
 }
 }
 c.restore()
}

function paintRoom(time){
 const c=ctx,t=motion?time/1000:0,cream='#fff9ec',rose='#cc7896',wood='#c98c79',ink='#785566';
 function box(x,y,w,h,r,color){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()}
 function dot(x,y,w,h,color,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fillStyle=color;c.fill()}
 function plant(x,y){
  for(let i=-1;i<=1;i++)dot(x+5*i,y-6+Math.abs(i)*3,4,8,i?'#7fb69b':'#579e89',i*.8+.08*Math.sin(t+x));
  box(x-6,y,12,9,4,'#f39587');box(x-7,y,14,3,1,cream)
 }
 box(-20,0,560,347,0,'#ffe5e7');box(-20,91,560,256,0,'#f9ddc1');
 for(let j=95;j<347;j+=24)box(-20,j,560,1,0,'#eecaa9');
 dot(260,246,88,77,'#efb2bf');dot(260,246,81,70,'#fff0df');dot(260,246,76,65,'#f6c7cf');
 for(const x of [19,366]){
  box(x-4,9,143,77,15,'#e7a5b0');box(x,13,135,69,12,cream);box(x+4,17,127,61,10,'#bde5f2');
  outside(c,x+4,17,127,61,x>200);
  for(const u of [44,88])box(x+u,15,4,65,2,cream);
  box(x+2,49,130,4,2,cream);box(x-7,78,149,7,3,cream);drapes(c,x,13,135,66);plant(x+18,70)
 }
 box(181,9,158,110,14,'#bd848e');box(185,13,150,102,11,'#d1e9e5');
 box(208,22,104,50,7,cream);box(217,30,49,4,2,'#e7a2b6');
 for(let i=0;i<4;i++)box(220+i*12,56-i*4,8,9+i*4,3,['#90c1af','#ebac9b','#b8acdb','#e798ad'][i]);
 for(let i=0;i<3;i++)box(275+i*9,37+i%2*8,8,10,1,'#f8d58b');
 for(let i=0;i<3;i++)box(217+i*32,70,22,22,8,rose);
 dot(260,90,52,13,wood);dot(260,87,52,13,'#ffe1ab');
 for(const u of [188,304])box(u,16,28,97,8,'#ffffff77');
 for(const u of [201,318])plant(u,108);
 const accents=['#f29ba8','#8fc9b8','#ab9cd6','#ecbe75','#9fc1e5','#dd8ba6'];
 function desk(x,y,i){
  const a=accents[i%6];
  dot(x,y+19,53,8,'#9a605722');
  for(const u of [-40,35])box(x+u,y,6,21,3,wood);
  box(x-51,y-12,102,26,9,wood);box(x-51,y-16,102,25,9,'#fff1d5');
  box(x-18,y-32,36,27,4,ink);box(x-15,y-29,30,21,2,'#c4e4ec');
  for(let j=0;j<3;j++)box(x-11,y-25+j*5,10+(j+i)%3*5,3,1,j===1?cream:a);
  box(x-21,y-5,42,7,3,'#a694ab');box(x-9,y-4,18,2,1,cream);
  for(let j=0;j<3;j++)box(x-44+j,y-4-j*4,18,4,1,accents[(j+i)%6]);
  if(i%2)plant(x+33,y-9);else{
   dot(x+39,y-5,5,5,rose);dot(x+39,y-5,3,3,cream);box(x+27,y-12,11,13,4,rose);
   for(let j=0;j<2;j++)dot(x+30+5*j+Math.sin(t*2+j),y-16-(t*6+j*3)%9,1.6,3,'#fffaf2cc')
  }
 }
 seats.forEach(([x,y])=>box(x-20,y-35,40,39,12,'#d786a1'))
 frontDesks=()=>{
  seats.forEach(([x,y],i)=>{c.save();c.translate(x,y+1);c.scale(.96,.7);desk(0,0,i);c.restore();c.save();c.translate(x-33,y-9);
 if(i===3){
 c.lineWidth=1.3;
 for(const sign of [-1,1]){c.beginPath();for(let n=0;n<=18;n++){const u=sign*4*Math.sin(n/18*Math.PI*2),v=-10+n; n?c.lineTo(u,v):c.moveTo(u,v)}c.strokeStyle=sign<0?'#509f9c':'#c9658f';c.stroke()}
 for(let n=1;n<18;n+=4){const u=4*Math.sin(n/18*Math.PI*2);c.beginPath();c.moveTo(-u,-10+n);c.lineTo(u,-10+n);c.strokeStyle='#e5ab68';c.stroke()}
 c.fillStyle='#ac7d86';c.beginPath();c.ellipse(0,10,7,2,0,0,7);c.fill()
 }else if(i===4){
 c.lineCap='round';c.lineWidth=1.5;
 for(const [u,v,col] of [[-3,-11,'#587c95'],[0,-14,'#a25d83'],[3,-10,'#ce8a59']]){c.beginPath();c.moveTo(u*.6,0);c.lineTo(u,v);c.strokeStyle=col;c.stroke()}
 c.fillStyle='#ac7794';c.beginPath();c.roundRect(-5,-3,10,11,2);c.fill();c.fillStyle='#efd0cf';c.fillRect(-4,-2,8,2)
 }else{c.font='12px Apple Color Emoji, sans-serif';c.textAlign='center';c.fillText(['📋','📚','📊','','','🔍','🌱'][i],0,3)}
 c.restore()});

  c.save();c.translate(260,317);c.scale(1,.82);desk(0,0,4);c.restore();
  box(234,327,52,15,6,'#943f65');c.fillStyle='white';c.textAlign='center';c.font='bold 10px system-ui';c.fillText('Rakshya',260,338)
 };
 box(239,276,42,39,12,'#d786a1');
 box(7,275,132,53,17,rose);box(16,285,114,38,12,'#f5aabc');box(19,301,108,22,9,'#ffd6de');
 for(let x of [8,116])box(x,297,22,33,9,'#e88da9');
 dot(99,295,13,12,cream);dot(99,295,6,6,'#ffc46e');

}


const greetings=['What’s our goal?','Let’s find evidence.','What shall we test?','Let’s write code!','Let’s draft it.','I’ll check the details.','Let’s practice!','My desk'];
function showNames(chosen,speaking){
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
 function pill(x,y,w,h,fill,text,ink){
  ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,h/2);ctx.fill();
  ctx.fillStyle=ink;ctx.fillText(text,x,y+.5)
 }
 ctx.font='bold 10px system-ui';
 seats.forEach(([x,y],i)=>{
  const left=i<3;
  pill(x+(left?69:-69),y-(19),38,16,i===chosen?'#973f61':'#fff9f4',roles[i].alias||roles[i].name,i===chosen?'white':'#65384a')
 });
 if(speaking&&chosen>=0&&chosen<7){
  const [x,y]=seats[chosen],dir=chosen<3?1:-1;
  const text=greetings[chosen],w=ctx.measureText(text).width+17;
  ctx.fillStyle='#ffdaea';ctx.beginPath();ctx.moveTo(x+16*dir,y-30);ctx.lineTo(x+30*dir,y-39);ctx.lineTo(x+30*dir,y-25);ctx.fill();
  pill(x+dir*(24+w/2),y-33,w,21,'#ffdaea',text,'#71344e')
 }
 ctx.restore()
}
function puppy(x,y){const t=motion?performance.now()/1000:0,c=ctx;c.save();c.translate(x,y);c.scale(.82,.82); function oval(x,y,w,h,color,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fillStyle=color;c.fill()}
 const fur='#eab16f',cream='#fff2dc',ear='#a76143';
 oval(0,0,37,5,'#76304238');
 oval(-29,-18,6,16,fur,-.8+Math.sin(t*6)*.45);
 oval(-6,-14,25,14,fur);oval(-19,-5,11,5,cream);oval(7,-4,10,5,cream);
 oval(8,-19,15,5,'#c55878');oval(9,-14,3,3,'#ffdb89');
 c.translate(9,-33+Math.sin(t*3));c.rotate(.11*Math.sin(t*1.6));
 oval(0,0,21,19,fur);for(const d of [-1,1]){
 oval(d*20,-1,8,16,ear,-d*.32);oval(d*8,0,3,Math.sin(t*2)>.98?.5:4,'#442638');oval(d*8-1,-1,1,1,'white')}
 oval(0,14,4,6,'#f18d99');oval(0,8,11,7,cream);oval(0,5,4,3,'#382637');c.restore()
}
const seats=[[55,130],[55,194],[55,258],[465,130],[465,194],[465,258],[465,322]];

let startDog=-9000,dogX=62,dogY=312;
function dogWalk(now){
 const reduce=!motion;
 const age=now-startDog,p=Math.min(1,age/5400);
 const u=reduce||p>=1?0:Math.sin(Math.PI*p)**2;
 dogX=62+206*u;dogY=312-76*u+u*18*Math.sin(p*6.28)-u*5*Math.abs(Math.sin(age/80));
 ctx.save();ctx.translate(dogX,dogY);ctx.scale(.75,.75);if(!reduce&&p>.5&&p<1)ctx.scale(-1,1);puppy(0,0);ctx.restore();
 if(age<1200){ctx.fillStyle='#fff0f5';ctx.beginPath();ctx.roundRect(dogX+5,dogY-54,47,16,7);ctx.fill();ctx.fillStyle='#8e3857';ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.fillText('Woof!',dogX+28,dogY-43)}
}
function renderStudio(time,id,elapsed){
 const chosen=roles.findIndex(r=>r.id===id);
 ctx.save();ctx.scale(W/560,H/347);ctx.translate(20,0);
 paintRoom(time);
 ctx.save();ctx.fillStyle='#fff4f7';ctx.beginPath();ctx.roundRect(39,315,48,14,7);ctx.fill();
 ctx.fillStyle='#843951';ctx.textAlign='center';ctx.font='bold 10px system-ui';ctx.fillText('Sparkle',63,325);ctx.restore();
 [...seats,[260,315]].forEach(([x,y],i)=>{
  const k=meeting?Math.min(1,Math.max(0,(elapsed-i*440)/3700)):0;
  x+=(235+i*8-x)*Math.min(1,k*2);y+=(105-y)*Math.max(0,2*k-1);
  ctx.save();ctx.globalAlpha=Math.min(1,(1-k)*5);
  portrait(ctx,x,y,i===7?48:41,roles[i],i===7,k>0&&k<1,!meeting&&motion&&chosen===i&&time-greetingAt<2000);
  ctx.restore()
 });
 frontDesks();dogWalk(time);roomLight(ctx,"office");if(!meeting)showNames(chosen,time-greetingAt<4600);
 ctx.restore()
}
let elapsed=0,previous=0;
function frame(t){
 skyClock=clockScene(!motion);
 if(meeting&&playing)elapsed+=Math.min(80,t-previous);
 previous=t;
 const inside=meeting&&(!motion||elapsed>=7100);
 if(inside&&!focused){setFocus(true);render();schedule()}
 if(inside){meetingView(ctx,t)}
 else{renderStudio(t,selected,meeting?elapsed:0);if(meeting){$('bubble').hidden=true;$('sceneStatus').textContent='Walking to the huddle room…';$('meetingDetail').hidden=true;$('advance').disabled=true}}
 requestAnimationFrame(frame)
}
function fillPortrait(r,c){c.clearRect(0,0,42,42);rect(c,0,0,42,42,"#f5dce9");rect(c,2,2,38,38,"#f2cce1");portrait(c,21,42,39,r,r.id==="human",false)}
function chooseRole(id){greetingAt=performance.now();selected=id;render()}
function build(){
  for(const r of roles){
    const b=document.createElement("button");b.className="desk";b.dataset.role=r.id;const n=roles.indexOf(r),[x,y]=seats[n]||[260,315];b.style.left=(x+20)/560*100+"%";b.style.top=(y-22)/347*100+"%";b.setAttribute("aria-label","Meet "+r.title);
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
  document.documentElement.classList.toggle("calm",!motion);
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
$("motion").addEventListener("click",()=>{motion=!motion;if(!motion)startDog=-9000;render()});
$("advance").addEventListener("click",()=>{if(meeting&&focused&&speakerIndex<7){speakerIndex++;render();schedule()}});
$("return").addEventListener("click",stop);$("wideView").addEventListener("click",stop);
ctx.canvas.width=1200;ctx.canvas.height=876;ctx.scale(2,2);build();render();requestAnimationFrame(frame);
