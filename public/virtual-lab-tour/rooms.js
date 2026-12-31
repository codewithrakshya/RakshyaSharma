// Visitor-only scenes. No account, storage, or remote execution.
(()=>{
const ctx=$('floor').getContext('2d'),office=document.querySelector('.workspace');
const cast=roles.slice(0,7).map(r=>({...r,alias:r.name}));
const paintPerson=portrait;
let now=0,reduce=!motion,relax=false,lines=[],turn=0,tick=0,paused=false,lastFact=-1;
function el(tag,cls='',text=''){const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
function person(x,y,h,r,self=false,walking=false){paintPerson(ctx,x,y,h,r,self,walking)}
function puppy(x,y){const t=reduce?0:now/1000,c=ctx;c.save();c.translate(x,y);c.scale(.82,.82); function oval(x,y,w,h,color,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fillStyle=color;c.fill()}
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
const banter=[
 [0,'Did anyone else make tea and forget where they put it?'],[1,'It’s next to the notebook.'],[2,'That notebook has become a very good coaster.'],[3,'I have been meaning to stretch since my last email.'],[4,'A walk to the kettle counts as a break.'],[5,'Any plans after work?'],[6,'A quiet evening and a book sounds lovely.'],[0,'I’m saving the last biscuit for future me.']
];
const teaFacts=[
 {text:'A December 2026 Cell study mapped centromere organization across three generations and multiple cell types using fully phased T2T genomes.',label:'Read the Cell study · Dec 4, 2026',url:'https://pubmed.ncbi.nlm.nih.gov/43139034/'},
 {text:'NASA reports that Webb observations of galaxy Hebe may show some of the universe’s earliest stars, about 440 million years after the Big Bang.',label:'NASA science note · Dec 18, 2026',url:'https://science.nasa.gov/missions/webb/evidence-stacks-up-nasas-webb-details-some-of-first-stars-to-form/'}
];
const teaSeats=[[100,166],[207,166],[314,166],[421,166],[60,294],[460,294],[260,316]];
let teaEye=true;
const teaView=document.createElement('button');teaView.type='button';teaView.id='teaView';
function teaViewLabel(){teaView.textContent=teaEye?'Overview':'Researcher view';teaView.setAttribute('aria-label',teaEye?'Switch to break room overview':'Switch to researcher eye view')}
teaView.onclick=()=>{teaEye=!teaEye;teaViewLabel()};teaViewLabel();
$('teaPanel').querySelector('h2').after(teaView);
let teaGuests=[0,1,6],teaVisit=null,lastVisit=0,visitSlot=0,visitNext=2,teaRoam=true;
const teaRotate=document.createElement('button');teaRotate.type='button';teaRotate.textContent='Guests come and go';teaRotate.setAttribute('aria-pressed','true');
teaRotate.onclick=()=>{teaRoam=!teaRoam;teaRotate.textContent=teaRoam?'Guests come and go':'Keep these guests';teaRotate.setAttribute('aria-pressed',String(teaRoam));lastVisit=now};teaView.after(teaRotate);
function teaPlaces(){return teaEye?[[122,224],[260,200],[398,224]]:[[134,210],[260,185],[386,210]]}
function currentTeaSeats(){const pos=teaPlaces();return Array.from({length:7},(_,i)=>{const slot=teaGuests.indexOf(i);return slot<0?[-999,-999]:pos[slot]})}
function welcomeGuest(index){
 if(teaGuests.includes(index)||teaVisit)return;
 const slot=visitSlot++%3,out=teaGuests[slot];teaGuests[slot]=index;lastVisit=now;
 if(!reduce)teaVisit={slot,out,guest:index,start:now}
}
function drawTea(){
 const speaking=lines[turn];
 if(teaVisit&&(reduce||now-teaVisit.start>1900))teaVisit=null;
 if(speaking[0]>=0)welcomeGuest(speaking[0]);
 if(!reduce&&teaRoam&&!teaVisit&&now-lastVisit>24000){
 let next=visitNext++%7;while(teaGuests.includes(next))next=visitNext++%7;welcomeGuest(next)
 }
 const c=ctx;c.save();c.textAlign='center';
 function box(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 const cream='#fff4df',rose='#ce7b94',ink='#764358';
 box(-20,0,560,347,0,'#fae0d8');box(-20,142,560,210,0,'#e8c4aa');
 for(let j=0;j<7;j++)box(-20,149+j*31,560,1,0,'#dcae8f');
 box(91,14,338,114,15,cream);outside(c,99,22,322,98);
 for(let x of [206,307])box(x,18,5,106,0,cream);box(95,76,330,5,0,cream);drapes(c,91,14,338,114);
 box(485,100,55,139,18,'#c18b8f');box(490,105,47,129,13,'#f6ced0');oval(498,177,3,3,'#a66c59');
 box(10,105,64,88,9,'#bc926f');box(13,110,58,73,5,'#e4b68d');
 for(let j=0;j<5;j++)box(18+j*10,111+j%2*6,8,28-j%2*6,2,['#88afa0','#c48498','#f3d593'][j%3]);
 box(14,145,56,4,1,cream);oval(43,164,17,11,cream);oval(43,163,12,6,'#b18165');box(20,185,44,6,2,'#93664f');
 for(let x of [35,468]){
 box(x-10,117,20,25,7,rose);
 for(let j=-2;j<=2;j++){c.save();c.translate(x+j*7,96+Math.abs(j)*5);c.rotate(j*.38);oval(0,0,5,16,j%2?'#8cad92':'#638c79');c.restore()}
 }
 oval(260,270,209,69,'#bd8790');oval(260,269,201,62,'#fff0dc');oval(260,269,193,55,'#ecc4c3');
 const places=teaPlaces();
 for(let slot=0;slot<3;slot++){
 const i=teaGuests[slot],[x,y]=places[slot];
 oval(x,y+9,43,9,'#8a4e5626');box(x-36,y-68,72,76,24,rose);box(x-40,y-24,80,32,15,'#e9a4b4');
 for(const u of [-39,25])box(x+u,y-43,15,47,8,'#d68c9f');
 const label=teaVisit?.slot===slot?teaVisit.out:i;
 box(x-24,y+9,48,15,7,cream);c.font='bold 10px system-ui';c.fillStyle=ink;c.fillText(cast[label].alias,x,y+20);
 if(teaVisit?.slot===slot)continue;
 person(x,y,68+(speaking[0]===i&&!reduce?Math.sin(now/180):0),cast[i],false,false)
 }
 for(const [x,y] of [[66,251],[454,251]]){
 box(x-14,y,4,27,2,'#a4725e');box(x+10,y,4,27,2,'#a4725e');oval(x,y,26,8,'#c68e70');oval(x,y-3,26,7,cream);
 box(x-9,y-24,18,21,5,rose);oval(x+11,y-14,6,6,rose);oval(x+11,y-14,3,3,cream);oval(x,y-23,8,3,'#ad7453')
 }
 if(teaEye){box(231,321,58,18,9,'#d394a8');c.fillStyle=ink;c.font='italic 10px Georgia';c.fillText('Your seat',260,334)}
 if(teaVisit){
 const v=teaVisit,age=(now-v.start)/950,enter=age>=1,t=Math.max(0,Math.min(1,enter?age-1:age)),[sx,sy]=places[v.slot];
 const u=enter?1-t:t;const x=sx+(519-sx)*u,y=sy+(261-sy)*Math.min(1,u*3)+19*Math.sin(Math.PI*u);
 const guest=cast[enter?v.guest:v.out];person(x,y,68,guest,false,true);
 c.fillStyle=ink;c.font='10px system-ui';c.fillText(guest.alias+(enter?' joins':' heads out'),Math.min(480,Math.max(41,x)),y+15)
 }
 roomLight(c,'tea');
 const slot=teaGuests.indexOf(speaking[0]),[sx,sy]=slot>=0?places[slot]:[260,170];
 const arriving=teaVisit?.guest===speaking[0];
 const text=arriving?cast[speaking[0]].alias+' is joining for tea…':(speaking[0]<0?'':cast[speaking[0]].alias+' · ')+speaking[1].replace(/[*#]/g,'').trim();
 const bx=Math.max(159,Math.min(361,sx)),by=slot===1?54:teaEye?97:83;
 box(bx-149,by-20,298,42,16,'#ffe0eb');c.fillStyle=ink;c.font='bold 11px system-ui';
 const cut=text.length>44?text.lastIndexOf(' ',44):-1;
 if(cut>0){c.fillText(text.slice(0,cut),bx,by-3,280);c.fillText(text.slice(cut+1,cut+45)+(text.length>cut+45?'…':''),bx,by+12,280)}else c.fillText(text,bx,by+5,280);
 c.restore()
}
const pmc=id=>'https://pmc.ncbi.nlm.nih.gov/articles/PMC'+id+'/';
const favoriteLinks=[
 'https://www.simonandschuster.com/books/The-Gene/Siddhartha-Mukherjee/9781476733500',
 'https://www.mattridley.co.uk/books/genome-the-autobiography-of-a-species-in-23-chapters/',
 'https://cup.columbia.edu/book/the-epigenetics-revolution/9780231161176/',
 'https://www.hachettebookgroup.com/titles/judea-pearl/the-book-of-why/9780465097616/'
];
const favorites=[
 ['The Gene','Gene','Siddhartha Mukherjee'],
 ['Genome','DNA','Matt Ridley'],
 ['The Epigenetics Revolution','Epi','Nessa Carey'],
 ['The Book of Why','Why','Judea Pearl & Dana Mackenzie']
];
const shelves=[
 [
 ['Polygenic scores and cognitive aging','Aging','Lothian cohort',pmc(7515838),'Would you rather know your starting score or how it changes?','I’d want both. Two people could end up at the same score.','Exactly. What would their paths look like?'],
 ['APOE from age 11 to 90','APOE','Lothian cohorts',pmc(12083660),'Imagine sitting the same test at 11 and 90.','I wonder which questions would feel different.','How would you compare those two versions of yourself?'],
 ['Cognitive change before and after 70','Life course','Childhood to age 82',pmc(9660354),'Where would you split a lifetime into chapters?','At big changes, like leaving home or retiring.','What might a single age cutoff miss?'],
 ['Two decades of cognition and APOE','20 years','Doetinchem cohort',pmc(9708640),'How do you keep a study going for twenty years?','I’d love to hear from people who kept coming back.','And from the people who stopped. What changed for them?'],
 ['Education, genetics and cognitive decline','Education','Educational attainment',pmc(6873779),'What does a year of school mean across generations?','My first thought is how different classrooms can be.','What else would you want to know besides years in school?'],
 ['Genetic risk and healthy aging','Risk','APOE and polygenic scores',pmc(8208779),'How would you explain a risk score over tea?','Maybe as a forecast with a very wide margin.','Which part of that comparison would you change?']
 ],
 [
 ["Lo Manthang’s walled capital", "Mustang", "UNESCO · 15th-century plateau city", "https://whc.unesco.org/en/tentativelists/5256", "Why build a capital so high on a windswept plateau?", "Lo Manthang grew beside the old Kali Gandaki trade corridor.", "What might its walls tell us about who controlled trade?"],
 ["When one Malla kingdom became three", "Malla era", "The Met · Kathmandu Valley, 1482", "https://www.metmuseum.org/essays/arts-of-the-greater-himalayas", "In 1482 the Malla kingdom split into three states.", "Imagine being a sculptor with three royal courts nearby.", "How might the split have changed what patrons commissioned?"],
 ["Silk in the tombs of Samdzong", "Cave tombs", "Upper Mustang · 5th–7th centuries CE", "https://phys.org/news/2016-04-nepali-textile-silk-road-south.html", "What would you expect to survive in a high desert tomb?", "Archaeologists found silk at Samdzong. Even cloth survived.", "How could we tell whether the weaver or the cloth traveled?"],
 ["Beneath the Maya Devi Temple", "Lumbini", "UNESCO · Excavating an ancient shrine", "https://www.unesco.org/en/articles/earliest-buddhist-shrine-south-asia-discovered-lumbini-buddhas-birthplace-nepal", "At Lumbini, archaeologists found traces of a timber shrine.", "They also found an open space at its center.", "What clues could tell us whether a tree once grew there?"],
 ["Kathmandu Valley’s royal squares", "Old cities", "UNESCO · Palaces and temples, 1500–1800", "https://whc.unesco.org/en/list/121", "Imagine market day in a royal square three centuries ago.", "I’d look for the places where worship and daily work met.", "What could worn steps tell us that a palace record might miss?"],
 ["Newar artists in Tibet", "Art & migration", "The Met · Himalayan monastic art", "https://www.metmuseum.org/essays/arts-of-the-greater-himalayas", "Newar artists helped shape the art of Tibetan monasteries.", "I wonder what they taught local apprentices.", "How could we tell a traveling artist from a copied design?"]
 ]
];
let page=-1,reading=[],teaPick=null;
function heritage(id,title,label,source,a,b,c){
 return [title,label,source,'https://whc.unesco.org/en/list/'+id+'/',a,b,c]
}
const regions={
 Nepal:shelves[1],
 'Central America':[
 heritage(675,'The village buried in ash','Joya de Cerén','El Salvador · Around 600 CE','An eruption buried a farming village at Joya de Cerén.','Volcanic ash preserved traces of ordinary households.','What could a kitchen tell us that a palace never would?'),
 heritage(64,'Tikal beneath the forest','Tikal','Guatemala · Maya cities','Tikal’s temples rise through the forest canopy.','I’d want to look beyond the temples for traces of homes.','What would show where the city ended and farmland began?'),
 heritage(129,'Life in the plazas of Copán','Copán','Honduras · Maya archaeology','Imagine standing in a plaza at ancient Copán.','I’d look at who could see the monuments from each entrance.','How might a ruler use a public square to tell a story?'),
 heritage(65,'The earthquake of 1773','Antigua','Guatemala · Colonial history','An earthquake devastated Antigua in 1773.','I wonder who chose to stay and rebuild.','What clues might survive in a repaired wall?')],
 Europe:[
 heritage(394,'How Venice grew in a lagoon','Venice','Italy · Medieval maritime power','Imagine a city spread across more than a hundred islands.','In Venice, the lagoon shaped both trade and daily life.','Whose work kept a maritime city running?'),
 heritage(659,'The passage tombs of the Boyne','Boyne Valley','Ireland · Neolithic landscapes','Why build monumental tombs beside a bend in the Boyne?','I’d look at which hills and tombs you could see from each one.','Could a landscape help a community remember its ancestors?'),
 heritage(404,'Rebuilding the Acropolis','Athens','Greece · Fifth century BCE','Athens transformed its rocky citadel in the fifth century BCE.','Imagine watching the skyline change over a lifetime.','Who was the city hoping to impress?'),
 heritage(80,'An abbey above the tides','Mont-Saint-Michel','France · Medieval pilgrimage','Mont-Saint-Michel rises above a bay with powerful tides.','Imagine arriving as a medieval pilgrim at low tide.','What might the rising water have meant to the people inside?')],
 Peru:[
 heritage(1269,'Caral between desert and river','Caral','Supe Valley · Around 5,000 years ago','Caral stood on a dry terrace overlooking a green valley.','That contrast makes me curious about water and food.','What would it take to sustain a city in that landscape?'),
 heritage(366,'The fall of the Chimú capital','Chan Chan','Pacific coast · Fifteenth century','Chan Chan was the Chimú capital before the Inca conquest.','I wonder how daily life changed for the people who stayed.','Where might that change appear in the archaeological record?'),
 heritage(700,'Images drawn on the desert','Nasca & Palpa','Southern Peru · Ancient geoglyphs','Imagine making an enormous image on a desert plain.','I’d look for the marks left by the people who made it.','How would you test a theory about what those images meant?'),
 heritage(274,'Building on a mountain ridge','Machu Picchu','Andes · Inca architecture','Look at how Machu Picchu fits into a steep mountain ridge.','I’d follow the terraces and look for where rainwater went.','What can the stonework tell us about Inca engineering?')]
};
let region='Nepal',pinned=null,historyPage=-1;
function choices(id,options,value){
 const menu=$(id);menu.replaceChildren(...options.map(v=>new Option(v,v)));menu.value=value
}
function updateChoices(){
 choices('region',Object.keys(regions),region);
 choices('story',['Rotate topics',...regions[region].map(r=>r[0])],pinned?.[0]||'Rotate topics');
}
function showTeaChoice(pick){
 const area=Object.keys(regions).find(k=>regions[k].includes(pick))||'Research';
 choices('teaRegion',[...Object.keys(regions),'Research'],area);
 choices('teaStory',(regions[area]||shelves[0]).map(r=>r[0]),pick[0])
}
$('region').onchange=e=>{
 region=e.target.value;pinned=teaPick=null;historyPage=-1;fillShelf(false)
};
$('story').onchange=e=>{
 pinned=regions[region].find(r=>r[0]===e.target.value)||null;
 teaPick=pinned;fillShelf(false)
};
$('teaRegion').onchange=()=>teaTopic((regions[$('teaRegion').value]||shelves[0])[0]);
$('teaStory').onchange=()=>teaTopic((regions[$('teaRegion').value]||shelves[0])[$('teaStory').selectedIndex]);

function teaTopic(item){
 teaPick=item;openRoom("tea")
}
let lampLevel=2;
const lampSwitch=el('button');
lampSwitch.id='lampSwitch';
lampSwitch.style.cssText='left:25.45%;top:40%;width:8%;height:15%;cursor:pointer;padding:0;border-radius:35%';
function lampLabel(){
 const levels=['off','dim','bright'];
 lampSwitch.title='Reading lamp · '+levels[lampLevel]+' · Click for '+levels[(lampLevel+2)%3];
 lampSwitch.setAttribute('aria-label',lampSwitch.title)
}
lampSwitch.onclick=()=>{lampLevel=(lampLevel+2)%3;lampLabel()};
lampLabel();
let trip=null;
function takeBook(item,row,right){
 const seat=spot;
 copies[seat]=item;moods[seat]='Read';
 trip=reduce?null:{seat,row,right,start:performance.now(),item};
 restPanel()
}
function walkReader(c){
 if(!trip)return;
 const {seat,row,right,start,item}=trip;
 const home=201+seat*118,side=right?459:61;
 const duration=850+Math.abs(home-side)*3;
 const t=performance.now()-start;
 if(t>=duration*2+850||reduce){trip=null;return}
 const u=Math.min(1,t/duration,(duration*2+850-t)/duration);
 const progress=Math.max(0,Math.min(1,(u-.23)/.77));
 const x=home+(side-home)*progress,y=192+49*Math.min(1,u/.23)+10*Math.sin(Math.PI*progress);
 const reach=Math.min(1,Math.max(0,(t-duration-130)/540));
 const lifting=t>duration&&t<duration+850;
 const i=rest[seat];
 if(lifting){
 c.save();c.strokeStyle='#fff1a8';c.lineWidth=3;c.beginPath();c.roundRect((right?383:0)+7,40+41*row,123,39,6);c.stroke();c.restore()
 }
 paintPerson(c,x,y,78,cast[i],false,!lifting);
 if(reach>0){
 const k=reach*reach*(3-2*reach);
 const slide=Math.max(0,(k-.74)/.26),drop=Math.min(1,k/.74);
 const bx=(right?501:19)*(1-slide)+x*slide,by=(56+41*row)*(1-drop)+(y-24)*drop;
 c.save();c.translate(bx,by);c.scale(.7+.3*slide,.7+.3*slide);c.rotate((1-k)*.3);
 c.fillStyle=right?'#478c82':'#924968';c.beginPath();c.roundRect(-18,-12,36,24,3);c.fill();
 c.fillStyle='#fff2d2';c.fillRect(-16,-11,2,22);c.textAlign='center';c.font='bold 8px Georgia';c.fillText(item[1].slice(0,6),1,3,29);
 c.restore()
 }
}

function fillShelf(rotate=true){
 trip=null;
 if(rotate||page<0)page=(page+1)%3;
 const pool=regions[region];
 if(rotate||historyPage<0)historyPage=(historyPage+1)%(pool.length/2);
 const start=pinned?pool.indexOf(pinned):historyPage*2;
 let second=(start+1+(pinned?historyPage:0))%pool.length;
 reading=[...shelves[0].slice(page*2,page*2+2),pool[start],pool[second]];
 updateChoices();
 const panel=$('titles'),links=$('shelfLinks');panel.replaceChildren();links.replaceChildren();
 favorites.forEach(([name,label,author],i)=>{
 const hit=el('a');hit.style.left='3.57%';hit.href=favoriteLinks[i];hit.rel='noopener noreferrer';hit.target='_blank';
 hit.title=name+' · '+author;hit.setAttribute('aria-label','Open book page for '+hit.title);
 hit.style.top=(39+i*41)/347*100+'%';
 hit.onclick=()=>{takeBook(favorites[i],i,false)};
 links.append(hit)
 });
 links.append(lampSwitch);
 reading.forEach((item,i)=>{
 const [name,label,source,url]=item;
 if(i%2===0)panel.append(el('h3','',i?region+' · History & archaeology':'Research · Cognitive aging'));
 const row=el('div','reading'),link=el('a','',name+' ↗');
 link.href=url;link.rel='noreferrer';link.target='_blank';
 link.onclick=()=>{teaPick=item;takeBook(item,i,true)};
 const hit=link.cloneNode(false);hit.setAttribute('aria-label','Open '+name);hit.title='Open '+name;hit.style.top=(39+i*41)/347*100+'%';hit.onclick=link.onclick;links.append(hit);
 const talk=el('button','','Discuss over tea');talk.onclick=()=>teaTopic(item);
 row.append(link,el('small','',source),talk);panel.append(row)
 })
}
$('nextShelf').onclick=fillShelf;
const rest=[6,1],moods=['Read','Nap'],pet={x:185,y:293,u:360,v:254,next:0};
let spot=0;
const copies=[favorites[0],favorites[3]];
const toys=[['Ball',247,271],['Bunny',430,293],['Bone',303,316]];
let play=-1,napping=false;
const napButton=el('button','','Nap');
napButton.title='Send Sparkle to the nap rug';
function napTime(){
 if(napping){wander();return}
 wander(144,287);napping=true;napButton.textContent='Wake';napButton.title='Wake Sparkle'
}
napButton.onclick=napTime;
const sound=new Audio('sparkle.wav');sound.volume=.32;
$('quietBark').onclick=()=>{sound.muted=!sound.muted;$('quietBark').textContent=sound.muted?'Unmute bark':'Mute bark';$('quietBark').setAttribute('aria-pressed',String(sound.muted))};
function yip(){if(!sound.muted){sound.currentTime=0;sound.play().catch(()=>{})}}
function fetchToy(i){
 yip();
 const [,x,y]=toys[i];wander(x-33,y+7);pet.next=now+3000+Math.hypot(pet.x-pet.u,pet.y-pet.v)*11;play=i
}
toys.forEach(([name],i)=>{const b=el('button','',name);b.title='Play with Sparkle';b.onclick=()=>fetchToy(i);$('toys').append(b)});
$('toys').append(napButton);
function restPanel(){
 $('currentBook').textContent=moods[spot]==='Read'?copies[spot][0]+' · '+copies[spot][2]:'Choose a book on the left or a new reading on the right.';
 $('restName').textContent=cast[rest[spot]].alias+' · '+moods[spot];
 for(const [i,b] of [...$('guests').children].entries())b.setAttribute('aria-pressed',i===rest[spot]);
 for(const b of $('moods').children)b.setAttribute('aria-pressed',b.textContent===moods[spot]);
}
function cycleGuest(i){trip=null;spot=i;const opts=['Read','Unwind','Nap'];moods[i]=opts[(opts.indexOf(moods[i])+1)%3];restPanel()}
cast.forEach((r,i)=>{
 const b=el('button','',r.alias);b.onclick=()=>{trip=null;if(rest.includes(i))spot=rest.indexOf(i);else rest[spot]=i;restPanel()};$('guests').append(b)
});
for(const b of $('moods').children)b.onclick=()=>{trip=null;moods[spot]=b.textContent;restPanel()};
function wander(x=36+Math.random()*445,y=246+Math.random()*80){
 napping=false;napButton.textContent='Nap';napButton.title='Send Sparkle to the nap rug';play=-1;pet.u=Math.min(494,Math.max(25,x));pet.v=Math.min(329,Math.max(245,y));pet.next=now+5400;
 if(reduce){pet.x=pet.u;pet.y=pet.v}
}
function drawLounge(dt){
 const c=ctx;c.save();c.textAlign='center';
 const cream='#fff2db',wood='#b87559',dark='#79435a',pink='#f7b5bf',sage='#86af97';
 function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function oval(x,y,w,h,col,a=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fill()}
 const t=reduce?0:now/1000;
 box(-20,0,560,347,0,'#f9d6c3');box(-20,185,560,165,0,'#dea783');
 for(let j=0;j<7;j++)box(-20,188+j*25,560,1,0,'#ca906e');
 for(let j=0;j<3;j++)oval(260,269,236-j*9,75-j*6,['#bc7184',cream,'#f6bdba'][j]);
 c.save();c.translate(23,0);c.scale(.76,1);box(157,10,313,119,12,cream);
 outside(c,165,17,297,103);
 for(let x of [240,314,388])box(x,14,5,108,1,cream);
 box(160,71,306,5,0,cream);
 drapes(c,151,5,326,125);
 c.restore();
 for(const right of [false,true]){
 c.save();if(right)c.translate(383,0);
 box(0,32,137,182,8,wood);box(7,39,123,164,3,'#88534b');
 for(let j=0;j<4;j++){
 const y=79+j*41;
 for(let k=0;k<10;k++){let h=24+(j*5+k*7)%12,x=10+k*11.7;
 box(x,y-h,10,h,2,[sage,'#f4b393','#de8a95','#e6bb65','#b3a1c8'][(k+j)%5]);box(x+1,y-h+5,8,2,0,cream)}
 box(3,y,131,6,2,'#cf9067');box(18,y-10,101,12,4,right?(j<2?'#ffdeeb':'#dbf1e1'):cream);c.font='bold 8px Georgia';c.fillStyle=dark;c.fillText(right?reading[j][1]+' ↗':favorites[j][0],68,y-2,96)
 }
 const pot=right?103:38;
 for(let j=-3;j<=3;j++)oval(pot+j*6,12+Math.abs(j)*2,4,10,j%2?sage:'#53836d',j*.45);
 box(pot-13,18,26,15,5,'#c77a62');box(pot-15,17,30,5,2,cream);
 if(right){
 box(15,25,45,7,2,sage);box(19,19,40,6,2,cream);
 oval(38,14,10,8,'#bd8193');oval(38,9,7,4,cream);
 for(let j=-1;j<=1;j++)oval(38+j*7,5+Math.abs(j)*2,4,4,j?pink:'#fffbde')
 }else{
 box(80,5,31,27,3,wood);box(83,8,25,21,2,cream);
 oval(95,18,8,8,'#f1a9a4');oval(95,18,4,4,'#ffe09b');
 box(69,22,12,10,3,'#fdf3cb');oval(75,18,2,4,'#f8b54c')
 }
 c.restore()
 }
 c.save();c.translate(23,0);c.scale(.76,1);
 box(152,112,316,106,23,'#c97187');box(163,123,294,72,18,pink);box(150,175,322,44,15,'#e8939f');
 for(let x of [144,441])box(x,159,37,64,13,'#d67d91');c.restore();
 for(let j=0;j<2;j++){

 if(trip?.seat===j){
   if(!reduce&&performance.now()-trip.start<2550+Math.abs(201+j*118-(trip.right?459:61))*6)continue;
   trip=null
 }
 const x=201+j*118,i=rest[j],nap=moods[j]==='Nap';
 c.save();c.translate(x,192);sleeping=nap;
 if(nap){oval(33,-22,32,22,cream);c.translate(-35,0);c.rotate(1.22)}
 person(0,0,78,cast[i],false,false);sleeping=false;c.restore();
 if(nap){
 box(x-59,155,75,44,13,sage);for(let k=0;k<4;k++)box(x-51+k*16,156,4,41,2,'#b2ceb0');
 c.fillStyle=dark;c.font='italic bold 15px Georgia';c.fillText('z Z',x+35,128+3*Math.sin(t))
 }else if(moods[j]==='Read'){
 box(x-36,157,72,34,4,['#8e5573',sage,'#b3765b','#8674a4'][Math.max(0,favorites.indexOf(copies[j]))]);box(x-1,157,2,34,1,cream);c.fillStyle=cream;c.font='bold 8px Georgia';c.fillText(copies[j][1].slice(0,5),x+17,176)
 }else{box(x-13,161,26,23,7,cream);oval(x,164,11,4,wood);for(let k=0;k<2;k++)oval(x+5*k,155-(t*8+6*k)%13,2,4,'#ffffffaa')}
 box(x-31,198,62,17,9,j===spot?dark:cream);c.fillStyle=j===spot?cream:dark;c.font='bold 11px system-ui';c.fillText(cast[i].alias,x,210)
 }
 // Brass reading lamp and round end table.
 oval(145,230,32,6,'#80514c30');
 for(const x of [127,158])box(x,194,5,36,2,wood);
 box(115,188,60,10,5,wood);oval(145,189,30,6,'#ffe0b5');
 if(lampLevel){
 const radius=lampLevel===2?69:35;
 const glow=c.createRadialGradient(149,162,2,149,162,radius);
 glow.addColorStop(0,lampLevel===2?'#fff49bdd':'#ffcf7a88');glow.addColorStop(1,'#ffcc6600');
 oval(149,162,radius,radius,glow)
 }
 c.save();c.translate(145,187);c.scale(.76,.76);c.translate(-145,-187);
 oval(145,187,13,3,'#a26042');box(143,146,4,41,2,'#ae7248');
 oval(145,154,8,9,['#ba9589','#ffcc85','#fff7bc'][lampLevel]);
 c.beginPath();c.moveTo(132,129);c.lineTo(158,129);c.lineTo(167,155);c.lineTo(123,155);c.closePath();c.fillStyle=['#a9787a','#e79962','#ffd17b'][lampLevel];c.fill();
 oval(145,129,13,3,['#87565d','#d7835f','#f8bb73'][lampLevel]);oval(145,155,22,3,['#794853','#ffbd76','#fff5bc'][lampLevel]);
 box(157,156,1,11,1,wood);oval(157,168,2,2,wood);c.restore();
 c.save();c.translate(144,282);
 oval(0,4,65,32,'#a359682e');
 for(let i=0;i<26;i++){const a=i*Math.PI/13;oval(55*Math.cos(a),24*Math.sin(a),10,8,'#fff4df')}
 oval(0,0,58,27,'#e391a3');oval(0,0,53,23,'#ffe1de');
 for(const x of [-40,40]){oval(x,2,4,3,'#df9baa');for(let j=-1;j<=1;j++)oval(x+j*4,-3+Math.abs(j),1.5,2,'#df9baa')}
 c.restore();
 toys.forEach(([,x,y],i)=>{
 const active=play===i&&Math.hypot(pet.x-pet.u,pet.y-pet.v)<4;
 c.save();c.translate(x,y);oval(0,3,16,4,'#7a415726');
 if(active&&!reduce){c.translate(0,-13*Math.abs(Math.sin(t*5)));c.rotate(.26*Math.sin(t*7))}
 if(i===0){oval(0,-9,12,12,'#d75b79');oval(0,-9,12,4,'#ffe8af',-.6);oval(-5,-15,3,2,cream)}
 if(i===1){
 for(const d of [-1,1]){oval(d*6,-28,5,13,cream,d*.23);oval(d*6,-28,2,9,pink,d*.23)}
 oval(0,-5,10,9,'#c596cc');oval(0,-15,13,11,cream);
 for(const d of [-1,1]){oval(d*5,-16,1.6,2,dark);oval(d*9,-2,5,4,cream)}
 oval(0,-12,2,1.5,'#db8392')
 }
 if(i===2){c.rotate(-.35);box(-15,-9,30,10,4,cream);for(const d of [-1,1])for(const k of [-1,1])oval(d*14,-4+k*4,6,6,cream)}
 c.restore()
 });
 if(!napping&&!reduce&&now>pet.next&&Math.hypot(pet.u-pet.x,pet.v-pet.y)<2)wander();
 if(reduce){pet.x=pet.u;pet.y=pet.v}
 const dx=pet.u-pet.x,dy=pet.v-pet.y,d=Math.hypot(dx,dy),f=Math.min(1,dt*94/(d||1));
 pet.x+=dx*f;pet.y+=dy*f;
 walkReader(c);roomLight(c,'lounge');
 if(napping&&d<2){
 c.translate(144,283);c.scale(1,1+.03*Math.sin(t*2));
 oval(-5,-4,26,16,'#e8a764');oval(-8,2,23,10,'#fff2dc');
 oval(-16,6,16,6,'#dc924f',.23);oval(-3,9,7,5,cream);
 oval(12,-4,16,15,'#eab16f');oval(0,-4,7,13,'#a76143',.4);oval(27,-6,6,11,'#a76143',-.4);
 oval(15,3,11,7,'#fff2dc');oval(16,1,3,2,'#382637');
 for(const x of [10,21]){c.beginPath();c.arc(x,-6,3,0,Math.PI);c.strokeStyle='#57323c';c.lineWidth=1.6;c.stroke()}
 c.fillStyle=dark;c.font='italic bold 13px Georgia';c.fillText('z Z',34,-22+Math.sin(t*2)*2);c.restore();return
 }
 c.translate(pet.x,pet.y-(d>2?Math.abs(Math.sin(t*10))*5:0));if(dx<0)c.scale(-1,1);puppy(0,0);c.restore()
}

$('floor').onclick=e=>{
 if(!relax){const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)*560/r.width-20;if(x>78&&x<443&&e.clientY-r.top<r.height*.25)drawCurtains();return}
 if(relax){
 const b=e.target.getBoundingClientRect(),x=(e.clientX-b.left)*560/b.width-20,y=(e.clientY-b.top)*347/b.height;
 if(y<112&&x>139&&x<382){drawCurtains();return}
 const toy=toys.findIndex(([,u,v])=>Math.abs(x-u)<23&&y>v-42&&y<v+9);
 if(((x-144)/65)**2+((y-282)/32)**2<=1)napTime();
 else if(toy>=0)fetchToy(toy);
 else if(Math.hypot(x-pet.x,y-pet.y+20)<35){yip();wander()}
 else if(y>216)wander(x,y);
 else if(x<140)$('shelfLinks').querySelector('a').focus();
 else if(x>380)$('titles').querySelector('a').focus();
 else cycleGuest(x<260?0:1);
 return}
};
function setLine(){
 tick=performance.now();
 const [i,line]=lines[turn];$('teaLine').textContent=cast[i].name+' · '+line
}
function next(){do{turn=(turn+1)%lines.length}while(!teaRoam&&!teaGuests.includes(lines[turn][0]));setLine()}
$('nextTea').onclick=next;
$('pauseTea').onclick=()=>{paused=!paused;tick=performance.now();$('pauseTea').textContent=paused?'Resume':'Pause'};
function openRoom(id){
 if(meeting)stop();
 relax=id==='lounge';office.hidden=id!=='goOffice';$('visitRooms').hidden=!office.hidden;
 $('quietRoom').hidden=!relax;$('shelfLinks').hidden=!relax;$('teaPanel').hidden=id!=='tea';
 for(const key of ['goOffice','lounge','tea'])$(key).setAttribute('aria-pressed',key===id);
 if(relax){fillShelf();restPanel()}
 if(id==='tea'){
 const pick=teaPick||reading[2]||regions[region][0];showTeaChoice(pick);
  let fact=Math.floor(Math.random()*teaFacts.length);if(teaFacts.length>1&&fact===lastFact)fact=(fact+1)%teaFacts.length;lastFact=fact;$('teaFact').textContent=teaFacts[fact].text;$('teaFactLink').href=teaFacts[fact].url;$('teaFactLink').textContent=teaFacts[fact].label+' ↗';
 lines=[[1,pick[4]],[4,pick[5]],[6,pick[6]],...banter];
 turn=0;paused=false;$('pauseTea').textContent=paused?'Resume':'Pause';setLine()
 }
}
for(const key of ['goOffice','lounge','tea'])$(key).onclick=()=>openRoom(key);
const dog=el('button');dog.id='sparkleSpot';dog.setAttribute('aria-label','Play with Sparkle');$('scene').append(dog);
dog.onclick=$('playDog').onclick=()=>{yip();if(relax)wander();else{openRoom('goOffice');startDog=performance.now()}};
$('motion').addEventListener('click',()=>{reduce=!motion;tick=performance.now();$('pauseTea').hidden=!motion});
$('pauseTea').hidden=!motion;
openRoom('goOffice');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&office.hidden)openRoom('goOffice')});
function animate(t){
 const dt=Math.max(0,Math.min(.05,(t-now)/1000));now=t;reduce=!motion;
 if(office.hidden){
 ctx.setTransform(3,0,0,3,60,0);
 if(relax)drawLounge(dt);
 else{if(motion&&!paused&&t-tick>4600)next();drawTea()}
 }
 requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
})();
