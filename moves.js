// Name, target, equipment, setup, cue, replacement, movement
const lifts=[
['Easy walk','Cardio','Treadmill','Start on level ground at a comfortable pace.','Keep a pace where you can talk. Slow to a stop.',1,'walk'],
['Easy cycling','Cardio','Stationary bike','Adjust seat so your knee stays slightly bent at the bottom.','Pedal smoothly at light resistance. Keep hips steady.',0,'bike'],
['Chair squat','Quads · Glutes','Stable bench','Stand just in front of the seat with feet comfortably apart.','Sit back to touch the seat, then stand. Keep knees tracking over toes.',3,'squat'],
['Goblet squat','Quads · Glutes','One dumbbell','Hold the weight close to your chest, feet shoulder width.','Bend knees and hips together. Stay within a comfortable depth and stand tall.',2,'goblet'],
['Chest press','Chest · Triceps · Shoulders','Seated press machine','Set handles at mid-chest. Feet flat, back on pad.','Press forward, then return slowly. Keep wrists straight and shoulders relaxed.',5,'press'],
['Wall push-up','Chest · Triceps · Shoulders','Wall','Place palms at chest height, slightly wider than shoulders. Step back.','Keep your body straight. Bend elbows to approach wall, then push away.',4,'wall'],
['Seated row','Back · Biceps · Grip','Cable row','Sit tall facing the cable. Start with arms extended.','Pull toward lower ribs with elbows close. Return slowly without rocking.',7,'row'],
['Band row','Back · Biceps · Grip','Anchored band','Use a secure chest-height anchor. Stand tall with slight tension.','Draw elbows back, pause and reach forward without shrugging.',6,'band'],
['Dumbbell curl','Biceps · Grip','Pair of dumbbells','Stand tall with palms forward and elbows by your sides.','Curl toward shoulders. Lower slowly without swinging.',9,'curl'],
['Hammer curl','Biceps · Grip','Pair of dumbbells','Stand tall with palms facing each other.','Keep thumbs up, elbows close. Lift then lower under control.',8,'hammer'],
['Calf raise','Calves','Stable support','Stand tall holding a stable support.','Rise onto the balls of both feet, pause and lower without bouncing.',11,'calf'],
['Seated calf raise','Calves','Bench','Sit with feet flat and knees over ankles.','Keep toes down as you lift both heels and slowly return.',10,'seatedcalf'],
['Glute bridge','Glutes · Hamstrings','Mat','Lie on your back, knees bent, feet hip width.','Push through feet. Lift hips in line with knees and shoulders without arching.',13,'bridge'],
['Heel-dig bridge','Glutes · Hamstrings','Mat','Lie on your back, knees bent. Put heels slightly farther out.','Press heels into the floor and raise hips slowly. Keep ribs down.',12,'heel'],
['Lat pulldown','Back · Biceps · Grip','Pulldown machine','Secure thighs under pad. Grip just outside shoulder width.','Draw elbows down toward ribs. Bring bar toward upper chest, never behind neck.',6,'lat'],
['Lateral raise','Shoulders','Light dumbbells','Stand with arms slightly forward and elbows soft.','Raise out to shoulder height or lower. Return slowly without shrugging.',16,'raise'],
['Scaption','Shoulders','Light dumbbells','Start with thumbs up, arms angled slightly forward.','Lift in a shallow V to a comfortable height. Keep neck relaxed.',15,'raise'],
['Triceps pushdown','Triceps','High cable with rope','Face the pulley with elbows tucked. Start with elbows bent.','Straighten arms downward, then return slowly. Keep upper arms still.',5,'push'],
['Standing knee march','Core · Hips','Stable support','Stand upright near a support. Brace gently.','Alternate knee lifts with a pause. Keep hips level and avoid leaning.',19,'march'],
['Seated march','Core · Hips','Bench','Sit tall at the centre of a stable seat.','Lift one knee at a time, maintaining a steady torso.',18,'sitmarch'],
['Seated leg curl','Hamstrings','Leg curl machine','Align knees with pivot and set roller behind lower calves.','Curl heels below seat and control the return. Keep hips down.',13,'legcurl'],
['Side leg lift','Hips · Glutes','Stable support','Stand tall with one hand on a fixed support.','Raise one straight leg a little sideways. Keep toes ahead. Repeat both sides.',18,'side']
]
let pose=0,slow=false,paused=false,frame
function draw(id,t){
const m=lifts[id][6],u=(1-Math.cos(t))/2,v=Math.sin(t),front=['lat','raise','side'].includes(m),sit=['press','row','lat','sitmarch','legcurl','seatedcalf','bike'].includes(m)
let s='',ink='#dce4de',lime='#d0fc55',metal='#80908a'
function line(a,b,w=5,c=ink){s+='<path d="M'+a+' L'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
function dot(a,r,c=ink){s+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+r+'" fill="'+c+'"/>'}
let hip=[135,sit?151:115],neck=[135,sit?80:48],foot=[135,210],knee=[135,163],el=[136,90],hand=[137,127]
line([20,216],[300,216],2,'#55615e')
if(sit||m==='squat'){line([97,161],[m==='squat'?123:165,161],9,metal);line([110,161],[110,212],7,metal)}
if(sit){knee=[184,151];foot=[184,210];el=[134,119];hand=[137,155]}
if(['squat','goblet'].includes(m)){hip=[135-29*u,115+36*u];neck=[135-4*u,48+39*u];knee=[135+21*u,163-5*u];el=[neck[0]+22,neck[1]+36];hand=m==='goblet'?[neck[0]+18,neck[1]+7]:[neck[0]+60,neck[1]+26]}
if(m==='wall'){neck=[172+26*u,56+9*u];hip=[156+15*u,120+4*u];knee=[145+8*u,165];hand=[240,73];el=[207-8*u,83+20*u];line([245,21],[245,212],6,metal)}
if(m==='press'){line([121,65],[121,150],8,metal);el=[120+52*u,116-29*u];hand=[157+53*u,94-7*u]}
if(m==='row'||m==='band'){let y=neck[1];el=[172-51*u,y+11+28*u];hand=[210-51*u,y+16+17*u];line(hand,[280,y+20],3,metal);line([280,36],[280,211],7,metal)}
if(['curl','hammer','push'].includes(m)){let a=(m==='push'?1-u:u)*(m==='push'?1.72:2.55);hand=[136+39*Math.sin(a),90+39*Math.cos(a)];if(m==='push')line(hand,[209,6],2,metal)}
if(m.includes('calf')){foot=[135+(sit?49:0),210-13*u];knee[1]-=13*u;if(!sit)for(let p of [hip,neck,el,hand])p[1]-=13*u}
if(m==='bridge'||m==='heel'){neck=[78,201];hip=[152-9*u,201-35*u];knee=[190,142];foot=[m==='heel'?240:215,210];el=[110,207];hand=[145,208]}
if(m==='legcurl'){foot=[184+59*Math.cos(1.65*u),151+59*Math.sin(1.65*u)];line([184,151],foot,10,metal);dot(foot,10,metal)}
if(m==='bike'){neck=[153,87];el=[192,106];hand=[217,93];line(hand,[194,209],6,metal);dot([186,181],29,metal)}
const shift=(p,x,y=0)=>[p[0]+x,p[1]+y]
for(let side of [-1,1]){
let f=foot,k=knee,e=el,h=hand,b=hip,n=neck,c=side<0&&!front?'#81948a':ink
if(front){n=shift(neck,side*18);b=shift(hip,side*9);k=shift(knee,side*16);f=shift(foot,side*22);if(m==='lat'){k=[135+side*30,159];f=[135+side*35,210];e=[135+side*(35+19*Math.sin(u*3.14)),50+54*u];h=[135+side*48,15+67*u];line([87,h[1]],[183,h[1]],5,metal);line([135,h[1]],[135,0],2,metal)}else{let a=m==='side'?.3:.15+1.39*u;e=shift(n,side*37*Math.sin(a),37*Math.cos(a));h=shift(e,side*36*Math.sin(a+.12),36*Math.cos(a+.12));if(m==='side'&&side===1){k=shift(k,24*u,-4*u);f=shift(f,48*u,-16*u)}}}
if(m==='walk'){k=shift(k,side*v*18,-Math.max(0,side*Math.cos(t))*10);f=shift(f,side*v*35,-Math.max(0,side*Math.cos(t))*18);e=shift(e,-side*v*15);h=shift(h,-side*v*31+10,-12)}
if(m.includes('march')){let a=Math.max(0,side*v);k=shift(k,sit?0:42*a,sit?-16*a:-45*a);f=shift(f,sit?0:42*a,sit?-16*a:-45*a)}
if(m==='bike'){f=[186+side*23*v,181+side*23*Math.cos(t)];k=[186+side*v*10,135+side*20*Math.cos(t)]}
line(b,k,14,c);line(k,f,11,c);line(f,shift(f,front?side*13:15,m.includes('calf')?13*u:0),8,lime)
if(side===-1){line(hip,neck,front?35:22,lime);dot(shift(neck,m.includes('bridge')||m==='heel'?-20:1,m.includes('bridge')||m==='heel'?0:-21),13)}
line(n,e,11,c);line(e,h,9,c);dot(e,4,lime);dot(h,['curl','hammer','raise','goblet'].includes(m)?10:5,lime)
}
return s}
function animate(id){cancelAnimationFrame(frame);pose=0;paused=slow=false;let last=performance.now();function step(now){let svg=document.querySelector('.demo');if(!svg)return;if(!paused)pose+=(now-last)/(slow?950:470);last=now;svg.innerHTML=draw(id,pose);frame=requestAnimationFrame(step)}frame=requestAnimationFrame(step)}
