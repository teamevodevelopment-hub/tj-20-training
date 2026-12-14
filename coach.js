// Only the temporary pairing credential lives in this tab. No provider key in the app.
const pairingKey='tj.link.v1',enc=new TextEncoder(),dec=new TextDecoder()
let draft=null,waiting=false,chat=[],profile=null
const linked=()=>!!sessionStorage.getItem(pairingKey)
function connectUI(){
 popup('Connect Mac',`<p>On your Mac, open Connect Ask TJ.command. Copy the entire private code from Pair TJ.txt. Keep your Mac awake. Paste only the pairing code below.</p><input id=pair autocomplete=off type=password placeholder="Temporary pairing code"><p id=state>Pairing loads your personal coaching profile. This session ends when you disconnect or close the app.</p>${btn('Pair privately','pairMac()','primary')}${btn('Disconnect','unlinkMac()','link')}`)
}
async function communicate(code,op,data){
 const [tag,raw]=code.split('.')
 if(!/^[a-z0-9-]{4,100}$/.test(tag)||!(/^[\w-]{43}$/.test(raw)))throw Error('Check the code from your Mac.')
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(raw.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)),'AES-GCM',false,['encrypt','decrypt'])
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode('TJ-request')},key,enc.encode(JSON.stringify({time:Date.now(),op,data})))
 const res=await fetch('https://'+tag+'.trycloudflare.com/tj',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(80000),body:btoa(String.fromCharCode(...iv,...new Uint8Array(cipher)))})
 if(!res.ok)throw Error('Reconnect the Mac and check both clocks.')
 const bytes=Uint8Array.from(atob(await res.text()),c=>c.charCodeAt(0))
 return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:new Uint8Array([...enc.encode('TJ-response'),...iv])},key,bytes.slice(12))))
}
async function pairMac(){
 const state=$('#state'),code=$('#pair').value.trim()
 if(code.includes('sk-ant-')){state.textContent='Use only the Mac pairing code. The API key stays in Keychain.';$('#pair').value='';return}
 state.textContent='Checking connection…'
 try{
 const result=await communicate(code,'pair')
 if(!result.ok||!state.isConnected)return
 sessionStorage.setItem(pairingKey,code)
 profile=result.profile;chat=[];draft=null;go(4)
 }catch{state.textContent='Could not pair. Use the latest code, keep the Mac awake and retry in a moment.'}
}
function unlinkMac(){sessionStorage.removeItem(pairingKey);chat=[];draft=null;profile=null;go(4)}
function optionsFor(x){
 const base=x.base??x.id
 const choices={4:[23],5:[4],6:[25],25:[6],7:[6],3:[22],22:[3],26:[12],33:[12],12:[],20:[40],40:[20],32:[46],46:[32],38:[],27:[],39:[18],21:[37],37:[21],28:[43],43:[28]}
 const ids=x.qty?[1,34,36,35]:(choices[base]??[lifts[base][5]])
 return [...new Set([base,...ids])].filter(id=>id!==x.id&&(!x.qty?!plan.some(y=>y.id===id):x.stage==null||[1,34].includes(id)))
}
function choices(){
 const fields={
  goal:['Daily protein goal',60,210,'g'],tiffin:['Tiffin preset per serving',0,200,'g · 0 removes preset'],
  gym:['Gym start in minutes from midnight',60,1410,'min'],split:['Four-day split from level 9',0,1,'0 off / 1 on']
 }
 if(dt<=today()){
  fields.weight=['Weight on '+dt,30,350,'kg']
  fields.eaten=['Tiffin eaten on '+dt+' · replace logged total',0,300,'g protein']
  if(!prepping()||dt>='2026-12-20')fields.shake=['Office whey · replace logged total',0,60,'g protein']
  if(!prepping())fields.night=['Evening whey · replace logged total',0,60,'g protein']
  fields.energy=['Energy',1,5,'/ 5']
  fields.smokes=['Cigarettes',0,100,'today']
 }
 if(!r.done&&!r.rest&&plan.length){
  fields.rest=['Recovery instead of training on '+dt,1,1,'']
  if(!r.short&&!plan.some(complete))fields.short=['Easy bike instead on '+dt,1,1,'']
  if(!r.short)for(let x of plan)if(!complete(x)&&!x.original){
    let choices=optionsFor(x)
    if(choices.length)fields['swap'+x.index]=['Replace '+lifts[x.id][0]+' on '+dt,0,100,'',Object.fromEntries(choices.map(i=>[i,lifts[i][0]]))]
  }
 }
 return fields
}
function actionLabel(a){
 const f=choices()[a.key]
 if(a.key==='split')return 'Four strength days from level 9 → '+(a.value?'on':'off')
 if(a.key==='tiffin')return a.value?'Tiffin preset → '+a.value+' g per serving. No meal logged.':'Remove tiffin preset'
 return f[0]+' → '+(f[4]?.[a.value]??(a.key==='gym'?clock(a.value):a.key==='short'||a.key==='rest'?'Yes':a.value+' '+f[3]))
}
function validActions(actions){
 const f=choices()
 if(!Array.isArray(actions)||actions.length>4||actions.some(a=>!a||typeof a.key!=='string'||!Object.hasOwn(f,a.key)||!Number.isFinite(a.value)))return false
 if(new Set(actions.map(a=>a.key)).size!==actions.length)return false
 if(actions.filter(a=>['short','rest','split'].includes(a.key)||a.key.startsWith('swap')).length>1)return false
 return actions.every(({key,value})=>value>=f[key][1]&&value<=f[key][2]&&(key==='weight'||Number.isInteger(value))&&(!f[key][4]||Object.hasOwn(f[key][4],value)))
}
function localParse(text){
 let t=text.toLowerCase().trim().replace(/[.!]+$/,'').replace(/^(?:my weight is now|i weigh now|i now weigh) /,'weight '),m=t.match(/^(?:i weigh |my weight is |weight |log weight |i am )?(\d+(?:\.\d+)?)\s*(kg|kgs|kilograms|lb|lbs)[.!]?$/)
 if(m)return [{key:'weight',value:m[2].startsWith('l')?Math.round(+m[1]*4.5359237)/10:+m[1]}]
 if((m=t.match(/^(?:my )?tiffin (?:has |is )?(\d+)\s*g(?: protein)?[.!]?$/)))return [{key:'tiffin',value:+m[1]}]
 if((m=t.match(/^(?:i )?ate (?:my )?tiffin (\d+)\s*g(?: protein)?[.!]?$/)))return [{key:'eaten',value:+m[1]}]
 if((m=t.match(/^protein goal (\d+)\s*g$/)))return [{key:'goal',value:+m[1]}]
 if(t==='rest today'&&dt===today())return [{key:'rest',value:1}]
 if(t==='short workout')return [{key:'short',value:1}]
 return []
}
function brief(){
 const past=logs().filter(k=>k>=plus(today(),-6))
 const last=logs().filter(k=>D.days[k].weight).at(-1)
 return {profile,selectedDate:dt,today:today(),lastWeightKg:D.days[last]?.weight,goal:D.goal,tiffinPreset:D.tiffin||0,proteinLogged:sum(),gym:D.gym,week:week+1,session:r.rest?'Rest':session().map(x=>[lifts[x.id][0],prescription(x)]),setsLogged:plan.map(x=>[lifts[x.id][0],Array.from({length:workSets(x)},(_,i)=>r['log'+x.index+'-'+i]).filter(Boolean)]),recent:past.map(k=>{const d=D.days[k];return [k,d.done?d.short?'Short':d.type:d.rest?'Rest':'',d.energy,d.sleep]}),recentColumns:['date','completed','energy','sleep'],allowed:choices(),recentConversation:chat.slice(-4).map(x=>[x.role,x.text.slice(0,450)])}
}
function personalCoach(){
 const active=linked(),pending=draft?.date===dt&&draft?.actions?.length
 return `<section class=ask><div class=row><strong class=accent>Ask TJ · ${active?'Mac paired':'On device'}</strong>${btn(active?'Disconnect':'Connect Mac',active?'unlinkMac()':'connectUI()','link')}</div>
 <small>Editing ${dt} · ${kind}</small>
 ${chat.slice(-4).map(x=>'<p class="bubble '+x.role+'">'+esc(x.text)+'</p>').join('')}
 ${pending?'<div class=propose><b>Review changes</b>'+draft.actions.map(a=>'<p>'+esc(actionLabel(a))+'</p>').join('')+'<div class=grid>'+btn('Cancel','cancelDraft()')+btn('Apply','applyDraft()','active')+'</div></div>':''}
 <div class=voiceBox><textarea aria-label="Message to TJ" id=askText maxlength=1200 placeholder="Type or tap the mic…"></textarea>
 <button id=tjMic aria-label="Dictate message" aria-pressed="false" onclick="toggleMic()" ${waiting?'disabled':''}><svg aria-hidden=true width=23 height=23 viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M9 22h6"/></svg></button></div>
 <small id=micHint role=status>Review before sending. Your browser may process speech online.</small>
 <div class=grid>${btn('Local update','sendAsk(false)','wide',waiting?'disabled':'')}${active?btn(waiting?'Asking…':'Ask Claude','sendAsk(true)','primary',waiting?'disabled':''):''}</div>
 <details><summary>How this works</summary><p>Local update understands weight with units, “Tiffin 40 g” for a preset, “Ate tiffin 40 g” for a meal, “Protein goal 120 g”, “Short workout” and “Rest today”. Nothing changes until you apply it.</p>
 <p>Ask Claude uses paid credits. It sends your message, coaching profile, recent conversation, selected session and its logged sets, latest weight, protein totals, past week’s sessions, sleep and energy through your Mac to Anthropic. No photos, address or private journal. Use advice as guidance. Changes affect the selected day unless marked as settings.</p>
 ${active?btn('Preview shared context','previewBrief()','link'):''}</details></section>`
}
function previewBrief(){if(!profile)return connectUI();popup('Context for Claude','<pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify(brief(),null,2))+'</pre>')}
function cancelDraft(){draft=null;render()}
function displayReply(message,reply,date){
 chat.push({role:'user',text:message},{role:'answer',text:String(reply.answer||reply.error||'Please rephrase.').slice(0,2000)})
 chat=chat.slice(-6)
 if(date===dt&&reply.actions?.length){
  if(validActions(reply.actions))draft={date,actions:reply.actions}
  else chat.push({role:'answer',text:'I couldn’t safely match that edit. Check the selected day and units or request one workout change at a time.'})
 }
}
async function sendAsk(remote){
 if(waiting||dictation)return
 const message=$('#askText').value.trim(),date=dt
 if(!message||message.includes('sk-ant-'))return alert('Enter a message without any API key.')
 draft=null
 if(!remote){
 let actions=localParse(message)
 displayReply(message,{answer:actions.length?'Check the details before saving.':'Try “Weight 112 kg” or “Tiffin 40 g”. Connect your Mac for open questions.',actions},date)
 render();return
 }
 const code=sessionStorage.getItem(pairingKey)
 if(!code||!confirm('Send this question and the coaching context listed under How this works to Claude using API credit?'))return
 waiting=true;render()
 try{
 const contextAtSend=brief()
 if(!profile)profile=(await communicate(code,'pair')).profile
 if(sessionStorage.getItem(pairingKey)!==code)return
 const result=await communicate(code,'ask',{...contextAtSend,profile,message})
 if(sessionStorage.getItem(pairingKey)===code)displayReply(message,result,date)
 }catch{if(linked())displayReply(message,{answer:'No response. Check the Mac connection and re-pair. No edits made.'},date)}
 finally{waiting=false;if(page===4)render()}
}
function applyDraft(){
 if(!draft||dt!==draft.date||!validActions(draft.actions))return cancelDraft()
 const old=JSON.stringify(D),log=draft.actions.map(actionLabel).join(' · ')
 for(let {key,value} of draft.actions){
  if(['goal','tiffin'].includes(key))D[key]=value
  else if(key==='gym')D.gym=pad(Math.floor(value/60))+':'+pad(value%60)
  else if(key==='split')D.advance=!!value
  else if(key==='rest')r.rest=true
  else if(key==='short'){r.short=true;r.rest=false}
  else if(key.startsWith('swap')){freezeStage();r.type=kind;r[key]=value}
  else if(['eaten','shake','night'].includes(key)){r.food??={};r.food[key==='eaten'?'tiffin':key]=value}
  else r[key]=value
 }
 const timing=draft.actions.some(a=>['gym','split','rest'].includes(a.key))

 draft=null
 try{localStorage.setItem(storage,JSON.stringify(D));save();chat.push({role:'answer',text:'Saved · '+log+(timing?'. Replace calendar alerts or re-export push settings.':'')})}
 catch{D=JSON.parse(old);alert('Storage full. Changes cancelled.')}
 render()
}
function prepList(row,shake){
 const items=[
 ['2026-12-15','Omega-3',()=>row(1,'9:30 AM · Omega-3','After breakfast · 1 softgel if label matches')],
 ['2026-12-17','Super Greens',()=>row(3,'Noon · Super Greens','Optional · start with ½ scoop in water. Increase only if tolerated, up to the label serving.')],
 ['2026-12-20','Whey isolate',()=>shake('shake','3 PM')],
 ['2026-12-23','Creatine',()=>row(0,'3 PM · Creatine','5 g once daily · mix with whey or water')]
 ]
 const active=items.filter(a=>dt>=a[0]),future=items.filter(a=>dt<a[0])
 return '<h2>Today’s routine</h2><section>'+(active.length?active.map(a=>a[2]()).join(''):'<p>Nothing due today. Start tomorrow after breakfast.</p>')+'</section>'+(future.length?'<h2>Coming up</h2><section>'+future.map(a=>'<p><b class=accent>'+nice(a[0])+'</b> · Add '+a[1]+'</p>').join('')+'</section>':'')+'<small>Log only what you take. Follow the product labels and skip anything you don’t tolerate. Never double up for a missed day.</small>'
}
function routine(){
 const row=(slot,title,hint)=>line(title,"toggle('sup"+slot+"')",hint,tick(r['sup'+slot]))
 const shake=(slot,time)=>line(time+" · Whey isolate","meal('"+slot+"')",r.food?.[slot]!=null?r.food[slot]+' g protein logged':slot==='night'?(sum()>=D.goal?'Goal met · skip if not needed':'Check food first · optional 27 g'):'27 g protein · one serving',tick(r.food?.[slot]!=null))
 if(prepping())return prepList(row,shake)
 return '<h2>Daily routine</h2><section>'+row(1,'9:30 AM · Omega-3','After breakfast · 1 softgel if label matches')+row(3,'Noon · Super Greens','Optional · up to 1 labelled scoop in water')+shake('shake','3 PM')+row(0,'3 PM · Creatine','5 g once daily, including rest days · with the shake or water')+shake('night','9:30 PM')+'<details><summary>Optional supplements</summary><p>Log only what you took. Verify labels and medication interactions with your pharmacist. Greens do not replace vegetables. Review multivitamin overlap and beta-carotene if you smoke before combining. Check with a clinician before creatine if you have kidney concerns.</p>'+row(2,'Multivitamin','No daily reminder · review first')+'</details></section>'
}
function safetyCard(){
 return '<details><summary>Readiness & recovery</summary><p>Use an easy warm-up and try a light practice set on unfamiliar equipment. Keep 2–3 reps in reserve after the gradual return. Rest longer if you need to. Stop for pain, dizziness or unusual fatigue. Never chase sweat.</p><p>Get persistent morning fatigue and upper-back pain assessed. Avoid heat if sweating is unusually low in heat or strenuous exercise until medically evaluated.</p><p>For conditioning, use a pace that allows conversation. Recovery days are optional. If soreness interferes with work, rest and repeat the previous level. Skip missed sessions instead of doubling up.</p></details>'
}
function formatPlan(){
 return Array.from({length:182},(_,i)=>{const k=plus(D.start,i),d=D.days[k];return d?.rest?'rest':sessions[d?.type||schedule(i).type]?'strength':i%7===sundayOffset()?'rest':'optional'})
}

let dictation=null
function cancelMic(){
 const current=dictation
 dictation=null
 if(current){clearTimeout(current.timeout);try{current.rec.abort()}catch{}}
}
function toggleMic(){
 const field=$('#askText'),button=$('#tjMic'),hint=$('#micHint')
 if(!field||waiting)return
 if(dictation){
  button.disabled=true
  hint.textContent='Finishing…'
  const current=dictation
  current.timeout=setTimeout(()=>{current.finish();try{current.rec.abort()}catch{}},3000)
  try{current.rec.stop()}catch{current.finish()}
  return
 }
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
 const fallback='Tap the microphone on your iPhone keyboard to dictate here.'
 if(!Recognition){hint.textContent=fallback;field.focus();return}
 let rec
 try{rec=new Recognition()}catch{hint.textContent=fallback;field.focus();return}
 const prefix=field.value.trimEnd()
 if(prefix.length>=1199){hint.textContent='Make room in your message first.';return}
 const current={rec}
 dictation=current
 const sends=document.querySelectorAll('.ask .grid button')
 function finish(message){
  if(dictation!==current)return
  clearTimeout(current.timeout)
  dictation=null
  field.readOnly=false
  button.disabled=false
  button.setAttribute('aria-pressed','false')
  button.setAttribute('aria-label','Dictate message')
  sends.forEach(b=>b.disabled=false)
  hint.textContent=message||(field.value.trimEnd()===prefix?'No speech detected. Try again or use keyboard dictation.':'Check your words, then choose how to send.')
 }
 current.finish=finish
 field.blur()
 field.readOnly=true
 sends.forEach(b=>b.disabled=true)
 button.setAttribute('aria-pressed','true')
 button.setAttribute('aria-label','Stop dictation')
 hint.textContent='Starting microphone…'
 rec.lang='en-CA'
 rec.continuous=false
 rec.interimResults=true
 rec.onstart=()=>{if(dictation===current)hint.textContent='Listening… Tap the square to stop.'}
 rec.onresult=e=>{
  if(dictation!==current)return
  const text=Array.from(e.results,x=>x[0].transcript.trim()).join(' ').trim()
  field.value=[prefix,text].filter(Boolean).join(' ').slice(0,1200)
  field.scrollTop=field.scrollHeight
 }
 rec.onend=()=>finish()
 rec.onerror=e=>finish((e.error==='not-allowed'?'Microphone or speech access denied. ':e.error==='no-speech'?'No speech detected. ':'Speech recognition unavailable. ')+fallback)
 try{rec.start()}catch{finish(fallback);field.focus()}
}
window.addEventListener('pagehide',()=>{if(dictation){const {rec,finish}=dictation;finish();try{rec.abort()}catch{}}})
