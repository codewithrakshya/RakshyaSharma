"use strict";
// This public page contains static illustrative data and canvas playback only.
// It has no network requests, authentication, live agent integrations, or task APIs.
const roles=[
  {
    "id": "dot",
    "name": "Dot",
    "title": "Lab Manager",
    "short": "Manager",
    "trait": "My organized side",
    "lens": "The part of me that turns ideas into a plan.",
    "desc": "Keeps the research question, dependencies and approval points clear. Helps each specialist focus on a scoped deliverable.",
    "artifact": "Task brief · Scope, acceptance criteria, dependencies and decisions.",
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
    "trait": "My curious side",
    "lens": "The part of me that keeps asking why.",
    "desc": "Verifies publications, studies their methods and limitations, and follows questions that the existing evidence cannot yet answer.",
    "artifact": "Evidence matrix · Sources, findings, applicability and unanswered questions.",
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
    "trait": "My visionary side",
    "lens": "The part of me that sees connections between research questions.",
    "desc": "Turns scientific ideas into testable hypotheses. Specifies estimands, models, covariates and sensitivity analyses, while separating association from causation.",
    "artifact": "Analysis specification · Model, assumptions, contrasts and sensitivity checks.",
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
    "trait": "My builder side",
    "lens": "The part of me that likes making things work.",
    "desc": "Turns approved methods into reproducible pipelines, validates inputs and documents dependencies, code and quality checks.",
    "artifact": "Reproducibility checklist · Versioned code, synthetic tests and QC.",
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
    "trait": "My storytelling side",
    "lens": "The part of me that wants science to make sense to other people.",
    "desc": "Connects scientific statements to evidence and communicates methods, findings and uncertainty with precision.",
    "artifact": "Claim-to-evidence outline · Draft language and evidence placeholders.",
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
    "trait": "My challenger side",
    "lens": "The part of me that asks what could be wrong.",
    "desc": "Challenges the design, assumptions and interpretation. Looks for bias, contradictory evidence and limitations before accepting a claim.",
    "artifact": "Review memo · Major concerns, limitations and suggested corrections.",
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
    "trait": "My encouraging side",
    "lens": "The part of me that enjoys learning, teaching and trying again.",
    "desc": "Explains scientific methods from first principles, tests understanding and encourages honest, confident scientific reasoning.",
    "artifact": "Learning prompt · Worked examples, active recall and teach-back.",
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
    "trait": "The human behind the lab",
    "lens": "I bring these different perspectives together.",
    "desc": "I remain responsible for the research question, scientific choices, evidence, interpretation and communication. The personas assist; I decide.",
    "artifact": "Researcher review · Evaluate evidence, document limitations and decide next steps.",
    "hair": "#2d2726",
    "skin": "#c68759",
    "shirt": "#37664c",
    "style": 2,
    "x": 518,
    "y": 323
  }
];
const stageOrder=["dot","lit","stat","eng","review","write","mentor","human"];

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
    "Mira brings curiosity to the evidence and notes what remains unknown.",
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
// Original pixel-art office. A tiny logical canvas preserves hard-edged sprites at any display size.
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function line(c,x1,y1,x2,y2,col,lw=1){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(Math.round(x1)+.5,Math.round(y1)+.5);c.lineTo(Math.round(x2)+.5,Math.round(y2)+.5);c.stroke()}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function rnd(n){return ((Math.sin(n*92.134+7.31)*9182.22)%1+1)%1}
function shadow(c,x,y,w,h){rect(c,x+3,y+3,w,h,"#37483a22")}
function plant(c,x,y,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);rect(c,-8,0,17,5,"#52654b60");rect(c,-6,-10,13,12,"#824f37");rect(c,-8,-12,17,4,"#b88157");rect(c,-5,-8,11,8,"#a36c48");rect(c,-1,-27,2,18,"#486044");poly(c,[[-2,-14],[-13,-19],[-16,-29],[-10,-29],[-1,-23]],"#476d43");poly(c,[[1,-14],[11,-18],[15,-29],[8,-26],[2,-22]],"#5b8950");poly(c,[[-1,-22],[-5,-32],[0,-38],[5,-32],[3,-23]],"#80a765");rect(c,-12,-25,3,3,"#9abb73");rect(c,8,-24,3,3,"#a8c182");c.restore()}
function shelf(c,x,y,w=42){shadow(c,x,y,w,37);rect(c,x,y,w,37,"#654e3e");rect(c,x+2,y+2,w-4,33,"#ba9670");for(let row=0;row<2;row++){let xx=x+5;const cc=["#9e6652","#6e8c65","#738b93","#bc9b5e","#d4c8a2"];while(xx<x+w-6){const k=Math.round(rnd(xx+row*22)*4),hh=9+Math.round(rnd(xx+row*6)*3);rect(c,xx,y+16+row*16-hh,4,hh,cc[k]);rect(c,xx+1,y+17+row*16-hh,1,hh-3,"#e9d7ad55");xx+=5}rect(c,x+2,y+16+row*16,w-4,3,"#7e6049")}}
function windowFrame(c,x,y,w=85){rect(c,x-3,y-3,w+6,44,"#c7a0b5");rect(c,x,y,w,39,"#f6e8e4");rect(c,x+3,y+3,w-6,32,"#a4c6be");rect(c,x+3,y+21,w-6,14,"#c8d4ae");poly(c,[[x+3,y+31],[x+17,y+17],[x+29,y+29],[x+39,y+19],[x+60,y+33],[x+w-3,y+27],[x+w-3,y+35],[x+3,y+35]],"#8db19a");for(let j=0;j<3;j++){rect(c,x+6+j*21,y+6,12,2,"#d5e4d4");rect(c,x+8+j*21,y+8,16,2,"#d5e4d4")}rect(c,x+w/2-1,y+2,3,34,"#f4e4e5");rect(c,x+2,y+18,w-4,2,"#f4e4e5");rect(c,x-4,y+36,w+8,5,"#fff1e7");rect(c,x-4,y+41,w+8,2,"#c49eac")}
function poster(c,x,y,w,h,type){rect(c,x-1,y-1,w+2,h+2,"#b58fa3");rect(c,x,y,w,h,"#f1e7c7");rect(c,x+3,y+3,w-6,h-6,"#fbf7e4");if(type==="dna"){for(let a=0;a<h-11;a+=3){let dx=Math.round(Math.sin(a/4)*5);rect(c,x+w/2+dx-1,y+5+a,3,3,"#5e907a");rect(c,x+w/2-dx-1,y+5+a,3,3,"#bc8669");line(c,x+w/2+dx,y+6+a,x+w/2-dx,y+6+a,"#b9b9a9")}}else{line(c,x+6,y+h-8,x+w-5,y+h-8,"#90a58c");line(c,x+6,y+6,x+6,y+h-8,"#90a58c");for(let a=0;a<w-13;a+=3)rect(c,x+8+a,y+8+Math.round(rnd(a+9)*(h-19)),2,2,["#648c79","#b98956","#789f8a"][a%3]);}}
function floor(c){rect(c,0,0,W,H,"#eac3d9");rect(c,8,8,584,H-16,"#ae7898");rect(c,10,10,580,62,"#e1b3cf");rect(c,12,13,576,53,"#f4cfe3");rect(c,12,66,576,5,"#c18ba9");rect(c,10,72,580,H-83,"#e8c8bb");for(let y=73;y<H-12;y+=12){const row=(y-73)/12;for(let x=10-(row%2)*26;x<590;x+=52){let cc=["#e8c8bb","#ebcfc3","#efd6c7","#debaac"][Math.floor(rnd(x*3+y*7)*4)];const xx=Math.max(10,x);rect(c,xx,y,Math.min(590,x+51)-xx,11,cc);rect(c,xx+5,y+3,Math.max(0,Math.min(590-xx-7,19)),1,"#c79f9560");rect(c,xx+15,y+9,Math.max(0,Math.min(590-xx-15,25)),1,"#fae0d050")}}rect(c,10,72,580,3,"#b38b80");rect(c,10,H-15,580,4,"#b08a82");rect(c,10,H-11,580,5,"#ac7895");for(const xx of [10,586])rect(c,xx,72,4,H-83,"#d3a2bd");
for(const xx of [56,250,444]){windowFrame(c,xx,20,96)}
shelf(c,14,26,34);shelf(c,194,24,40);shelf(c,550,24,33);poster(c,164,24,22,28,"dna");poster(c,364,25,66,28,"scatter");
// Open circulation paths, lounge and supplies station around the central glass room.
rect(c,151,169,298,8,"#ba9aa080");rect(c,150,307,300,8,"#ba9aa080");
plant(c,18,169,.7);plant(c,582,169,.7);plant(c,17,411,.8);plant(c,583,411,.8);
// Left lounge: a small rose sofa, rug, round coffee table and mug.
rect(c,25,193,120,107,"#b88eaa");rect(c,28,196,114,101,"#ead1e0");rect(c,33,201,104,91,"#e0b5d0");for(let i=0;i<9;i++){rect(c,35+i*11,202,6,1,"#f8dfec");rect(c,35+i*11,290,6,1,"#f8dfec")}
rect(c,37,204,92,28,"#a67d91");rect(c,37,201,92,11,"#dba4c0");rect(c,40,213,86,17,"#f3cadd");rect(c,39,207,9,23,"#c891af");rect(c,119,207,9,23,"#c891af");rect(c,63,213,2,17,"#e2afc9");rect(c,94,213,2,17,"#e2afc9");rect(c,49,207,14,9,"#fdf0dd");rect(c,103,207,13,9,"#b3c6bf");rect(c,48,231,4,4,"#886d70");rect(c,118,231,4,4,"#886d70");
shadow(c,60,253,48,22);rect(c,66,251,36,22,"#b78d77");rect(c,60,257,48,13,"#b78d77");rect(c,63,252,42,16,"#f0d9bf");rect(c,75,254,14,8,"#fff1d8");rect(c,77,256,10,1,"#ab8b9b");rect(c,95,254,5,5,"#fbf0ea");rect(c,100,255,2,3,"#fbf0ea");plant(c,40,287,.6);plant(c,130,286,.6);
// Right research nook: books, storage and a beverage station.
rect(c,455,193,120,107,"#bc93ac");rect(c,458,196,114,101,"#f0d7e3");rect(c,462,199,106,95,"#e6bfd4");shelf(c,463,205,43);shelf(c,522,205,43);rect(c,463,250,102,37,"#b78f83");rect(c,465,249,98,31,"#f0d4bd");rect(c,467,250,94,6,"#f9dfca");rect(c,471,259,41,17,"#d9b5a8");rect(c,516,259,42,17,"#d9b5a8");rect(c,488,266,7,2,"#9d7a75");rect(c,535,266,7,2,"#9d7a75");rect(c,510,234,17,15,"#9d8189");rect(c,513,236,11,8,"#eadccf");rect(c,514,244,10,4,"#765d61");rect(c,533,241,6,8,"#faf0e8");rect(c,540,242,2,5,"#faf0e8");plant(c,468,289,.57);plant(c,563,290,.57);
rect(c,281,H-26,38,11,"#d3a9c3");rect(c,284,H-24,32,7,"#edcde1");for(let x=284;x<316;x+=6)rect(c,x,H-23,2,5,"#c999b9");
}
// Glass enclosure, recessed whiteboard and an eight-seat central meeting table.
const seats=roles.map((r,i)=>({x:237+(i%4)*42,y:i<4?216:280}));
const boardLabels={sex:"PRS × SEX",aging:"AGING + PRS",mr:"PROTEIN / MENOPAUSE"};
function huddleRoom(c,t){
 const x=169,y=178,w=262,h=128;
 shadow(c,x,y,w,h);rect(c,x,y,w,h,"#b88ea7");rect(c,x+3,y+3,w-6,h-6,"#f4dce8");rect(c,x+8,y+8,w-16,h-16,"#fae9ed");
 for(let yy=y+9;yy<y+h-5;yy+=11)for(let xx=x+8;xx<x+w-8;xx+=25)rect(c,xx,yy,24,10,(Math.floor(yy/11)+Math.floor(xx/25))%2?"#f7e5e7":"#f2dce3");
 // Whiteboard and active topic; drawn in the same pixel-art style.
 rect(c,246,183,108,28,"#b893ab");rect(c,248,185,104,24,"#fffdf7");
 c.fillStyle="#875779";c.font="bold 7px monospace";c.textAlign="center";c.fillText(boardLabels[project],300,193);c.textAlign="left";
 for(let k=0;k<3;k++)rect(c,255,197+k*3,25-k*4,1,"#b68ba5");
 line(c,314,204,344,204,"#b6a3b0");line(c,314,195,314,204,"#b6a3b0");
 for(let k=0;k<6;k++)rect(c,317+k*4,201-Math.round(rnd(k+10)*6),2,2,k%2?"#c48aaf":"#8ab3ad");
 rect(c,248,210,104,2,"#cbafbf");rect(c,259,210,12,1,"#7e9a94");rect(c,285,210,8,1,"#b875a3");
 // Back wall glass and door frames.
 rect(c,169,178,76,4,"#a78a9f");rect(c,355,178,76,4,"#a78a9f");rect(c,170,182,5,119,"#a7889e");rect(c,426,182,5,119,"#a7889e");
 rect(c,176,182,68,28,"#d4e8e980");rect(c,356,182,69,28,"#d4e8e980");
 for(const gx of [176,209,356,390]){rect(c,gx,182,2,28,"#aab9c1");line(c,gx+4,204,gx+17,187,"#fffaf3b0",2)}
 // chairs arranged around conference table.
 for(const seat of seats){rect(c,seat.x-10,seat.y-7,20,18,"#a5859b");rect(c,seat.x-8,seat.y-6,16,14,"#cfa5c0");rect(c,seat.x-6,seat.y-3,12,11,"#edc6dc");rect(c,seat.x-3,seat.y+10,6,3,"#a5859b")}
 // table with angled ends, wood lip, papers, laptop and coffee mugs.
 poly(c,[[218,239],[232,232],[368,232],[382,239],[382,264],[368,270],[232,270],[218,264]],"#ad8b80");
 poly(c,[[218,237],[232,228],[368,228],[382,237],[382,259],[368,266],[232,266],[218,259]],"#e5c0ad");
 poly(c,[[222,237],[233,231],[367,231],[378,237],[378,258],[367,263],[233,263],[222,258]],"#f4d8c2");
 rect(c,240,266,4,5,"#976c64");rect(c,356,266,4,5,"#976c64");
 rect(c,257,241,16,11,"#e6e6da");rect(c,258,241,14,10,"#fff7e2");for(let i=0;i<3;i++)rect(c,260,244+i*2,8-i,1,"#b9a1a5");
 rect(c,288,239,25,14,"#a8aeb0");rect(c,290,240,21,11,"#415e60");rect(c,292,242,17,8,"#9ac5b9");rect(c,298,243,7,1,"#fff7d9");rect(c,287,253,27,2,"#788b8b");
 rect(c,324,242,17,11,"#fff7e8");rect(c,327,245,10,1,"#b899aa");rect(c,327,248,8,1,"#b899aa");
 for(const xx of [239,355]){rect(c,xx,248,6,6,"#fff4eb");rect(c,xx+1,249,4,2,"#a8756b");rect(c,xx+6,249,2,3,"#fff4eb")}
 // Side glass panels and lower glass partitions with a central sliding entrance.
 for(const [gx,gw] of [[171,34],[395,34]]){rect(c,gx,210,gw,89,"#d5edf224");rect(c,gx,210,2,89,"#a78da4");line(c,gx+4,230,gx+19,214,"#fff9f3bb",2);line(c,gx+4,265,gx+19,249,"#fff9f3bb",2)}
 rect(c,171,300,111,5,"#a78da4");rect(c,318,300,111,5,"#a78da4");for(const gx of [172,209,246,318,355,392]){rect(c,gx,290,35,11,"#cfe4e8a0");rect(c,gx,290,2,11,"#aa8da4");line(c,gx+4,298,gx+13,291,"#fffaf4bb")}
 rect(c,282,303,36,2,"#d0b9bc");rect(c,279,285,3,18,"#a58ca1");rect(c,318,285,3,18,"#a58ca1");rect(c,281,288,3,8,"#b487a4");rect(c,316,288,3,8,"#b487a4");
 if(meeting){rect(c,170,178,5,5,"#f9b8de");rect(c,426,178,5,5,"#f9b8de")}
}
function monitor(c,x,y,type,active,t){rect(c,x-1,y+1,32,23,"#624e3d55");rect(c,x,y,30,21,"#394e45");rect(c,x+2,y+2,26,16,"#b5d2b3");rect(c,x+3,y+3,24,14,"#284c45");const colors=["#b0d298","#efc58a","#80b8b7"];if(type%3===0){for(let i=0;i<6;i++){let h=3+Math.floor(rnd(i+type*18)*9);rect(c,x+5+i*3,y+15-h,2,h,colors[i%3])}}else if(type%3===1){for(let i=0;i<12;i++){let yy=4+Math.round(rnd(i*3+type)*10);rect(c,x+5+i*2,y+yy,1,2,colors[i%3])}line(c,x+5,y+15,x+26,y+15,"#9dbda6")}else{for(let i=0;i<4;i++){rect(c,x+5,y+5+i*3,5+i*4,1,colors[i%3]);if(i===1)rect(c,x+6,y+5+i*3,3,1,"#e3e9da")}}rect(c,x+13,y+21,5,4,"#586d5a");rect(c,x+8,y+24,15,2,"#566d5c");if(active&&Math.floor(t/400)%2===0)rect(c,x+26,y+19,2,1,"#d9f6a1")}
function chair(c,x,y,color){rect(c,x-11,y-5,22,17,"#72644d60");rect(c,x-10,y-9,20,15,"#53665b");rect(c,x-8,y-8,16,13,color);rect(c,x-7,y+5,14,10,"#788575");rect(c,x-12,y+16,24,2,"#677361");rect(c,x-2,y+12,4,5,"#54665b");}
function desk(c,r,i,active,t){const {x,y}=r;shadow(c,x-52,y+19,104,31);rect(c,x-49,y+21,5,21,"#7b624a");rect(c,x+44,y+21,5,21,"#7b624a");rect(c,x-53,y+14,106,21,"#795d44");rect(c,x-53,y,106,25,"#dfbea8");rect(c,x-50,y+2,100,21,"#efd2bc");rect(c,x-51,y+24,102,5,"#c69f89");rect(c,x-51,y+29,102,2,"#a37c6b");rect(c,x-45,y+31,3,9,"#dfbca4");rect(c,x+45,y+31,3,9,"#dfbca4");
monitor(c,x-17,y-9,i,active,t);rect(c,x-15,y+17,28,5,"#7b8c79");rect(c,x-14,y+17,26,3,"#e8e6d1");for(let k=0;k<6;k++)rect(c,x-12+k*4,y+18,2,1,"#929f8b");rect(c,x+16,y+18,4,5,"#879586");
// role-specific desk props
if(i===1||i===4||i===5||i===6){rect(c,x-44,y+8,18,12,"#9c6f54");rect(c,x-43,y+7,16,12,"#f3edcc");rect(c,x-35,y+8,1,10,"#bcad83");for(let k=0;k<3;k++){rect(c,x-41,y+10+k*2,5,1,"#a1aa91");rect(c,x-33,y+10+k*2,4,1,"#a1aa91")}}else{rect(c,x-44,y+1,15,16,"#516e5c");rect(c,x-42,y+3,11,12,"#c2cfb6");for(let k=0;k<3;k++)rect(c,x-40,y+5+k*3,7,1,"#748e77")}
rect(c,x+34,y+8,8,8,"#f4e4c6");rect(c,x+35,y+9,6,3,"#9b694b");rect(c,x+42,y+10,2,4,"#f4e4c6");rect(c,x+36,y+7,1,2,"#d6c5ab");
if(i===3||i===2){rect(c,x+25,y-3,18,10,"#546b60");rect(c,x+27,y-1,14,6,"#82ac9b");rect(c,x+29,y+2,10,1,"#e9d59d")}
if(i===7){rect(c,x-45,y+6,14,9,"#e2e6ce");rect(c,x-43,y+8,8,1,"#779d80");rect(c,x-40,y+11,5,1,"#779d80")}
chair(c,x,y+43,i%2?"#c4a4b7":"#c99db7");
if(active){rect(c,x-50,y+1,2,5,"#ffe8f5");rect(c,x+48,y+1,2,5,"#ffe8f5");}
}
function sprite(c,x,y,r,s=1,phase=0,walking=false){c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);const dark="#3b3b32",skin=r.skin,hair=r.hair,shirt=r.shirt;let bob=walking?Math.abs(phase%2):0;rect(c,-9,17,18,4,"#4b594230");c.translate(0,-bob);
if(r.style===2){rect(c,-9,-11,18,22,hair);rect(c,-10,-4,4,15,hair);rect(c,6,-5,4,15,hair)}else rect(c,-8,-11,16,11,hair);
rect(c,-6,-13,12,2,hair);rect(c,-8,-11,16,8,hair);rect(c,-6,-6,12,10,skin);rect(c,-8,-3,2,4,skin);rect(c,6,-3,2,4,skin);
rect(c,-5,-7,3,2,hair);rect(c,-1,-9,5,3,hair);rect(c,5,-6,2,3,hair);
rect(c,-4,-2,2,2,dark);rect(c,2,-2,2,2,dark);rect(c,-2,1,4,1,"#b2765a80");rect(c,-2,4,4,2,skin);
if(r.style===0){rect(c,-6,-3,5,4,"#45504c");rect(c,1,-3,5,4,"#45504c");rect(c,-5,-2,3,2,"#d8dfcb");rect(c,2,-2,3,2,"#d8dfcb");rect(c,-1,-2,2,1,"#45504c")}
rect(c,-6,6,12,9,shirt);rect(c,-9,7,4,7,shirt);rect(c,5,7,4,7,shirt);rect(c,-9,12,3,3,skin);rect(c,6,12,3,3,skin);rect(c,-2,6,4,2,"#e8e5cf");rect(c,-5,14,10,3,"#4a514a");rect(c,-5,17,4,3+(walking?phase%2:0),"#3d4a47");rect(c,1,17,4,3+(walking?(phase+1)%2:0),"#3d4a47");rect(c,-6,20+(walking?phase%2:0),5,2,"#303a33");rect(c,1,20+(walking?(phase+1)%2:0),5,2,"#303a33");c.restore()}
function travelPoint(points,progress){let lengths=[],total=0;for(let i=1;i<points.length;i++){let d=Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y);lengths.push(d);total+=d}let remain=Math.max(0,Math.min(1,progress))*total;for(let i=0;i<lengths.length;i++){let d=lengths[i];if(remain<=d||i===lengths.length-1){let q=d?remain/d:0;return {x:points[i].x+(points[i+1].x-points[i].x)*q,y:points[i].y+(points[i+1].y-points[i].y)*q}}remain-=d}return points[points.length-1]}
function meetingPath(r,i){const seat=seats[i],home={x:r.x,y:r.y+48};
 if(i<4){const side=i<2?157:443;return [home,{x:r.x,y:163},{x:side,y:163},{x:side,y:313},{x:300,y:313},{x:300,y:275},{x:300,y:225},seat]}
 return [home,{x:r.x,y:315},{x:300,y:315},{x:300,y:282},seat];
}

// View from the researcher's seat, toward the front wall and whiteboard.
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
  for(const a of far){const r=byId(a.id);chair(c,a.x,a.y+15,"#dba9c5");sprite(c,a.x,a.y-(motion&&r.id===stageOrder[speakerIndex]?Math.floor(t/380)%2:0),r,1.65);if(r.id===stageOrder[speakerIndex])rect(c,a.x-3,a.y-25,6,4,"#b85e95")}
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
  const sideSeats=[{id:"dot",x:113,y:302,s:1.85},{id:"review",x:486,y:302,s:1.85},{id:"write",x:79,y:354,s:2.0},{id:"mentor",x:521,y:354,s:2.0}];
  for(const a of sideSeats){const r=byId(a.id);chair(c,a.x,a.y+20,"#dba9c5");sprite(c,a.x,a.y-(motion&&r.id===stageOrder[speakerIndex]?Math.floor(t/380)%2:0),r,a.s);if(r.id===stageOrder[speakerIndex])rect(c,a.x-3,a.y-30,6,4,"#b85e95")}
  // Researcher's own notebook and coffee at the bottom of the view.
  book(248,365,104,53);mug(368,391);rect(c,358,377,3,33,"#946280");rect(c,358,377,3,4,"#d9adbb");
  rect(c,0,432,600,6,"#b98a7f");
}
function setFocus(value){
  if(value===focused)return;focused=value;
  $("scene").classList.toggle("focused",focused);$("whiteboard").hidden=!focused;$("hotspots").hidden=focused;$("room").hidden=focused;
  $("sceneTitle").textContent=focused?"Inside the huddle room":"Meet my research personas";
  $("sceneEyebrow").textContent=focused?"Researcher’s-eye view":"The virtual office";
  $("wideView").hidden=!focused;
  $("cameraView").hidden=!focused;
  $("bubble").hidden=!meeting||focused;
  $("office").setAttribute("aria-label",focused?"First-person illustration from the researcher's seat facing the whiteboard and the seven specialist personas seated around the conference table":"Original pixel-art office with eight workstations, a huddle room, and a whiteboard");
}
function frame(t){
  ctx.imageSmoothingEnabled=false;
  const shouldFocus=meeting&&(!motion||t-meetingStart>=1950);setFocus(shouldFocus);
  if(focused){meetingView(ctx,t);requestAnimationFrame(frame);return;}
  floor(ctx);huddleRoom(ctx,t);
  roles.forEach((r,i)=>desk(ctx,r,i,false,t));
  const returning=meetingEnd>0&&t-meetingEnd<1850;
  if(meeting||returning){
    for(const [i,r] of roles.entries()){
      const seat=seats[i];const elapsed=meeting?t-meetingStart:t-meetingEnd;const fraction=motion?Math.min(1,Math.max(0,(elapsed-i*65)/1350)):1;const q=meeting?fraction:1-fraction;const pos=travelPoint(meetingPath(r,i),q);
      const speaking=meeting&&r.id===stageOrder[speakerIndex];const bob=motion&&speaking&&fraction>=1?Math.floor(t/420)%2:0;
      if(i<4&&q>=.995){ctx.save();ctx.beginPath();ctx.rect(seat.x-16,seat.y-18,32,228-(seat.y-18));ctx.clip();sprite(ctx,pos.x,pos.y-bob,r,1-(.18*q),0,false);ctx.restore()}
      else sprite(ctx,pos.x,pos.y-bob,r,1-(.18*q),Math.floor(t/135)%2,motion&&fraction<1);
      if(speaking&&fraction>=1){rect(ctx,pos.x-2,pos.y-16,5,3,"#d16da6");rect(ctx,pos.x,pos.y-13,1,2,"#d16da6")}
    }
  } else {
    for(const [i,r] of roles.entries()){const bob=motion&&Math.floor(t/850+i)%7===0?1:0;sprite(ctx,r.x,r.y+48-bob,r,1.05,0,false)}
  }
  requestAnimationFrame(frame);
}
function fillPortrait(r,c){c.clearRect(0,0,42,42);rect(c,0,0,42,42,"#f5dce9");rect(c,2,2,38,38,"#f2cce1");sprite(c,21,18,r,1.15)}
function chooseRole(id){selected=id;render()}
function build(){
  for(const r of roles){
    const b=document.createElement("button");b.className="desk";b.dataset.role=r.id;b.style.left=r.x/W*100+"%";b.style.top=(r.y+26)/H*100+"%";b.setAttribute("aria-label","Meet "+r.title);
    const name=document.createElement("span");name.className="nameplate";name.textContent=r.name+" · "+r.short;name.style.setProperty("--persona",r.shirt);b.append(name);b.addEventListener("click",()=>chooseRole(r.id));$("hotspots").append(b);
    const profile=document.createElement("button");profile.dataset.role=r.id;profile.setAttribute("aria-label","Profile: "+r.title);const icon=document.createElement("span");icon.className="team-icon";icon.setAttribute("aria-hidden","true");icon.style.background=r.shirt;profile.append(icon,document.createTextNode(r.name+" · "+r.short));profile.addEventListener("click",()=>chooseRole(r.id));$("team").append(profile);
  }
}
function render(){
  const r=byId(selected),speaker=byId(stageOrder[speakerIndex]);
  $("profileRole").textContent=r.title;$("profileName").textContent=r.name;$("profileTrait").textContent=r.trait;$("profileLens").textContent=r.lens;$("profileDesc").textContent=r.desc;$("profileArtifact").textContent=r.artifact;fillPortrait(r,pc);
  for(const b of document.querySelectorAll("[data-role]")){b.classList.toggle("selected",b.dataset.role===selected);b.classList.toggle("active",meeting&&b.dataset.role===speaker.id);b.setAttribute("aria-pressed",String(b.dataset.role===selected))}
  $("play").textContent=playing?"Ⅱ Pause playback":meeting?"▶ Resume playback":finished?"↻ Replay sample meeting":"▶ Watch sample meeting";
  $("room").classList.toggle("active",meeting);$("room").querySelector("span").textContent=meeting?"Sample meeting":"Huddle room";$("room").setAttribute("aria-label",meeting?"View the sample meeting":"Watch a scripted sample meeting");
  $("sceneStatus").textContent=meeting?"Illustration · "+speaker.name+" speaking":finished?"Sample meeting complete":"Explore the personas";
  $("motion").textContent=motion?"Motion on":"Motion off";$("motion").setAttribute("aria-pressed",String(motion));
  $("advance").disabled=!meeting||speakerIndex>=7;$("return").disabled=!meeting;
  $("meetingDetail").hidden=!meeting&&!finished;$("meetingHint").hidden=meeting||finished;
  $("speakerCount").textContent=meeting?(speakerIndex+1)+" / 8":finished?"Complete":"Ready to watch";
  const count=meeting?speakerIndex+1:finished?8:0;$("meter").style.width=(count/8*100)+"%";document.querySelector(".meter").setAttribute("aria-valuenow",count);
  if(meeting||finished){$("speakerName").textContent=speaker.name;fillPortrait(speaker,sc);$("speakerQuote").textContent=sample[speakerIndex][0];$("speakerNote").textContent=finished?"The example meeting has concluded. This tour contains no live agents, study results, or real approvals.":sample[speakerIndex][1]}
  $("boardSpeaker").textContent=speaker.name+" · "+speaker.title; $("boardHeading").textContent=sample[speakerIndex][2];$("boardMain").textContent=sample[speakerIndex][3];$("boardNote").textContent=sample[speakerIndex][4];$("boardStep").textContent=(speakerIndex+1)+"/8";
  const bubble=$("bubble");bubble.hidden=!meeting||focused;if(meeting){const seat=seats[roles.indexOf(speaker)];bubble.textContent=sample[speakerIndex][0];bubble.style.left=Math.max(23,Math.min(77,seat.x/W*100))+"%";bubble.style.top=176/H*100+"%"}
}
function cancelTimer(){clearTimeout(timer);timer=null}
function schedule(){cancelTimer();if(playing)timer=setTimeout(()=>{if(speakerIndex===7){finish()}else{speakerIndex++;render();schedule()}},6500)}
function start(){cancelTimer();setFocus(false);meeting=true;playing=true;finished=false;speakerIndex=0;meetingStart=performance.now();meetingEnd=0;render();schedule()}
function finish(){cancelTimer();playing=false;meeting=false;setFocus(false);finished=true;meetingEnd=performance.now();render()}
function stop(){cancelTimer();playing=false;meeting=false;setFocus(false);finished=false;meetingEnd=performance.now();speakerIndex=0;render()}
$("play").addEventListener("click",()=>{if(playing){playing=false;cancelTimer();render()}else if(meeting){playing=true;render();schedule()}else start()});
$("room").addEventListener("click",()=>{if(!meeting)start();else $("meetingDetail").scrollIntoView({block:"nearest",behavior:motion?"smooth":"auto"})});
$("motion").addEventListener("click",()=>{motion=!motion;render()});
$("advance").addEventListener("click",()=>{if(meeting&&speakerIndex<7){speakerIndex++;render();schedule()}});
$("return").addEventListener("click",stop);$("wideView").addEventListener("click",stop);
build();render();requestAnimationFrame(frame);
