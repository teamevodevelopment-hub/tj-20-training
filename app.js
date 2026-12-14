const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),nav=$('nav'),storage='tj.v1'
const date=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),pad=n=>String(n).padStart(2,'0'),day=s=>new Date(s+'T12:00:00'),plus=(s,n)=>{let d=day(s);d.setDate(d.getDate()+n);return date(d)},diff=(a,b)=>Math.round((day(a)-day(b))/86400000),today=()=>date(new Date()),nice=s=>day(s).toLocaleDateString('en-CA',{month:'short',day:'numeric'}),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let D=JSON.parse(localStorage.getItem(storage)||'null')||{start:'2027-01-01',gym:'19:45',goal:120,advance:false,days:{},unit:'lb',name:'TJ',voice:false}
// One-time migration. Keep existing records at their original dates.
if(!D.jan2027){
 D.start='2027-01-01'
 D.jan2027=true
 D.repeat={}
 try{localStorage.setItem(storage,JSON.stringify(D))}catch{}
}
const friday=()=>day(D.start).getDay()===5
const sundayOffset=()=>friday()?2:6
const daySlot=i=>friday()?[0,1,6,2,3,4,5][i%7]:i%7
const endDate=()=>plus(D.start,181)
let ix=nowIndex(),page=0,week,wd,dt,r,kind,plan,sets,minutes,timer=0,menu=['Today','Train','Fuel','Progress','Coach']
const prepStart='2026-12-15'
function prepping(){return D.start==='2027-01-01'&&today()<D.start&&ix===0&&[0,2,4].includes(page)}
function nowIndex(){return Math.max(0,Math.min(181,diff(today(),D.start)))}
function save(){if('caches' in window){let a=D.days[today()]||{};caches.open('tj-coach').then(c=>c.put('./status',new Response(JSON.stringify({day:today(),checked:!!(a.done||a.rest||a.arrived),rest:a.rest,night:a.food?.night!=null,met:Object.values(a.food||{}).reduce((x,y)=>x+y,0)>=D.goal,omega:a.sup1,greens:a.sup3,creatine:a.sup0})))).catch(()=>{})}try{localStorage.setItem(storage,JSON.stringify(D))}catch{alert('Storage full. Export a backup in Coach before closing.')}}
const paths=['M3 10L12 3 21 10V21H15V14H9V21H3Z','M2 10v4m3-8v12m3-14v16m0-8h8m0-8v16m3-14v12m3-8v4','M4 3v6q0 5 7 2V3M8 3v18m11 0V3q-6 5-4 11h4','M4 20v-6m6 6V9m6 11V4m5 16H2','M3 4h18v13H9l-5 4V4m5 6h.1m3 0h.1m3 0h.1','M4 17h16l-2-4V9a6 6 0 0 0-12 0v4ZM10 20q2 3 4 0','M4 7h16M4 17h16M9 4v6m6 4v6']
const icon=i=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[i]+'"/></svg>',btn=(l,f,c='',a='')=>`<button class="${c}" onclick="${f}" ${a}>${l}</button>`,bar=(n,d)=>`<div class="bar"><i style="width:${Math.min(100,n/d*100)}%"></i></div>`,tick=x=>`<i class="${x?'yes':''}">${x?'✓':''}</i>`,line=(l,f,sub='',mark='')=>btn(mark+'<span>'+l+'<small>'+sub+'</small></span>›',f,'line')
function popup(title,body){modal.classList.remove('zoom');modal.innerHTML='<div class="row"><h3>'+title+'</h3>'+btn('✕','closePop()','','aria-label="Close"')+'</div>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0}
function closePop(){modal.close();modal.innerHTML=''}
modal.oncancel=()=>{modal.innerHTML=''}
function go(n,i=ix){if(i!==ix||n!==4)draft=null;closePop();ix=i;page=n;render();scrollTo(0,0)}
function update(k,x){r[k]=x;save();render()}
const phases=['Foundation','Conditioning','Build strength','Build muscle','Refine technique','Summer review']
const sessions={
  'Full body A':[2,4,6,8,18,10],'Full body B':[12,14,15,17,11,19],'Full body C':[3,5,7,9,20,21],
  'Upper A':[4,6,15,8,17],'Upper B':[14,5,7,16,9,17],'Lower A':[3,12,20,10,18],'Lower B':[2,13,21,11,19],
  'Full A':[22,23,6,20,15,8,17],
  'Full B':[26,14,29,32,28,11,19],
  'Full C':[3,24,25,33,9,31,44],
  'Upper 1':[23,6,14,15,17,8,28],
  'Lower 1':[22,26,20,27,11,19],
  'Upper 2':[24,25,41,29,9,31,16],
  'Lower 2':[32,33,40,37,38,44,18]
}
const circuits={
 'Bike mix':[[1,8],[34,12],[1,15],[19,0],[18,0],[1,5]],
 'Cross train':[[34,7],[36,8],[1,15],[35,5],[37,0],[38,0],[34,5]],
 'Easy spin':[[1,10],[34,12],[1,15],[18,0],[19,0],[1,6]],
 'Cardio A':[[1,8],[34,15],[36,8],[1,14],[34,5]],
 'Cardio B':[[34,8],[1,15],[35,5],[34,15],[1,7]]
}
const purpose={
 'Full A':'Leg press, horizontal push and pull, then arms.',
 'Full B':'Hip hinge, vertical pull, shoulders and single-leg control.',
 'Full C':'Squat, incline press, supported row and glutes.',
 'Bike mix':'Keep it conversational. Alternate machines, then train core control.',
 'Cross train':'Easy endurance and hips. Keep stair resistance low. Swap the rower if your back feels uncomfortable.',
 'Easy spin':'Low effort throughout. Finish the week fresh.',
 'Cardio A':'Steady cross-training. Swap rowing for cycling if needed.',
 'Cardio B':'Light effort. Keep the stair block optional after leg day.'
}
// Freeze the chosen ramp on the first logged set. Prior saved sessions retain their original layout.
const introNames=['Ease A','Easy mix','Ease B','Easy ride +','Ease C','Spin mix','Recovery']
const introLifts=[
 [[4,6],[22,4],[14,22]],
 [[4,6,22],[22,14,29],[23,6,20]],
 [[22,23,6,20],[26,14,29,11],[3,24,25,12]],
 [[22,23,6,20,15],[26,14,29,11,19],[3,24,25,12,9]],
 [[22,23,6,20,15,8],[26,14,29,32,28,11],[3,24,25,33,9,31]],
 [sessions['Full A'],sessions['Full B'],sessions['Full C']]
]
for(let j of [0,2,4])sessions[introNames[j]]=[]
function level(w){return D.repeat?.[w]??w}
function introPlan(stage,j){
 const cardio=stage===0?[[1,10],[34,6],[1,4]]:[[1,10],[34,8+stage*2],[1,6+stage]]
 if(j%2===1){
  if(j===3)cardio.reverse()
  if(j===5)cardio[1][1]=Math.max(5,cardio[1][1]-3)
  if(j===3){cardio[0][0]=34;cardio[1][0]=1;cardio[2][0]=34}
  if(stage>=3)cardio.splice(2,0,[j===3?37:18,0])
  return cardio
 }
 const ids=introLifts[stage][j/2]
 return [[1,stage===0?8:10],...ids.map(id=>[id,0]),[34,stage===0?8:10],[1,4]]
}
function repeatWeek(){
 D.repeat??={}
 const previous=level(week-1)
 for(let w=week;w<26;w++)D.repeat[w]=previous+w-week
 save();render()
}
function rampInfo(){
 if(week<1||level(week-1)>=6||r.started||r.done||Array.from({length:7},(_,j)=>D.days[plus(dt,j-wd)]).some(d=>d?.started||d?.stage!=null||d?.done))return ''
 return '<p>Still sore enough to disrupt work? Rest today. When ready, keep last week’s volume for another week.</p>'+(level(week)===level(week-1)?'<strong>Repeating previous level</strong>':btn('Repeat last week’s level','repeatWeek()','wide'))
}
function schedule(i){
 const w=Math.floor(i/7), stage=level(w),split=stage>=8&&D.advance
 if(stage<6)return {type:introNames[daySlot(i)],count:stage===0?1:2,stage,light:true}
 const type=split&&friday()?['Upper 1','Cardio A','Recovery','Lower 1','Upper 2','Cardio B','Lower 2'][i%7]:(split?['Upper 1','Lower 1','Cardio A','Upper 2','Lower 2','Cardio B','Recovery']:['Full A','Bike mix','Full B','Cross train','Full C','Easy spin','Recovery'])[daySlot(i)]
 const light=[7,15,21,25].includes(stage)
 return {type,count:light||w<2?2:3,min:55,light}
}
function context(){
 week=Math.floor(ix/7);wd=ix%7;dt=prepping()?today():plus(D.start,ix);r=D.days[dt]??={}
 if(prepping()){plan=[];sets=0;minutes=0;kind='Preparation';return}
 let z=schedule(ix)
 const logged=r.done||Object.keys(r).some(k=>k.startsWith('log')&&r[k])
 const intro=wd!==sundayOffset()&&((!logged&&z.stage!=null)||r.stage!=null)
 const stage=r.stage??z.stage
 kind=(['Easy walk','Easy ride'].includes(r.type)&&!r.done&&!r['log0-0']?z.type:r.type)||z.type;sets=r.count||z.count;minutes=z.min
 if(intro){
  kind=introNames[daySlot(ix)]
  sets=stage===0?1:2
  const ids=introPlan(stage,daySlot(ix))
  plan=ids.map(([base,qty],i)=>{
   const count=qty?1:stage===0?1:stage===1&&i>1||stage===2&&i>2||stage===3&&i>4?1:2
   const swap=r.stage===stage?r['swap'+i]:undefined
   return {id:swap??base,base,qty,count,index:i,stage}
  })
  return
 }
 const legacy=!!r.type&&!purpose[kind]&&!circuits[kind]&&!/ [12]$/.test(kind)
 const ids=sessions[kind]
 let blocks=circuits[kind]||[]
 if(ids)blocks=[[legacy?wd%2:1,legacy?5:7],...ids.map(id=>[id,0]),[legacy?1-wd%2:34,legacy?5:sets===2?12:7]]
 if(kind==='Easy walk'||kind==='Easy ride')blocks=[[kind==='Easy ride'?1:0,20]]
 plan=blocks.map(([base,qty],i)=>{
  let id=r['swap'+i]??base
  let count=qty?1:legacy?sets:circuits[kind]?2:i<=3||level(week)>=8&&[8,9].includes(base)?sets:2
  const original=legacy?{16:'Scaption',18:'Standing knee march',19:'Seated march',13:'Heel-dig bridge'}[id]:null
  return {id,qty,index:i,count,base,original}
 })
}
const workSets=x=>x.count??1
const compound=id=>[3,4,6,14,22,23,24,25,26,29,32,33,41,42,45,46].includes(id)
const range=id=>compound(id)?[8,12]:[18,19].includes(id)?[8,10]:[10,15]
function prescription(x){
 if(x.qty)return x.qty+' min · '+(x.index===0?'Easy start':x.index===plan.length-1?'Cool down':'Conversational pace')
 return workSets(x)+' × '+(x.stage===0?'8':range(x.id).join('–'))+([16,18,19,21,32,46].includes(x.id)?' / side':'')+' · '+(compound(x.id)?120:75)+'s rest'
}
function duration(){
 if(r.short)return 10
 return Math.round(plan.reduce((n,x)=>n+(x.qty||x.count*(compound(x.id)?2.65:2))+0.7,0))
}
const sum=()=>Object.values(r.food||{}).reduce((a,b)=>a+b,0),logs=()=>Object.keys(D.days).filter(k=>k<=today()).sort(),wins=()=>logs().filter(k=>D.days[k].done&&sessions[D.days[k].type]),status=()=>r.done?'Complete':r.rest?'Rest logged':kind==='Recovery'?'Rest day':r.started?'In progress':plan.length&&!sessions[kind]?'Optional':'Scheduled'
function render(){
 cancelMic()
context();if(draft&&(!validActions(draft.actions)||dt!==draft.date))draft=null
nav.innerHTML=menu.map((n,i)=>btn(icon(i)+n,'go('+i+','+(i===0?'nowIndex()':'ix')+')',i===page?'accent':'')).join('')
main.innerHTML='<header><div class=brand><em>◢</em> TJ <b>2.0</b></div><div>'+btn(icon(5),'reminders()','','aria-label="Reminders"')+' '+btn(icon(6),'settings()','','aria-label="Settings"')+'</div></header>'+[home,train,fuel,progress,coach][page]()
}
function calendar(){if(prepping())return '<p>'+nice(dt)+' · Preparation · Gym starts Jan 1</p>';return `<div class=row>${btn('‹','go(page,ix-7)','',week?'aria-label="Previous week"':'disabled')} ${btn('Week '+(week+1)+' / 26 · '+nice(plus(dt,-wd))+' ▾','weeks()','link')}${btn('›','go(page,ix+7)','',week===25?'disabled':'aria-label="Next week"')}</div><div class=week>${Array.from(friday()?'FSSMTWT':'MTWTFSS',(l,j)=>{let k=plus(dt,j-wd);return btn('<span>'+l+'</span>'+day(k).getDate()+'<i></i>','go(page,'+(ix+j-wd)+')',j===wd?'selected':D.days[k]?.done?'finished':'','aria-label="'+k+'"')}).join('')}</div>`}
function weeks(){popup('Your 26 weeks',Array.from({length:26},(_,w)=>line('Week '+(w+1)+' · '+phases[phase(w)],'go(page,'+w*7+')',nice(plus(D.start,w*7))+' – '+nice(plus(D.start,w*7+6)))).join(''))}
function phase(w){return [4,8,12,16,22,26].findIndex(n=>w<n)}
function clock(m){m=(m+1440)%1440;return (Math.floor(m/60)%12||12)+':'+pad(m%60)+(m>=720?' PM':' AM')}
function gym(){return Number(D.gym.slice(0,2))*60+Number(D.gym.slice(3))}
function score(){
let pts=(r.done||r.rest||wd===sundayOffset()&&r.review?35:0)+Math.min(25,Math.round(25*sum()/D.goal))+(r.review?10:0)+(r.smokes!=null?10:0)+(r.sleep!=null?10:0)+(r.food?.lunch!=null?10:0)
return '<section><div class=row><strong>Daily consistency</strong><b>'+pts+' / 100</b></div>'+bar(pts,100)+'<small style="margin-top:9px">Training or recovery 35 · Protein 25 · Lunch, check-in, sleep and smoking log 10 each</small></section>'
}
function introText(){
 return daySlot(ix)%2?'Optional easy machines. Keep the resistance low and chat comfortably. Rest instead if you are sore.':'Easy pace. Leave about four reps in reserve. No extra sets today. If soreness interferes with work, take a rest day.'
}
function season(){
 const remaining=diff(D.start,today()),left=diff(endDate(),today())
 const range=nice(D.start)+' – '+nice(endDate())+', '+day(endDate()).getFullYear()
 if(remaining>0)return '<section><strong class=accent>'+range+'</strong><h2>Starts in '+remaining+' '+(remaining===1?'day':'days')+'</h2><p>Preview your plan below. No sessions due yet. NutriBox is optional.</p>'+btn('Preview first workout','go(1,0)','wide')+'</section>'
 if(ix===181||left<0)return '<section><strong class=accent>'+range+'</strong><h2>Final review</h2><p>Compare your weight, waist, energy and strength with the first week.</p>'+btn('Review progress','go(3,181)','primary')+'</section>'
 return '<p class=accent>'+range+' · '+left+' days to review</p>'
}
function home(){
 if(prepping())return '<h1>Today, '+esc(D.name)+'.</h1><p>'+nice(dt)+' · Preparation</p>'+season()+routine()+btn('December iPhone reminders','calendarFile(true)','wide')+'<p>Import once. Skip if you already use push or calendar alerts for these dates.</p>'
 let n=Array.from({length:7},(_,j)=>D.days[plus(dt,j-wd)]).filter(d=>d?.done&&sessions[d.type]&&!d.short).length, title=(r.rest?'Rest logged':r.short?'Short spin':kind).replace(/^Full /,"Full body ").split(' '),first=title.shift(),tim=duration()
return season()+`<h1>${dt===today()?'Today':day(dt).toLocaleDateString('en-CA',{weekday:'long'})}, ${esc(D.name)}.</h1><p>${phases[phase(week)]} · Day ${ix+1} of 182 ${dt!==today()?' · '+nice(dt):''}</p>${calendar()}
<article class=hero><strong>● &nbsp; ${status()}</strong><h1>${first}<br>${title.join(' ')}</h1><p>${plan.length?clock(gym())+' &nbsp;·&nbsp; ~'+tim+' min':'Sunday check-in'}</p>${btn((plan.length?(r.done?'Review':r.started?'Resume':'View')+' workout':'Weekly review')+'<b>→</b>',plan.length?'go(1)':'go(3)')}</article>
<div class=grid><section onclick="go(2)"><strong>Protein</strong><span class=big>${sum()}</span> <small style="display:inline">/ ${D.goal} g</small>${bar(sum(),D.goal)}</section><section onclick="go(3)"><strong>Lift days</strong><span class=big>${n}</span> <small style="display:inline">/ ${level(week)>=8&&D.advance?4:3} this week</small>${bar(n,level(week)>=8&&D.advance?4:3)}</section></div>
<h2>Daily game plan</h2><section>${ix===0||ix===181||wd===sundayOffset()?line(ix===0?'Baseline check':ix===181?'Final check':'Weigh in','metrics()','Before exercise or heat',tick(r.weight)):''}${line('Lunch break','go(2)','1:00 PM · Grab something easy',tick(r.food?.lunch))}${plan.length?line('Gym check-in','checkin()',clock(gym()-10)+' · Time to leave',tick(r.arrived||r.done)):''}${line('Evening check-in','metrics()','Sleep, energy & smoking',tick(r.review))}</section>${routine()}${score()}${note()}`}
function note(){if(prepping())return '<p class=tip>Build the routine first. Training starts January 1.</p>';if(today()<D.start)return '<p class=tip>Preview only. Your first workout opens on '+nice(D.start)+'.</p>';return '<p class=tip><b class=accent>TJ 2.0 &nbsp; / &nbsp; </b>'+ (r.done?'You showed up. Keep that promise again next session.':r.rest?'Recovery logged. Pick your next session and pack your bag.':plan.length&&!sessions[kind]?'Optional day. Rest is a valid choice.':wd===sundayOffset()?'Look at what you did this week. What made it easier to show up?':'Bro, give me the warm-up. Then decide how much you have in the tank.')+'</p>'}
function allowed(){if(dt>today()){alert('This is a preview. Logging opens on '+nice(dt)+'.');return false}return true}
function checkin(){if(!plan.length||r.done||r.rest)return go(1);popup(plan.length&&!sessions[kind]?'Optional easy session':'Are you at the gym yet?',`<p>${plan.length&&!sessions[kind]?'Take the day off if you need it.':'Five minutes away, bro. What’s the move?'}</p>${line('I’m here','arrive()')}${line('Leaving now','go(1);startTimer(300)')}${line('Low motivation','shortSession()','10 easy bike minutes. Showing up counts.')}${line('Exhausted, unwell or in pain','restDay()','Skip training. Stop if anything hurts.')}`)}
function arrive(){if(!allowed())return;r.arrived=true;start();go(1)}
function restDay(){if(!allowed())return;if(r.done)return go(0);r.rest=true;r.done=false;save();go(0)}
function freezeStage(){
 if(plan[0]?.stage!=null&&r.stage==null){
 for(const k of Object.keys(r))if(k.startsWith('swap'))delete r[k]
 r.stage=plan[0].stage
 }
}
function start(){freezeStage();r.started=true;r.rest=false;r.type=kind;r.count=sets;save()}
function shortSession(){if(!allowed())return;if(r.done||!plan.length)return go(1);if(r.started&&!confirm('Switch to an easy spin? Your sets stay saved.'))return;r.short=true;r.started=true;r.rest=false;save();go(1)}
function session(){return r.short?[{id:r['log99-0']?.move??1,qty:10,index:99}]:plan}
function complete(x){return Array.from({length:workSets(x)},(_,j)=>r['log'+x.index+'-'+j]).filter(Boolean).length}
function guide(id){
 const [name,,,,,,files]=lifts[id]
 const controls=files.length>1?'<div class="choices">'+btn('Compare','viewPose(0)','active')+btn('Start','viewPose(1)')+btn('Finish','viewPose(2)')+btn('Loop','viewPose(3)')+'</div>':''
 return '<div class="poses">'+files.map((f,i)=>'<figure><img alt="'+name+' '+(i?'finish':'setup')+'" src="./form/'+f+'"><figcaption>'+(files.length===1?'Setup':i?'02 · Finish':'01 · Start')+'</figcaption></figure>').join('')+'</div>'+controls+(videos[id]?'<a class=watch target=_blank rel=noopener href="https://www.muscleandstrength.com/exercises/'+videos[id]+'">▶ Watch video guide ↗</a>':'')
}
function viewPose(mode){
 document.querySelectorAll('.choices button').forEach((b,i)=>b.classList.toggle('active',i===mode))
 $('.poses').className='poses '+['','first','second','loop'][mode]
}
function library(){
 popup('Exercise library',`<input type=search aria-label="Find an exercise" placeholder="Search by muscle, lift or machine" oninput="filterMoves(this.value)"><div id=results></div>`)
 filterMoves('')
}
function filterMoves(text){
 $('#results').innerHTML=lifts.map(([name,mus,equip,,,alt,files],i)=>i===13||![name,mus,equip].join(' ').toLowerCase().includes(text.trim().toLowerCase())?'':line(name,'inspectMove('+i+')',mus,'<img class=thumb alt="" src="./form/'+files[0]+'">')).join('')||'<p>No match. Try back, press or dumbbell.</p>'
}
function inspectMove(id){
 let [name,mus,equip,setup,cue]=lifts[id]
 popup(name,`<p>${equip} · ${mus}</p>${guide(id)}<p>${setup}</p><p>${cue}</p>${btn('Back to library','library()','wide')}<p><a target=_blank rel=noopener href="https://repdb.co">Exercise data by RepDB (repdb.co)</a></p>`)
}
function station(x,j){
 let done=complete(x),total=workSets(x)
 if(x.original)return line(x.original,'exercise('+j+')','Original workout',tick(done===total))
 return line(lifts[x.id][0],'exercise('+j+')',prescription(x)+(done?' · '+done+'/'+total:''),'<img class=thumb alt="" src="./form/'+lifts[x.id][6][0]+'">') .replace('</span>›','</span>'+(done===total?'✓':'›'))
}
function train(){
 if(r.rest&&!r.done)return '<h1>Recovery</h1>'+calendar()+note()+safetyCard()+btn('Restore planned session',"update('rest',false)",'wide')+recovery()
 let list=session(),all=list.every(x=>complete(x)===(workSets(x)))
return '<div class=row><h1>'+kind.replace(/^Full /,'Full body ')+'</h1>'+btn('Library ↗','library()','link')+'</div>'+calendar()+note()+safetyCard()+rampInfo()+(list.length?`<section><div class=row><strong class=accent>${r.short?'Short session':status()}</strong>${btn('Check in','checkin()','link')}</div><h3>${duration()} min · ${schedule(ix).light?'Lighter week':'Gym session'}</h3><p>${r.short?'Easy effort.':plan[0]?.stage!=null?introText():purpose[kind]||(kind.startsWith('Upper')?'Press, pull and finish with arms.':'Legs, hips and core.')}</p><small>${plan[0]?.stage==null?'Leave 2–3 reps in reserve. ':''}Stop for pain, dizziness or unusual fatigue. Shorten any block as needed.</small>${list.map(station).join('')}</section>${btn(r.done?'Session saved ✓':all?'Finish workout':'Next exercise →',r.done?'go(3)':all?'finish()':'exercise('+list.findIndex(x=>complete(x)<(workSets(x)))+')','primary')}${!r.done?(r.short?btn('Return to full session',"update('short',false)",'link'):btn('Switch to 10 minutes','shortSession()','link')):''}`:'<section>Rest today. Take a comfortable walk if you like.'+line('Sunday assessment','metrics()')+'</section>')+recovery()+`<details><summary>How to progress</summary><p>During the first six weeks add volume gradually. Only move up if everyday activities feel normal. After that use a smooth, comfortable range. If all sets reach the top of their range twice with clean form, try the smallest weight increase. Use the same machine and unit for comparisons. Weeks 8, 16, 22 and 26 are lighter. Enable the four-day split in Settings after week 8 if recovery is good.</p></details>`}
function speak(t){if(D.voice&&window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}
function sameLift(z,id,k){
 if(z?.move!==id)return false
 if(![16,18,19].includes(id))return true
 const type=D.days[k]?.type
 return !!(purpose[type]||circuits[type]||/ [12]$/.test(type))
}
function progression(id,x){
if(x.stage===0)return '8 easy reps. Finish feeling like you could do 4 more. No extra sets.'
if(schedule(ix).light||x.stage<6)return 'Keep the load comfortable. Add the scheduled sets before increasing weight.'
if(x.original)return 'Keep your previous load comfortable.'
const [lo,hi]=range(id)
let history=logs().filter(k=>k<dt).map(k=>Object.values(D.days[k]).filter(z=>sameLift(z,id,k)&&z.unit===D.unit)).filter(a=>a.length).slice(-2)
if(!history.length)return 'Use an easy starting load. Learn the movement first.'
let prev=history.at(-1).at(-1)
if(history.length===2&&prev.load>0&&history.every(a=>a.length>=workSets(x)&&a.every(z=>z.reps>=hi&&z.load===prev.load)))return 'Two sessions at the top of your range. If form was clean and you feel recovered, try the smallest increase.'
return 'Stay with a comfortable load. Aim for '+Math.min(hi,Math.max(lo,prev.reps+1))+' smooth reps if you feel ready.'
}
function exercise(j){let x=session()[j],id=x.id,[name,mus,equip,setup,cue,alt]=lifts[id],prev=logs().filter(k=>k<dt).flatMap(k=>Object.values(D.days[k]).filter(z=>sameLift(z,id,k))).at(-1)
if(x.original){
 name=x.original;mus='Original workout';equip='Previous plan'
 setup=({16:'With thumbs up, lift light weights slightly forward of your sides, then slowly lower.',18:'Stand with support. Alternate controlled knee lifts without leaning.',19:'Sit tall on a bench and alternate knee lifts.',13:'Lie on your back with knees bent. Press heels down and lift hips without arching.'})[id]
 cue='Stay within a comfortable range.';prev=null
}
popup(name,`<p>${equip} · ${mus}</p>${x.original?'':guide(id)}<h3>${prescription(x)}</h3><p>${setup}</p><details><summary>Movement & technique</summary><p>${cue}</p><p class=tip>${lifts[id][7]}</p></details>
${x.qty?btn('Start '+x.qty+' min timer','closePop();startTimer('+x.qty*60+')','wide'):'<small>'+ (prev?'Last set · '+prev.reps+' reps · '+prev.load+' '+prev.unit:'Use 0 for bodyweight. For dumbbells, log each hand.')+'</small><p class=tip>'+progression(id,x)+'</p>'}
${Array.from({length:workSets(x)},(_,i)=>{let z=r['log'+x.index+'-'+i];return '<div class=grid>'+(x.qty?'':`<input type=number min=0 step=any inputmode=decimal aria-label="Weight ${i+1}" id=w${i} placeholder="${D.unit}" value="${z?.load??(prev?.unit===D.unit?prev.load:'')}"><input type=number inputmode=numeric aria-label="Reps ${i+1}" id=p${i} placeholder="Reps" value="${z?.reps??''}">`)+btn(z?'Undo ✓':x.qty?'Mark complete':'Set '+(i+1),'logSet('+j+','+i+')',z?'active':'')+'</div>'}).join('')}
<div class=options>${!complete(x)&&!r.short&&!r.done?[...optionsFor(x)].filter(i=>i!==id).map(i=>btn((i===x.base?'Restore ':'Swap to ')+lifts[i][0],'swap('+j+','+i+')','link')).join(''):''}</div><small><a href="https://repdb.co" target="_blank" rel="noopener">Exercise data by RepDB (repdb.co)</a></small>`)
speak(name+'. '+setup)}
function swap(j,id){if(!optionsFor(session()[j]).includes(id))return;freezeStage();let x=session()[j];r.type=kind;r['swap'+x.index]=id;save();render();exercise(j)}
function logSet(j,i){if(!allowed())return;let x=session()[j],key='log'+x.index+'-'+i
if(r[key]){delete r[key];r.done=false;save();render();exercise(j);return}
let load=x.qty?0:$('#w'+i).value,reps=x.qty?0:Number($('#p'+i).value)
if(!x.qty&&(load===''||!Number.isFinite(+load)||+load<0||!Number.isInteger(reps)||reps<1))return alert('Enter weight (0 for bodyweight) and reps.')
start();r[key]={move:x.id,load:+load,unit:D.unit,reps};save();render();closePop();stopTimer();if(!x.qty)startTimer(compound(x.id)?120:75)}
function finish(){if(!allowed())return;start();r.done=true;save();stopTimer();go(1);speak('Session complete. Nice work, bro.');popup('Session complete ✓','<p>Bro, you showed up. Cool down and get some water.</p>'+btn('Recovery options','closePop();scrollTo(0,document.body.scrollHeight)','primary'))}
let end=0
function startTimer(s){stopTimer();end=Date.now()+s*1000;timer=setInterval(countdown,250);countdown()}
function countdown(){let n=Math.max(0,Math.ceil((end-Date.now())/1000));$('aside').hidden=false;$('aside').innerHTML=(n?Math.floor(n/60)+':'+pad(n%60):'Time’s up')+btn('Dismiss','stopTimer()');if(!n){clearInterval(timer);speak('Time is up.')}}
function stopTimer(){clearInterval(timer);$('aside').hidden=true}
function recovery(){return `<h2>Wind down</h2><section><p>Cool down and rehydrate. If you barely sweat in heat or with strenuous exercise, skip heat and get medical advice first. Leave immediately if you feel unwell. Keep electronics outside. <a href="https://medlineplus.gov/ency/article/003219.htm">Heat safety</a></p>${['Dry sauna','Steam room','Massage chair','Shower'].map((l,i)=>line(l,'recover('+i+')',i<2?'Optional · use the room clock':'Optional',tick(r['rec'+i]))).join('')}</section>`}
function recover(i){if(!allowed())return;if(i<2&&!r['rec'+i]){if(r['rec'+(1-i)])return alert('Choose one heat room per session.');if(!confirm('Log after leaving the room. Did you finish safely?'))return}update('rec'+i,!r['rec'+i])}
const foods={breakfast:['Tea + breakfast wrap',25],lunch:['Yogurt, oats & fruit',20],shake:['3 PM · Whey isolate',27],meal:['Roti, sabji & dal',21],night:['Evening whey isolate',27],tiffin:['Tiffin service',0],extra:['Other food',0]}
function fuel(){return '<h1>Fuel</h1>'+calendar()+`<section><strong class=accent>Protein today</strong><span class=big>${sum()} / ${D.goal} g</span>${bar(sum(),D.goal)}<p>${sum()>=D.goal?'Target met.':D.goal-sum()+' g left. Count your food before adding a second shake.'}</p>${btn('No energy to cook?','easy()','wide')}</section><small>Tap a meal to confirm or edit the estimate. Use package values and actual portions.</small><section>${Object.entries(foods).filter(([k])=>!['night','shake'].includes(k)).map(([k,[l,g]])=>line(l,"meal('"+k+"')",r.food?.[k]!=null?r.food[k]+' g logged':k==='tiffin'&&D.tiffin?'Preset '+D.tiffin+' g · tap only after eating':g?'~'+g+' g':'Enter total',tick(r.food?.[k]!=null))).join('')}</section>
${routine()}<section><div class=row><b>Water · ${r.water||0} ml</b>${btn('−',"adjust(-250)")}${btn('+ 250','adjust(250)')}</div></section>`}
function toggle(k){if(allowed())update(k,!r[k])}
function adjust(n){if(allowed())update('water',Math.max(0,(r.water||0)+n))}
function meal(k){let [name,g]=foods[k];if(k==='tiffin')g=D.tiffin||0;popup(name,`<label>Protein in grams<input type=number id=grams inputmode=numeric value="${r.food?.[k]??g}"></label>${btn('Save meal',"eat('"+k+"')",'primary')}${btn('Remove entry',"eat('"+k+"',true)",'link')}`)}
function eat(k,remove){if(!allowed())return;let g=+$('#grams').value;if(!remove&&(!Number.isInteger(g)||g<0||g>500||!$('#grams').value))return alert('Enter grams.');r.food??={};if(remove)delete r.food[k];else r.food[k]=g;save();closePop();render()}
function easy(){popup('Dinner in five minutes',`<section><strong class=accent>No cooking</strong><p>Rotisserie chicken + bagged salad + whole wheat roti. Roll together with yogurt and chutney.</p></section><section><strong class=accent>Vegetarian</strong><p>Rinsed canned chana + dahi + cucumber + chaat masala. Add a roti or microwave rice.</p></section><section><strong class=accent>Order in</strong><p>Chicken shawarma plate with salad and rice, or paneer tiffin with dal. Ask for the protein per portion.</p></section>${btn('Log a meal',"meal('extra')",'primary')}`)}
const fields={weight:'Weight (kg)',waist:'Waist (cm)',arm:'Upper arm (cm)',chest:'Chest (cm)',thigh:'Thigh (cm)',sleep:'Sleep (hours)',smokes:'Cigarettes',energy:'Energy (1–5)',stress:'Stress before (1–5)',after:'Stress after (1–5)'}
function metrics(){popup('Check-in · '+nice(dt),`<p>Sunday weigh-in before exercise or heat. Leave any measurement blank to skip.</p><form onsubmit="record(event)">${Object.entries(fields).map(([k,l])=>`<label>${l}<input type=number name=${k} step="${k==='smokes'||['energy','stress','after'].includes(k)?1:0.1}" inputmode=decimal min="${['energy','stress','after','weight'].includes(k)?1:0}" max="${k==='sleep'?24:['energy','stress','after'].includes(k)?5:999}" value="${r[k]??''}"></label>`).join('')}<label>What helped today?<input name=memo maxlength=250 value="${esc(r.memo)}"></label>${btn('Save check-in','','primary')}</form>`)}
function record(e){e.preventDefault();if(!allowed())return;for(let [k,v] of new FormData(e.target))r[k]=v===''?undefined:k==='memo'?v:+v;r.review=true;save();go(3)}
function progress(){
let keys=logs(),weights=keys.filter(k=>k>=D.start&&k<=endDate()&&D.days[k].weight),last=weights.at(-1),weekdays=Array.from({length:7},(_,j)=>D.days[plus(dt,j-wd)]||{}),all=keys.filter(k=>D.days[k].done),lift=wins().filter(k=>!D.days[k].short&&k>=D.start&&k<plus(D.start,28)).length
let cov={},times=weekdays.filter(d=>d.done).length
for(let d of weekdays)for(let data of Object.values(d))if(data?.move!=null)for(let muscle of lifts[data.move][1].split(' · '))cov[muscle]=(cov[muscle]||0)+1
let measure=k=>weekdays.filter(d=>d[k]!=null).map(d=>d[k]),avg=a=>a.length?(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1):'–'
return '<h1>Progress</h1>'+calendar()+`<section><strong>Latest weight</strong><div class=big>${last?D.days[last].weight+' kg':'— kg'}</div><small>${last?nice(last)+' · '+(D.days[last].weight-D.days[weights[0]].weight).toFixed(1)+' kg since first log':'Use the same gym scale each Sunday.'}</small>${weights.length>1?'<div class=chart>'+weights.slice(-26).map(k=>'<i title="'+k+' · '+D.days[k].weight+' kg" style="height:'+D.days[k].weight/Math.max(...weights.map(s=>D.days[s].weight))*100+'%"></i>').join('')+'</div>':''}<p>${esc(r.memo)}</p>${btn('Log check-in · '+nice(dt),'metrics()','primary')}</section>
<section><strong>Week ${week+1} review</strong><h2>${times} workouts · ${avg(measure('sleep'))} h sleep avg</h2><p>Average logged protein · ${avg(weekdays.filter(d=>d.food&&Object.keys(d.food).length).map(d=>Object.values(d.food).reduce((a,b)=>a+b,0)))} g<br>Cigarettes · ${measure('smokes').length?measure('smokes').reduce((a,b)=>a+b,0):'–'} across ${measure('smokes').length} logged days</p><h3>Muscle coverage</h3><small>Logged sets by involved muscle, including secondary work. Cardio counts blocks. One set may involve several muscles.</small>${[...new Set(lifts.flatMap(l=>l[1].split(' · ')))].map(m=>'<span class=tag style="opacity:'+(cov[m]?1:.52)+'">'+m+' '+(cov[m]||'–')+'</span>').join('')}</section>
<section><strong class=accent>First four weeks · Tiffin challenge</strong><h2>${lift} / 12 strength sessions</h2>${bar(lift,12)}<p>${lift>=12?'Unlocked! Review your tiffin options.':'Short sessions count toward consistency. Full strength days unlock this milestone.'}</p>${[1,10,25,50,100].filter(n=>n<=all.length).map(n=>'<span class=tag>★ '+n+' workouts</span>').join('')}${keys.some(k=>D.days[k].smokes===0)?'<span class=tag>★ Smoke-free day</span>':''}</section>
<section><strong>Private photos · ${nice(dt)}</strong><p>Saved only on this device. Photos are excluded from backups.</p><input type=file accept="image/*" onchange="photo(this.files[0])">${keys.filter(k=>D.days[k].photo).reverse().map(k=>`<details><summary>${k}</summary><img loading=lazy class=photo src="${D.days[k].photo}">${btn('Delete photo',"erase('"+k+"')",'link')}</details>`).join('')}</section><details><summary>Check-in history</summary>${keys.filter(k=>D.days[k].review||D.days[k].done).reverse().map(k=>'<p>'+k+' · '+(D.days[k].done?D.days[k].short?'Short spin':D.days[k].type:'')+' '+Object.entries(fields).filter(([f])=>D.days[k][f]!=null).map(([f,l])=>l+' '+D.days[k][f]).join(' · ')+'</p>').join('')}</details>`}
async function photo(file){if(!file||!allowed())return;let obj=r,previous=obj.photo;if(obj.photo&&!confirm('Replace this day’s photo?'))return;let img=new Image();img.src=URL.createObjectURL(file);await img.decode();URL.revokeObjectURL(img.src);let c=document.createElement('canvas'),s=Math.min(1,640/Math.max(img.width,img.height));c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);obj.photo=c.toDataURL('image/jpeg',.65);if(JSON.stringify(D).length>2100000){obj.photo=previous;alert('Photo storage nearly full. Keep your originals and remove some older in-app photos first.');return}save();render()}
function erase(k){if(confirm('Delete this photo?')){delete D.days[k].photo;save();render()}}
async function copyBrief(){
 const text='Help me plan a manageable gym session after a long break. My priority is feeling well enough to focus at work tomorrow. Week '+(week+1)+'. '+(wd===sundayOffset()?'Rest day.':session().map(x=>lifts[x.id][0]+' '+prescription(x)).join(', '))+'. Suggest how to keep this easy and what I can skip. Do not increase the workload.'
 popup('Claude on Mac','<p>This copies only the selected routine. Paste it into Ask TJ on your Mac. Your key stays in Keychain. Review before sending.</p><textarea readonly style="width:100%;height:140px;font:inherit">'+esc(text)+'</textarea>'+btn('Copy routine','copyRoutine(this)','primary'))
}
async function copyRoutine(b){try{await navigator.clipboard.writeText($('textarea').value);b.textContent='Copied'}catch{$('textarea').select();b.textContent='Select Copy'}}
function coach(){if(prepping())return '<h1>TJ 2.0</h1>'+calendar()+personalCoach()+note()+line('Preview gym plan','go(1,0)')+line('Reminders','reminders()')+line('Voice, goals & schedule','settings()')
let missed=Array.from({length:7},(_,j)=>plus(today(),-1-j)).filter(k=>k>=D.start&&k<=plus(D.start,181)&&sessions[schedule(diff(k,D.start)).type]&&!D.days[k]?.done&&!D.days[k]?.rest).length
return '<h1>TJ 2.0</h1>'+calendar()+personalCoach()+note()+`<section><strong class=accent>${missed>=2?'Comeback mode':'Your next move'}</strong><h2>${missed>=2?'Chal, bro. Ten minutes today.':kind+' · '+nice(dt)}</h2><p>${missed>=2?'Missed a couple of days? No catch-up marathon. Start small.':'Pack your bag and set your departure time. If you’re in pain or genuinely exhausted, rest.'}</p>${btn('Check in with coach','checkin()','primary')}</section><section>${line('Claude on Mac','copyBrief()','Copy this day’s routine without personal logs')}${line('No energy to cook','easy()')}${line('Reminders','reminders()')}${line('Voice, goals & schedule','settings()')}${line('Six-month plan','weeks()')}${line('Export log backup','backup()','JSON · excludes photos')}</section><p><a href="https://repdb.co" target=_blank rel=noopener>Exercise data by RepDB (repdb.co)</a></p><details><summary>Install & privacy</summary><p>iPhone Safari → Share → Add to Home Screen. Open the installed app before logging. Records live in this browser’s local storage, with no account or cloud sync. Clearing site data can erase them. Protect your device and backups. Local edits use rules. Claude is optional through your Mac. Timers and voice require the app open.</p></details>`}
function download(name,data,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function backup(){download('TJ-log.json',JSON.stringify(D,(k,v)=>k==='photo'?undefined:v,2),'application/json')}
function settings(){popup('Your plan',`<form onsubmit="prefs(event)"><label>Coach calls you<input name=name maxlength=14 required value="${esc(D.name)}"></label><label>Start date (Friday or Monday)<input type=date name=start required value="${D.start}"></label><label>Gym time<input type=time required name=gym value="${D.gym}"></label><label>Protein goal (g)<input name=goal required type=number min=1 max=500 value="${D.goal}"></label><label>Weight for lifts<select name=unit><option>${D.unit}</option><option>${D.unit==='kg'?'lb':'kg'}</option></select></label>${[['advance','Four strength days from week 9'],['voice','Spoken cues & rest alerts']].map(([k,l])=>'<label>'+l+'<select name='+k+'><option value=0>Off</option><option value=1 '+(D[k]?'selected':'')+'>On</option></select></label>').join('')}<p>Changing dates keeps logs on their original dates. Replace any exported reminders after schedule changes.</p>${btn('Save settings','','primary')}</form>`)}
function prefs(e){e.preventDefault();let p=Object.fromEntries(new FormData(e.target));if(![1,5].includes(day(p.start).getDay()))return alert('Choose a Friday or Monday.');Object.assign(D,p,{goal:+p.goal,voice:p.voice==='1',advance:p.advance==='1'});save();go(0,nowIndex());speak('Voice coaching is on.')}
function reminders(){popup('Coach reminders',`<p>Gym at ${clock(gym())} · leave by ${clock(gym()-10)}. Pick one method to avoid duplicates.</p><section><h3>Calendar alerts</h3><p>Save the file and import into a new calendar on your Mac synced to iPhone. Includes December prep, supplement checks, gym alerts and Sunday weigh-ins. Replace earlier imports rather than adding duplicates. Calendar alerts cannot see your logs.</p>${btn('Download .ics','calendarFile()','primary')}</section><section><h3>Adaptive web push</h3><p>Requires a running Mac sender. On iPhone, install from Safari first. Enable, then transfer the private subscription file to your Mac. No workout logs are sent.</p>${btn('Enable & export subscription','subscribe()','wide')}${btn('Disable push','unsubscribe()','link')}<p id=msg></p></section>`)}
function calendarFile(prepOnly=false){let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TJ20//Coach//EN','CALSCALE:GREGORIAN'],stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
const tasks=[['Omega-3 check with breakfast',570],['Optional greens check',720],['Protein and creatine check',900],['Check protein before extra shake',1290]]
function event(label,m,d,repeat=''){
 const start=plus(D.start,d+Math.floor(m/1440)).replaceAll('-','')+'T'+pad(Math.floor((m+1440)%1440/60))+pad((m+1440)%60)+'00'
 lines.push('BEGIN:VEVENT','UID:tj'+start+'-'+label.slice(0,4).replaceAll(' ','')+'@tj20','DTSTAMP:'+stamp,'DTSTART:'+start,'DURATION:PT5M',...(repeat?['RRULE:'+repeat]:[]),'SUMMARY:'+label,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+label,'TRIGGER:PT0M','END:VALARM','END:VEVENT')
}
if(D.start==='2027-01-01'){
 for(const [label,m,from,days] of [['Omega-3 check after breakfast',570,15,17],['Optional greens in water - start with half a scoop',720,17,15],['Whey isolate - one serving',900,20,3],['Whey and daily creatine check',900,23,9]])event(label,m,from-32,'FREQ=DAILY;COUNT='+days)
 if(prepOnly)return download('TJ-December.ics',[...lines,'END:VCALENDAR',''].join('\r\n'),'text/calendar')
}
for(const [label,m] of tasks)event(label,m,0,'FREQ=DAILY;COUNT=182')
event('Baseline check before training',660,0)
event('Final transformation review',660,181)
event('Sunday review and weigh-in',660,sundayOffset(),'FREQ=WEEKLY;COUNT=26')
formatPlan().forEach((type,d)=>{
 if(type==='strength'){event('Pack up. Time to leave for the gym',gym()-10,d);event('Bro - at the gym yet?',gym(),d)}
 if(type==='optional')event('Optional easy machines or rest',gym(),d)
})
download('TJ-reminders.ics',[...lines,'END:VCALENDAR',''].join('\r\n'),'text/calendar')}
async function subscribe(){try{if(!('Notification'in window)||await Notification.requestPermission()!=='granted')throw Error('Open the installed app and allow notifications.');let reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushKey});download('TJ-push.json',JSON.stringify({sub,gym:D.gym,start:D.start,days:formatPlan()}),'application/json');$('#msg').textContent='Subscription exported. Start the sender on your Mac.'}catch(e){$('#msg').textContent=e.message}}
async function unsubscribe(){if(!navigator.serviceWorker)return;let sub=await (await navigator.serviceWorker.ready).pushManager.getSubscription();await sub?.unsubscribe();$('#msg').textContent='Push disabled.'}
if('serviceWorker'in navigator){let controlled=!!navigator.serviceWorker.controller
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled&&!modal.open&&!timer&&!dictation&&!waiting)location.reload()})
navigator.serviceWorker.register('./sw.js');navigator.serviceWorker.addEventListener('message',()=>go(0,nowIndex()))}
render()
let lastOpened=today()
function checkDate(){if(!document.hidden&&!modal.open&&lastOpened!==today()){lastOpened=today();go(0,nowIndex())}}
document.addEventListener('visibilitychange',checkDate)
setInterval(checkDate,60000)
