const VENUES=[['C','ภาคกลาง · นนทบุรี','14–15 พ.ย. 2569'],['S','ภาคใต้ · สุราษฎร์ธานี','21–22 พ.ย. 2569'],['E','ภาคตะวันออก · ชลบุรี','28–29 พ.ย. 2569'],['N','ภาคเหนือ · แพร่','19–20 ธ.ค. 2569'],['NE','ภาคตะวันออกเฉียงเหนือ · ร้อยเอ็ด','26–27 ธ.ค. 2569']];
const TABS=[['overview','ภาพรวมสนาม','หัวหน้ากรรมการ'],['devices','ห้องควบคุม','หัวหน้างาน'],['onair','ห้องส่ง','ออกอากาศ'],['checkin','เช็กอิน & ตรวจหุ่น','จุดลงทะเบียน'],['judge','กรรมการให้คะแนน','ประจำสนาม'],['board','กระดานผล','ทุกคน'],['live','สด','ดูแข่งสด'],['team','หน้าทีม','ครู · นักเรียน'],['field','สนาม','ภาพสนาม'],['screen','จอใหญ่','จอในงาน'],['mc','เรียกคิว','พิธีกร'],['admin','ตั้งค่า','แอดมิน']];
// Scoring and the inspection list follow the rule PDFs linked from the registration site; nothing here is our own rule. A mission with "needs" only counts once the missions
// it names are complete ('all' = every mission without "needs"). Retries cost no points; they only break ties.
// "closes": once this mission is scored the listed ones can no longer go up (KidsBiT: yellow is the last box collected).
// "ends": scoring this mission ends the match, so the clock stops (KidsBiT: yellow back at START).
// "ref" and "rules" name the clause each thing comes from; the settings tab shows them so anyone can check against the PDF.
const DEFAULT_COMPS={
  kb:{name:'PT KidsBiT ภารกิจส่งด่วน',tag:'PT KidsBiT',timeLimit:180,rules:{time:'ข้อ 1'},checks:['ใช้หุ่นยนต์ตามรูปแบบในเอกสารกติกา'],missions:[{id:'w',label:'Box ขาว',short:'ขาว',pts:10,max:4,ref:'ข้อ 2'},{id:'k',label:'Box ดำ',short:'ดำ',pts:10,max:4,ref:'ข้อ 2'},{id:'y',label:'Box เหลือง',short:'เหลือง',pts:10,max:1,ref:'ข้อ 2',closes:['w','k'],closeRef:'ข้อ 3'},{id:'yb',label:'Box เหลืองกลับถึง START',short:'เหลือง → START',pts:10,max:1,needs:['y'],ref:'ข้อ 2',ends:true,endRef:'ข้อ 9'}]},
  rs:{name:'หุ่นยนต์กู้ภัยระดับกลาง',tag:'Rescue Robot',timeLimit:180,setup:60,rules:{time:'กติกาการแข่งขัน ข้อ 15',setup:'เวลาที่ต้องใช้ ข้อ 2',stop:'กติกาการแข่งขัน ข้อ 8',best:'กติกาการแข่งขัน ข้อ 16',tie:'กติกาการแข่งขัน ข้อ 16–17',checks:'กฎข้อบังคับหุ่นยนต์ ข้อ 1–6',order:'รูปแบบการแข่งขัน'},checks:['ขนาดเมื่อขยายเต็มที่ไม่เกิน 200 × 200 มม.','ทำงานอัตโนมัติ ไม่มีรีโมทหรือช่องสัญญาณสื่อสาร','ใช้แผงวงจรควบคุมเพียง 1 แผง','แรงดันไฟไม่เกิน 12 V (ชาร์จเต็มไม่เกิน 13.5 V) หรือถ่าน AA ไม่เกิน 8 ก้อน','วัสดุขึ้นรูปมี 2 ด้านไม่เกิน 50 มม.'],missions:[{id:'cp',label:'ผ่านจุด CheckPoint',short:'CheckPoint',unit:'จุด',pts:15,max:2,ref:'ข้อ 15.1'},{id:'drop',label:'ปล่อยถุงยังชีพถูกจุด',short:'ถุงยังชีพ',unit:'จุด',pts:15,max:4,ref:'ข้อ 15.2'},{id:'fin',label:'กลับมาหยุดที่ FINISH',short:'FINISH',unit:'ครั้ง',pts:10,max:1,needs:'all',ref:'ข้อ 15.3'}]},
  dl:{name:'หุ่นยนต์ดิลิฟเวอร์ลี่',tag:'Delivery Robot',timeLimit:180,setup:60,rules:{time:'กติกาการแข่งขัน ข้อ 9',setup:'เวลาที่ต้องใช้ ข้อ 2',stop:'กติกาการแข่งขัน ข้อ 6',best:'กติกาการแข่งขัน ข้อ 10',tie:'กติกาการแข่งขัน ข้อ 10–11',checks:'กฎข้อบังคับหุ่นยนต์ ข้อ 1–6',order:'รูปแบบการแข่งขัน'},checks:['ขนาดไม่เกิน 250 × 250 มม.','ทำงานอัตโนมัติ ไม่มีรีโมทหรือช่องสัญญาณสื่อสาร','ใช้แผงวงจรควบคุมเพียง 1 แผง','แรงดันไฟไม่เกิน 12 V (ชาร์จเต็มไม่เกิน 13.5 V) หรือถ่าน AA ไม่เกิน 8 ก้อน','วัสดุขึ้นรูปมี 2 ด้านไม่เกิน 50 มม.'],missions:[{id:'place',label:'วางวัตถุถูกสี ตั้งตรง',short:'วางถูกสี',unit:'จุด',pts:15,max:6,ref:'ข้อ 9'},{id:'fin',label:'กลับมาหยุดที่ START',short:'START',unit:'ครั้ง',pts:10,max:1,needs:'all',ref:'ข้อ 9'}]},
  dl2:{name:'หุ่นยนต์ดิลิฟเวอร์ลี่',tag:'Delivery Robot',timeLimit:180,setup:60,rules:{time:'กติกาการแข่งขัน ข้อ 12',setup:'เวลาที่ต้องใช้ ข้อ 2',stop:'กติกาการแข่งขัน ข้อ 10',best:'กติกาการแข่งขัน ข้อ 13',tie:'กติกาการแข่งขัน ข้อ 13–14',checks:'กฎข้อบังคับหุ่นยนต์ ข้อ 1–6',order:'รูปแบบการแข่งขัน'},checks:['ขนาดไม่เกิน 250 × 250 มม.','ทำงานอัตโนมัติ ไม่มีรีโมทหรือช่องสัญญาณสื่อสาร','ใช้แผงวงจรควบคุมเพียง 1 แผง','แรงดันไฟไม่เกิน 12 V (ชาร์จเต็มไม่เกิน 13.5 V) หรือถ่าน AA ไม่เกิน 8 ก้อน','วัสดุขึ้นรูปมี 2 ด้านไม่เกิน 50 มม.'],missions:[{id:'cp',label:'ผ่านจุด CheckPoint',short:'CheckPoint',unit:'จุด',pts:10,max:2,ref:'ข้อ 12.1'},{id:'place',label:'วางวัตถุถูกสี ตั้งตรง',short:'วางถูกสี',unit:'จุด',pts:10,max:6,ref:'ข้อ 12.2'},{id:'fin',label:'กลับมาหยุดที่ FINISH',short:'FINISH',unit:'ครั้ง',pts:20,max:1,needs:'all',ref:'ข้อ 12.3'}]}
};
const DEFAULT_CLASSES=[{id:'kb-p',comp:'kb',level:'ประถม',field:'A'},{id:'kb-s',comp:'kb',level:'มัธยม',field:'B'},{id:'rs-p',comp:'rs',level:'ประถม',field:'C'},{id:'rs-s',comp:'rs',level:'มัธยม',field:'D'},{id:'dl-p',comp:'dl',level:'ประถม',field:'E'},{id:'dl-m',comp:'dl2',level:'ม.ต้น',field:'F'},{id:'dl-h',comp:'dl2',level:'ม.ปลาย',field:'G'}];
const NAMES=['Falcon','Nova','Titan','Spark','Orbit','Pixel','Volt','Comet','Atlas','Echo','Bolt','Zenith','Rocket','Gear','Byte','Quantum','Vector','Nimbus','Turbo','Matrix','Blaze','Photon','Circuit','Kite','Delta','Raptor','Lynx','Helix','Cobalt','Aero','Sonic','Ion','Radar','Prism','Nexus','Flux','Apex','Storm','Jet','Onyx','Polar','Ranger'];
const SCHOOLS=['โรงเรียนอรุณวิทยา','โรงเรียนดาวเหนือพิทยาคม','โรงเรียนศรีนครศึกษา','โรงเรียนบ้านคลองใหม่','โรงเรียนวังทองวิทยา','โรงเรียนสายรุ้งศึกษา','โรงเรียนชัยพฤกษ์วิทยา','โรงเรียนปทุมทองวิทยา','โรงเรียนเกษมพัฒนา','โรงเรียนราชพฤกษ์วิทยา','โรงเรียนน้ำใสพิทยา','โรงเรียนทุ่งทองศึกษา'];

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const nowHM=()=>{const d=new Date();return hm(d.getHours()*60+d.getMinutes())};
// 00:00.00 = minutes : seconds . hundredths, cut (not rounded) so the clock never shows a time that has not happened yet
const fmtMs=ms=>{const cs=Math.max(0,Math.floor(ms/10)),p=n=>String(n).padStart(2,'0');return p(Math.floor(cs/6000))+':'+p(Math.floor(cs%6000/100))+'.'+p(cs%100)};

let S;
function seed(){
  const r=rng(2026);
  const comps=JSON.parse(JSON.stringify(DEFAULT_COMPS)),classes=JSON.parse(JSON.stringify(DEFAULT_CLASSES));
  const teams=[],runs=[],order={};let n=0,minute=7*60+40,ts=0;
  const mk=(t,round,comp)=>{const items={};comp.missions.forEach(m=>items[m.id]=Math.min(m.max,Math.floor(r()*(m.max+1.6))));tidy(comp,items);
    return{id:(++ts,t.id+'_'+round),team:t.id,round,items,pen:r()<.3?1:0,ms:Math.round((55+r()*(comp.timeLimit-60))*1000),at:hm(9*60+ts*2),ts,edits:0}};
  classes.forEach((c,ci)=>{order[c.id]=[];
    for(let i=0;i<6;i++){n++;const id='C'+String(n).padStart(3,'0');
      const t={id,name:'ทีม '+NAMES[n-1],school:SCHOOLS[(n*5)%SCHOOLS.length],cls:c.id,checkin:null,inspect:null};
      if(i<5){t.checkin=hm(minute+=1);t.inspect={result:'pass',at:hm(minute+4),by:'จุดตรวจ 1'}}
      if(c.id==='rs-s'&&i===4)t.inspect={result:'fail',at:hm(minute+4),by:'จุดตรวจ 2',note:'ความสูงเกินกำหนด 2 ซม.'};
      if(c.id==='dl-h'&&i===3)t.inspect=null;
      teams.push(t);order[c.id].push(id);
      const done=c.id==='dl-p'?5:(ci%2?3:2);
      if(t.inspect?.result==='pass'&&i<done)runs.push(mk(t,1,comps[c.comp]));
    }});
  teams.filter(t=>t.cls==='dl-p').slice(0,2).forEach(t=>runs.push(mk(t,2,comps.dl)));
  return{venue:'NE',rounds:2,pin:'1234',staffPin:'2026',comps,classes,teams,runs,order,timers:{},live:{},clips:{},drive:{url:'',key:''},ts,
    ui:{view:'overview',field:'A',boardCls:'kb-p',teamQuery:'C004',ckFilter:'all',ckQuery:'',openInspect:null,form:null,pinFor:null,screenIdx:0,adminMsg:'',resetAsk:false}};
}
S=seed();
// With firebase-config.js present the data comes from Firestore (sync.js); without it, from this browser only.
const CLOUD=!!window.PT_FIREBASE;let READY=!CLOUD,CLOUD_STAFF=false;
if(CLOUD){S.teams=[];S.runs=[];S.classes.forEach(c=>S.order[c.id]=[])}
function cloudReady(){READY=true;render();camKeyLook()}
if(CLOUD)setTimeout(()=>{if(!READY)$('#view').innerHTML='<div class="panel"><h2>โหลดข้อมูลไม่ได้</h2><ol style="margin:0;padding-left:20px"><li>เช็กว่าต่อเน็ตอยู่</li><li>รีเฟรชหน้านี้</li></ol></div>'},12000);

/* ---------- storage: shared data lives in this browser for now (ui state stays per tab) ---------- */
const KEY='ptarena:v1';
// comps (the scoring) is deliberately not saved: it always comes from the code, so it cannot drift from the rules
const DATA_KEYS=['venue','rounds','pin','staffPin','live','clips','drive','classes','teams','runs','order','timers','ts'];
// saved classes only decide which field each class plays on; everything else about a class comes from the code
const withFields=saved=>DEFAULT_CLASSES.map(c=>({...c,field:((saved||[]).find(x=>x.id===c.id)||c).field}));
let lastSaved='';
function save(){if(CLOUD){window.PT_BACKEND?.push();return}const d={};DATA_KEYS.forEach(k=>d[k]=S[k]);const j=JSON.stringify(d);if(j===lastSaved)return;lastSaved=j;try{localStorage.setItem(KEY,j)}catch(e){}}
function load(j){try{const d=JSON.parse(j);if(!d||!Array.isArray(d.teams)||!Array.isArray(d.runs))return false;DATA_KEYS.forEach(k=>{if(k in d)S[k]=d[k]});S.classes=withFields(S.classes);lastSaved=j;return true}catch(e){return false}}
if(!CLOUD)try{load(localStorage.getItem(KEY))}catch(e){}
window.addEventListener('storage',e=>{if(!CLOUD&&e.key===KEY&&e.newValue&&load(e.newValue))remoteChanged()});
// Data changed on another tab or device: drop ui state that points at things now gone, redraw unless someone is mid-entry.
function remoteChanged(){
  const ui=S.ui,f=ui.form;
  if(f&&(!team(f.teamId)||(f.editRunId&&!S.runs.some(x=>x.id===f.editRunId))))ui.form=null;
  if(ui.openInspect&&!team(ui.openInspect))ui.openInspect=null;
  if(ui.pinFor&&!S.runs.some(x=>x.id===ui.pinFor))ui.pinFor=null;
  const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');
  if(!ui.openInspect&&!ui.pinFor&&!typing)render();
}

const cls=id=>S.classes.find(c=>c.id===id);
const team=id=>S.teams.find(t=>t.id===id);
const compOf=clsId=>S.comps[cls(clsId).comp];
const clsName=(c,short)=>{const cp=S.comps[c.comp];return(short?cp.tag:cp.name)+' · '+c.level};
const clsOfField=f=>S.classes.find(c=>c.field===f);
const fieldsSorted=()=>[...S.classes].sort((a,b)=>a.field.localeCompare(b.field));
function needIds(c,m){return m.needs==='all'?c.missions.filter(x=>!x.needs).map(x=>x.id):m.needs||[]}
function needsMet(c,items,m){return needIds(c,m).every(id=>{const x=c.missions.find(y=>y.id===id);return x&&(items[id]||0)>=x.max})}
function tidy(c,items){c.missions.forEach(m=>{if(!needsMet(c,items,m))items[m.id]=0})}
const closedBy=(c,items,m)=>c.missions.find(x=>x.closes&&x.closes.includes(m.id)&&(items[x.id]||0)>0);
const needText=(c,m)=>m.needs==='all'?'ภารกิจอื่น':needIds(c,m).map(id=>c.missions.find(x=>x.id===id)?.label).join(', ');
function score(run){const t=team(run.team);if(!t)return 0;const c=compOf(t.cls);let s=0;c.missions.forEach(m=>s+=Math.min(run.items[m.id]||0,m.max)*m.pts);return s}
const runOf=(tid,r)=>S.runs.find(x=>x.team===tid&&x.round===r);
function best(tid){const rs=S.runs.filter(r=>r.team===tid);if(!rs.length)return null;return rs.map(r=>({run:r,score:score(r)})).sort((a,b)=>b.score-a.score||a.run.ms-b.run.ms||a.run.pen-b.run.pen)[0]}
function standings(clsId){
  const rows=S.teams.filter(t=>t.cls===clsId).map(t=>({t,b:best(t.id)}));
  rows.sort((a,b)=>{if(!a.b&&!b.b)return 0;if(!a.b)return 1;if(!b.b)return -1;return b.b.score-a.b.score||a.b.run.ms-b.b.run.ms||a.b.run.pen-b.b.run.pen});
  rows.forEach((r,i)=>r.rank=r.b?i+1:null);return rows;
}
const eligible=clsId=>(S.order[clsId]||[]).map(team).filter(t=>t&&t.inspect?.result==='pass');
function curRound(clsId){const el=eligible(clsId);if(!el.length)return null;for(let r=1;r<=S.rounds;r++)if(el.some(t=>!runOf(t.id,r)))return r;return null}
function queue(clsId){const r=curRound(clsId);if(!r)return[];return eligible(clsId).filter(t=>!runOf(t.id,r))}

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2400)}

/* ---------- roles: the link decides what a device sees (#staff, #judge, #judge-A, #timer-A, #cam-A, #screen, #mc, none = viewers;
   #cam-ROAM, #cam-ROAM2 .. #cam-ROAM4 and #rx-ROAM: the walking cameras for the stream, up to four phones, and OBS) ---------- */
const ROAM='ROAM',ROAMS=[ROAM,'ROAM2','ROAM3','ROAM4'],ROAMCTL='ROAMCTL',isRoam=l=>ROAMS.includes(l),roamNo=l=>ROAMS.indexOf(l)+1;
// LED: what OBS shows, sent straight to the laptop that drives the hall's LED wall (#cam-LED sends, #rx-LED shows; live.html opens them)
const LED='LED';
// #cam-T1 .. #cam-T5: one phone per field, sent by the live computer to that field's own YouTube live (tools/helper-rs field_live)
const FIELDCAMS=['T1','T2','T3','T4','T5'],isFieldCam=l=>FIELDCAMS.includes(l);
const ROLE_TABS={rx:['rx'],view:['team','board','field','live'],judge:['judge','board'],timer:['timer'],cam:['cam'],screen:['screen'],mc:['mc','board'],staff:['onair']};
const STAFF_KEY='ptarena:staffcode',MYTEAM_KEY='ptarena:myteam',FIELD_KEY='ptarena:field';
const rememberField=()=>{if(ROLE==='judge')try{localStorage.setItem(FIELD_KEY,S.ui.field)}catch(e){}};
let ROLE='view',LOCK=null;
// #cam-T1-<24 letters>: a field camera link that carries its own key, so the phone needs no staff code. The key only opens
// that field's camera channel. CAMKEYOK: null = not checked yet, false = the database does not know this link (then the code is asked)
let CAMKEY='',CAMKEYOK=null;
const openCh=(ch,key)=>'open_'+ch+'_'+key,camKeyed=()=>ROLE==='cam'&&!!CAMKEY&&CAMKEYOK!==false,camCh=()=>camKeyed()?openCh(LOCK,CAMKEY):LOCK;
function readHash(){
  const raw=decodeURIComponent(location.hash.slice(1)).trim(),ck=/^(cam-T\d)-([a-z0-9]{24})$/i.exec(raw),h=ck?ck[1]:raw,key=ck?ck[2].toLowerCase():'',m=/^(judge|timer|cam|rx)-(.+)$/i.exec(h);
  if(m){ROLE=m[1].toLowerCase();LOCK=m[2].toUpperCase()}else{LOCK=null;ROLE=h==='staff'||h==='screen'||h==='mc'||h==='judge'?h:'view'}
  // the match day itself runs on RoboArena now; this site is only the broadcast desk and its walking camera, so every
  // other link lands on the staff code and then the desk
  if(LOCK==='ROAM1')LOCK=ROAM;
  if(key!==CAMKEY){CAMKEY=key;CAMKEYOK=null}
  if(!((ROLE==='cam'&&(isRoam(LOCK)||isFieldCam(LOCK)||LOCK===LED))||(ROLE==='rx'&&(LOCK===ROAM||LOCK===LED)))){ROLE='staff';LOCK=null}
  // #judge without a field: the judge picks the field on the page, and this phone remembers it
  if(ROLE==='judge'&&!LOCK){try{S.ui.field=localStorage.getItem(FIELD_KEY)||S.ui.field}catch(e){}}
  if(ROLE!=='staff'){let q='';try{q=localStorage.getItem(MYTEAM_KEY)||''}catch(e){}S.ui.teamQuery=q}
}
const staffOk=()=>{if(CLOUD)return CLOUD_STAFF;try{return localStorage.getItem(STAFF_KEY)===S.staffPin}catch(e){return false}};
const keepStaff=()=>{if(CLOUD)return;try{localStorage.setItem(STAFF_KEY,S.staffPin)}catch(e){}};
// the sample-data mode (?local) holds nothing real, so it asks for no code
const needGate=()=>CLOUD&&(ROLE==='judge'||ROLE==='timer'||ROLE==='cam'||ROLE==='rx'||ROLE==='staff')&&!camKeyed()&&!staffOk();
const rememberTeam=q=>{if(ROLE!=='staff')try{localStorage.setItem(MYTEAM_KEY,q)}catch(e){}};
// slash = hidden, open eye = shown
const eyeIcon=shown=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>${shown?'':'<path d="M4 4l16 16"/>'}</svg>`;
function vGate(){return`<div class="panel" style="max-width:420px;margin:0 auto;width:100%"><h2>สำหรับเจ้าหน้าที่</h2>${CAMKEYOK===false?'<p class="small muted">ลิงก์กล้องนี้ใช้ไม่ได้ ขอลิงก์ใหม่จากห้องส่ง หรือใส่รหัส</p>':''}
  <div class="row gate"><span class="pw"><input type="password" id="sc" placeholder="รหัสเจ้าหน้าที่" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false"><button class="eye" data-act="eye" aria-label="แสดงรหัส" aria-pressed="false">${eyeIcon(false)}</button></span><button class="btn pri" data-act="gate">เข้า</button></div></div>`}
document.addEventListener('fullscreenchange',()=>{if(S.ui.view==='timer'&&!document.fullscreenElement)render()});
window.addEventListener('hashchange',()=>{readHash();window.PT_BACKEND?.role?.();render();camKeyLook()});

/* ---------- shell ---------- */
const ICO={onair:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 2l4 4 4-4M10 10l5 2.5-5 2.5z"/>',team:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  live:'<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  board:'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/>',
  field:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  judge:'<path d="M9 3h6v4H9zM8 5H5v16h14V5h-3M9 13l2 2 4-4"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  wait:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert:'<path d="M12 3l10 18H2zM12 10v4M12 17.5v.5"/>',
  play:'<path d="M7 4l13 8-13 8z"/>'};
const icon=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]}</svg>`;
function renderShell(){
  const tabs=needGate()?[]:TABS.filter(t=>ROLE_TABS[ROLE].includes(t[0]));
  $('#venue').innerHTML=VENUES.map(v=>`<option value="${v[0]}" ${v[0]===S.venue?'selected':''}>${v[1]} · ${v[2]}</option>`).join('');
  $('#venue').disabled=ROLE!=='staff'||needGate();
  $('#demo').hidden=ROLE!=='staff'||needGate();
  // viewers and judges do not pick the venue: they get its name, and on a phone their few tabs sit at the thumb
  const staff=ROLE==='staff'&&!needGate(),few=tabs.length>1&&tabs.length<=4;
  $('.venue').hidden=!staff;$('#sub').textContent=staff?'ระบบวันแข่ง':VENUES.find(v=>v[0]===S.venue)[1];
  $('.tabs-wrap').classList.toggle('few',few);document.body.classList.toggle('hasnav',few);
  $('.tabs-wrap').hidden=tabs.length<2;
  // a judge scoring on a phone gets the whole screen for the sheet: no header, no tab bar
  document.body.classList.toggle('jfocus',ROLE==='judge'&&!needGate()&&S.ui.view==='judge');
  document.body.classList.toggle('camfocus',ROLE==='cam'&&!needGate());
  document.body.classList.toggle('rxonly',ROLE==='rx'&&!needGate());
  document.body.classList.toggle('rxled',ROLE==='rx'&&LOCK===LED&&!needGate());
  document.body.classList.toggle('crwall',ROLE==='staff'&&!needGate()&&(S.ui.view==='devices'||S.ui.view==='onair'));
  document.body.classList.toggle('oadesk',ROLE==='staff'&&!needGate()&&S.ui.view==='onair');
  $('#tabs').innerHTML=tabs.map(t=>`<button class="tab" role="tab" data-act="tab" data-v="${t[0]}" aria-selected="${S.ui.view===t[0]}">${ICO[t[0]]?icon(t[0]):''}<b>${t[1]}</b><small>${t[2]}</small></button>`).join('');
}
function render(){
  if(!READY){$('#view').innerHTML='<p class="muted">กำลังโหลด…</p>';return}
  if(!ROLE_TABS[ROLE].includes(S.ui.view))S.ui.view=ROLE_TABS[ROLE][0];
  renderShell();
  if(needGate()){$('#view').innerHTML=vGate();return}
  if(LOCK&&!isRoam(LOCK)&&!isFieldCam(LOCK)&&LOCK!==LED&&!clsOfField(LOCK)){$('#view').innerHTML=`<div class="panel"><h2>ไม่พบสนาม ${esc(LOCK)}</h2><p class="muted">ขอลิงก์ใหม่จากแอดมิน</p></div>`;return}
  if(LOCK)S.ui.field=LOCK;
  if(!clsOfField(S.ui.field))S.ui.field=fieldsSorted()[0].field;
  const v=S.ui.view;
  syncRec();
  // the timer picture in full screen must stay where it is: moving it in the page would drop out of full screen,
  // and everything it shows is drawn on it anyway
  if(S.ui.view==='timer'&&CV&&document.fullscreenElement===CV)return;
  // in full screen only the inside is swapped: replacing the element itself would drop out of full screen
  const fs=document.fullscreenElement;
  if(S.ui.view==='screen'&&fs&&fs.id==='stage'){const tmp=document.createElement('div');tmp.innerHTML=vScreen();fs.innerHTML=tmp.querySelector('#stage').innerHTML;clock();return}
  if(v==='live'&&$('#livebody')&&$('#ytbox')?.dataset.k===liveKey()){$('#livebody').innerHTML=liveBody();$('.chbar').innerHTML=chBar();return}
  const map={rx:vRx,overview:vOverview,checkin:vCheckin,judge:vJudge,timer:vTimer,board:vBoard,team:vTeam,field:vField,live:vLive,cam:vCam,devices:vDevices,onair:vOnair,screen:vScreen,mc:vMc,admin:vAdmin};
  const typing=document.activeElement?.id==='tfind';
  $('#view').innerHTML=map[v]();if(typing){const i=$('#tfind');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
  if(ROLE==='view')noteCheck();
  if(v==='checkin')renderCkList();if(v==='judge'){tickSW();sigAfter()}if(v==='timer')timerAfter();if(v==='cam')camAfter();fcVideos();if(v==='screen')clock();}

/* ---------- overview ---------- */
function vOverview(){
  const tot=S.teams.length,ci=S.teams.filter(t=>t.checkin).length,ok=S.teams.filter(t=>t.inspect?.result==='pass').length;
  const expect=S.classes.reduce((a,c)=>a+eligible(c.id).length*S.rounds,0);
  const cards=fieldsSorted().map(c=>{
    const q=queue(c.id),r=curRound(c.id),el=eligible(c.id);
    const done=S.runs.filter(x=>team(x.team)?.cls===c.id).length,need=el.length*S.rounds;
    let chip=q.length?`<span class="pill ok">กำลังแข่ง · รอบ ${r}</span>`:(el.length?`<span class="pill ac">แข่งครบแล้ว</span>`:`<span class="pill warn">ยังไม่มีทีมพร้อม</span>`);
    return`<button class="fcard" data-act="gojudge" data-f="${c.field}">
      <div class="row between"><span class="fletter">สนาม ${c.field}</span>${chip}</div>
      <div class="fclass">${esc(clsName(c))}</div>
      <div class="kv"><span>ในสนาม</span><span>${q[0]?`<span class="tid">${q[0].id}</span> ${esc(q[0].name)}`:'—'}</span><span>ถัดไป</span><span>${q[1]?`<span class="tid">${q[1].id}</span> ${esc(q[1].name)}`:'—'}</span></div>
      <div class="bar"><i style="width:${need?Math.round(done/need*100):0}%"></i></div>
      <div class="small muted">ส่งคะแนนแล้ว <span class="mono">${done}/${need}</span> รอบ</div></button>`}).join('');
  const feed=[...S.runs].sort((a,b)=>b.ts-a.ts).slice(0,7).map(x=>{const t=team(x.team);if(!t)return'';const c=cls(t.cls);
    return`<div><span class="mono">${x.at}</span><span>สนาม ${c.field} · <span class="tid">${t.id}</span> รอบ ${x.round} · <b class="mono">${score(x)}</b> คะแนน${x.edits?' <span class="pill warn">แก้ไขแล้ว</span>':''}</span></div>`}).join('');
  const watch=S.teams.filter(t=>!t.checkin||t.inspect?.result==='fail'||(t.checkin&&!t.inspect)).map(t=>`<div class="qitem"><span class="tid">${t.id}</span><span style="flex:1;min-width:0">${esc(t.name)}<br><small class="muted">${esc(clsName(cls(t.cls),true))}</small></span>${!t.checkin?'<span class="pill warn">ยังไม่เช็กอิน</span>':t.inspect?.result==='fail'?'<span class="pill bad">ตรวจไม่ผ่าน</span>':'<span class="pill">รอตรวจหุ่น</span>'}</div>`).join('');
  return`<div class="grid">
    <div class="stats">
      <div class="stat"><div class="k">ทีมทั้งหมด</div><div class="v">${tot}</div></div>
      <div class="stat"><div class="k">เช็กอินแล้ว</div><div class="v">${ci}<small> / ${tot}</small></div></div>
      <div class="stat"><div class="k">ผ่านตรวจหุ่น</div><div class="v">${ok}<small> / ${tot}</small></div></div>
      <div class="stat"><div class="k">คะแนนที่ส่งแล้ว</div><div class="v">${S.runs.length}<small> / ${expect} รอบ</small></div></div>
    </div>
    <div class="grid g-side">
      <div class="grid" style="align-content:start"><div class="row between"><h2>ทุกสนามในจอเดียว</h2><span class="small muted">แตะการ์ดเพื่อเปิดหน้ากรรมการ</span></div><div class="fields">${cards}</div></div>
      <div class="grid" style="align-content:start">
        <div class="panel"><h3>คะแนนล่าสุด</h3><div class="feed">${feed||'<span class="muted">ยังไม่มีคะแนน</span>'}</div></div>
        <div class="panel"><h3>ทีมที่ต้องติดตาม</h3><div>${watch||'<span class="muted small">ทุกทีมพร้อมแข่ง</span>'}</div></div>
      </div>
    </div></div>`;
}

/* ---------- check-in ---------- */
function vCheckin(){
  const c=k=>S.teams.filter(k).length;
  const F=[['all','ทั้งหมด',c(()=>1)],['notin','ยังไม่เช็กอิน',c(t=>!t.checkin)],['wait','รอตรวจหุ่น',c(t=>t.checkin&&!t.inspect)],['pass','ผ่าน',c(t=>t.inspect?.result==='pass')],['fail','ไม่ผ่าน',c(t=>t.inspect?.result==='fail')]];
  return`<div class="panel">
    <div class="row between"><h2>เช็กอินและตรวจหุ่น</h2><span class="small muted">ของจริงสแกน QR ของ Team ID ได้ หรือพิมพ์ค้นหา</span></div>
    <div class="row"><input type="text" id="ckq" placeholder="ค้นหา Team ID ชื่อทีม หรือโรงเรียน" value="${esc(S.ui.ckQuery)}" style="flex:1 1 240px"></div>
    <div class="chips">${F.map(f=>`<button class="chip" data-act="ckf" data-v="${f[0]}" aria-pressed="${S.ui.ckFilter===f[0]}">${f[1]} <b>${f[2]}</b></button>`).join('')}</div>
    <div class="list" id="cklist"></div></div>`;
}
function renderCkList(){
  const q=S.ui.ckQuery.trim().toLowerCase(),f=S.ui.ckFilter;
  const rows=S.teams.filter(t=>{
    if(f==='notin'&&t.checkin)return false;if(f==='wait'&&!(t.checkin&&!t.inspect))return false;
    if(f==='pass'&&t.inspect?.result!=='pass')return false;if(f==='fail'&&t.inspect?.result!=='fail')return false;
    return!q||(t.id+' '+t.name+' '+t.school).toLowerCase().includes(q)});
  $('#cklist').innerHTML=rows.map(t=>{
    const c=cls(t.cls);
    let st=!t.checkin?'<span class="pill warn">ยังไม่เช็กอิน</span>':`<span class="pill ok">เช็กอิน ${t.checkin}</span>`;
    if(t.inspect)st+=t.inspect.result==='pass'?` <span class="pill ok">ตรวจผ่าน ${t.inspect.at}</span>`:` <span class="pill bad">ไม่ผ่าน: ${esc(t.inspect.note||'')}</span>`;
    else if(t.checkin)st+=' <span class="pill">รอตรวจหุ่น</span>';
    const act=!t.checkin?`<button class="btn pri sm" data-act="checkin" data-id="${t.id}">เช็กอิน</button>`:`<button class="btn sm" data-act="insp" data-id="${t.id}">${t.inspect?'ตรวจซ้ำ':'ตรวจหุ่น'}</button>`;
    const open=S.ui.openInspect===t.id?`<div class="inspect" data-insp="${t.id}">
      <h3>ตรวจหุ่น ${t.id} · ${esc(compOf(t.cls).name)} ${esc(c.level)}</h3>
      ${(compOf(t.cls).checks||[]).map((k,i)=>`<label><input type="checkbox" id="ck-${t.id}-${i}" data-chk> ${k}</label>`).join('')}
      <div class="row"><input type="text" id="n-${t.id}" placeholder="หมายเหตุ (ถ้าไม่ผ่าน ระบุเหตุผล)" style="flex:1 1 220px"></div>
      <div class="row"><button class="btn okb" data-act="ipass" data-id="${t.id}">ผ่าน · ติดสติกเกอร์</button><button class="btn badb" data-act="ifail" data-id="${t.id}">ไม่ผ่าน</button><button class="btn" data-act="iclose">ยกเลิก</button></div></div>`:'';
    return`<div class="li"><span class="tid">${t.id}</span><div class="who"><b>${esc(t.name)}</b><small>${esc(t.school)} · ${esc(clsName(c,true))} · สนาม ${c.field}</small></div><div class="row">${st}</div>${act}${open}</div>`}).join('')||'<p class="muted">ไม่พบทีมที่ตรงกับการค้นหา</p>';
}

/* ---------- judge ---------- */
function newForm(t,round,field){const c=compOf(t.cls);const items={};c.missions.forEach(m=>items[m.id]=0);return{field,teamId:t.id,round,items,pen:0,ms:0,startAt:null,confirm:false,editRunId:null}}
function ensureForm(){
  const c=clsOfField(S.ui.field),q=queue(c.id),f=S.ui.form;
  if(f&&f.editRunId&&f.field===S.ui.field)return f;
  if(!q.length){S.ui.form=null;return null}
  if(!f||f.field!==S.ui.field||f.teamId!==q[0].id)S.ui.form=newForm(q[0],curRound(c.id),S.ui.field);
  return S.ui.form;
}
/* One clock per field, shared by the judge's phone and the timer laptop. Whoever starts it stamps its own clock;
   every device works out how far its own clock is from the server's (OFFSET), so a start time means the same instant
   on the laptop and on the phone, and the phone does not trail behind by the network delay. */
let DEVICE;try{DEVICE=sessionStorage.getItem('ptarena:device')||Math.random().toString(36).slice(2,8);sessionStorage.setItem('ptarena:device',DEVICE)}catch(e){DEVICE=Math.random().toString(36).slice(2,8)}
let OFFSET=0,OFFSET_OK=false;            // server clock minus this device's clock; set by sync.js
const nowS=()=>Date.now()+OFFSET;        // "now" on the shared clock
const MYSTART={};                        // this device's own clock at the moment it started a run: exact, whatever OFFSET does later
const timerOf=field=>S.timers[field]||{state:'idle',ms:0};
const tElapsed=t=>t.state!=='run'?t.ms||0:Math.max(0,t.by===DEVICE&&MYSTART[t.startAt]!=null?Date.now()-MYSTART[t.startAt]:nowS()-t.startAt);
const limitOf=field=>S.comps[clsOfField(field).comp].timeLimit*1000;
function tStart(field){
  const c=clsOfField(field),q=queue(c.id),t=timerOf(field);if(!q.length)return false;
  // a stopped clock stays until the judge submits or resets, so a stray press cannot wipe a result
  if(t.state!=='idle'&&t.team===q[0].id&&t.round===curRound(c.id))return false;
  const same=t.team===q[0].id&&t.round===curRound(c.id);
  const at=nowS();MYSTART[at]=Date.now();
  S.timers[field]={state:'run',team:q[0].id,round:curRound(c.id),startAt:at,sentAt:at,by:DEVICE,ms:0,live:same&&t.live||null,ev:same&&t.ev||null};return true}
function tStop(field,ms){const t=timerOf(field);if(t.state!=='run')return false;
  // kept to the hundredth that is shown, so two times that look equal are equal when ranking
  S.timers[field]={...t,state:'stop',ms:Math.floor(Math.min(ms??tElapsed(t),limitOf(field))/10)*10,sentAt:nowS()};return true}
function tReset(field){S.timers[field]={state:'idle',ms:0}}
// The judge's taps ride on the field clock, so the timer laptop and the big screen show the score as it happens.
// ev is the last tap (what was scored), n makes each one distinct for the on-screen pop.
function liveSync(f,ev){
  if(f.editRunId)return;let t=timerOf(f.field);
  if(t.team&&(t.team!==f.teamId||t.round!==f.round))t={state:'idle',ms:0};
  S.timers[f.field]={...t,team:f.teamId,round:f.round,live:{items:{...f.items},pen:f.pen},ev:ev?{...ev,n:(t.ev?.n||0)+1}:t.ev||null};
}
function liveScore(field){
  const t=timerOf(field),tm=t.live&&team(t.team);if(!tm)return null;
  let s=0;compOf(tm.cls).missions.forEach(m=>s+=Math.min(t.live.items[m.id]||0,m.max)*m.pts);return s}
// the device that started the clock ends the match at the time limit
function autoStop(){
  const field=ROLE==='timer'?LOCK:S.ui.view==='judge'?S.ui.field:null;if(!field||!READY||!clsOfField(field))return;
  const t=timerOf(field);if(t.state==='run'&&t.by===DEVICE&&tElapsed(t)>=limitOf(field)){tStop(field,limitOf(field));save();render()}}
const liveT=f=>{const t=timerOf(f.field);return!f.editRunId&&t.state!=='idle'&&t.team===f.teamId&&t.round===f.round?t:null};
const elapsed=f=>{const t=liveT(f);return t&&t.state==='run'?tElapsed(t):f.ms};
function formTotal(f){const t=team(f.teamId);const c=compOf(t.cls);let s=0;c.missions.forEach(m=>s+=(f.items[m.id]||0)*m.pts);return s}
function vJudge(){
  const c=clsOfField(S.ui.field),f=ensureForm(),cp=S.comps[c.comp],q=queue(c.id);
  const T=f&&liveT(f),running=!!T&&T.state==='run';if(T&&T.state==='stop'&&!f.manual)f.ms=T.ms;
  const fieldChips=fieldsSorted().map(x=>`<button class="chip" data-act="field" data-f="${x.field}" aria-pressed="${x.field===S.ui.field}"><b>${x.field}</b> ${esc(S.comps[x.comp].tag)} ${esc(x.level)}</button>`).join('');
  let form;
  if(!f){form=`<div class="panel"><h2>${eligible(c.id).length?'สนามนี้แข่งครบทุกรอบแล้ว':'ยังไม่มีทีมที่ผ่านการตรวจหุ่น'}</h2><p class="muted">${eligible(c.id).length?'ไปดูอันดับได้ที่แท็บกระดานผล':'ทีมต้องเช็กอินและผ่านการตรวจหุ่นก่อน จึงจะขึ้นคิวในสนามนี้'}</p></div>`}
  else{const t=team(f.teamId),el=elapsed(f),lim=cp.timeLimit;
    // phone first: the clock stays on top and the total with the send button stays at the bottom while the missions scroll
    const row=m=>{const n=f.items[m.id]||0,shut=closedBy(cp,f.items,m),ok=needsMet(cp,f.items,m)&&!shut;
      const ctl=m.max===1
        ?`<button class="jtog ${n?'on':''}" data-act="${n?'dec':'inc'}" data-m="${m.id}" aria-pressed="${!!n}" ${ok||n?'':'disabled'}>${n?'✓ ได้':'ยังไม่ได้'}</button>`
        :`<div class="jstep"><button data-act="dec" data-m="${m.id}" aria-label="ลด" ${n?'':'disabled'}>−</button><span><b>${n}</b>/${m.max}</span><button data-act="inc" data-m="${m.id}" aria-label="เพิ่ม" ${ok&&n<m.max?'':'disabled'}>+</button></div>`;
      return`<div class="jm ${n?'has':''} ${ok?'':'lock'}"><div class="lbl"><b>${esc(m.label)}</b><small>${m.unit||'ชิ้น'}ละ ${m.pts}${m.needs?` · หลัง${esc(needText(cp,m))}ครบ`:''}${shut?` · ปิดแล้ว เพราะเก็บ ${esc(shut.label)} แล้ว`:''}</small></div>${ctl}<div class="sub">${n*m.pts}</div></div>`};
    form=`<div class="panel jsheet">
      ${f.editRunId?`<div class="editbar"><span>กำลังแก้คะแนน · ระบบเก็บประวัติการแก้ไว้</span><button class="btn sm" data-act="canceledit">ยกเลิก</button></div>`:''}
      <div class="jtop"><div class="jwho"><div class="small muted">สนาม ${c.field} · ${esc(S.comps[c.comp].tag)} ${esc(c.level)} · รอบ ${f.round}/${S.rounds}</div><div class="jteam"><span class="tid">${t.id}</span> ${esc(t.name)}</div><div class="small muted">${esc(t.school)}</div></div>
        <div class="jclock"><span class="t mono ${running?'run':''} ${el>lim*1000?'over':''}" id="sw">${fmtMs(el)}</span><div class="small muted">จาก ${Math.floor(lim/60)}:${String(lim%60).padStart(2,'0')}</div></div>
        <details class="jmenu"><summary aria-label="เมนูเพิ่มเติม">⋯</summary><div class="jpop">
          <button class="btn" data-act="swreset">รีเซ็ตรอบนี้</button>
          <label class="jmt"><span>แก้เวลาเอง (วินาที)</span><input type="number" id="mt" inputmode="decimal" step="0.01" min="0" value="${(f.ms/1000).toFixed(2)}"></label>
          ${f.editRunId?'':`<button class="btn" data-act="skip">ทีมไม่มา · ข้ามคิว</button>`}
          ${ROLE==='judge'?`<button class="btn" data-act="tab" data-v="board">ดูกระดานผล</button>`:''}</div></details></div>
      <div class="jtimer">
        ${running?`<button class="btn big jmain stop" data-act="swstop">■ หยุดเวลา</button>`:T||f.editRunId?'':`<button class="btn pri big jmain" data-act="swstart">▶ เริ่มจับเวลา</button>`}
        <button class="btn" data-act="swgiveup">ทีมขอหยุด</button>
        ${cp.setup&&!T&&!f.editRunId?`<button class="btn" data-act="setup"><span id="su">${f.setupEnd?'ตั้งหุ่น …':'ตั้งหุ่น '+Math.floor(cp.setup/60)+':'+String(cp.setup%60).padStart(2,'0')}</span></button>`:''}
      </div>
      <div class="jlist">${cp.missions.map(row).join('')}
        <div class="jm retry"><div class="lbl"><b>Retry</b><small>ไม่หักคะแนน</small></div><div class="jstep"><button data-act="pdec" aria-label="ลด" ${f.pen?'':'disabled'}>−</button><span><b>${f.pen}</b></span><button data-act="pinc" aria-label="เพิ่ม">+</button></div><div class="sub muted small">ครั้ง</div></div></div>
      <div class="jbar"><div class="jsum"><span class="small muted">รวม</span><b class="n">${formTotal(f)}</b></div>
        ${f.confirm?`<button class="jok ${f.nosign?'':'on'}" data-act="signopen">${f.nosign?'ทีมไม่เซ็น':'✓ เซ็นแล้ว'}</button><button class="btn pri big" data-act="submit">${f.editRunId?'บันทึก':'ส่งคะแนน'}</button>`
          :`<button class="btn pri big" data-act="signopen">ยืนยันผล</button>`}</div>
    </div>`}
  const qhtml=q.map((t,i)=>`<div class="qitem ${i===0?'now':''}"><span class="qn">${i+1}</span><span class="tid">${t.id}</span><span style="flex:1;min-width:0">${esc(t.name)}</span>${i===0?'<span class="pill ac">ในสนาม</span>':''}</div>`).join('');
  const done=S.runs.filter(x=>team(x.team)?.cls===c.id).sort((a,b)=>b.ts-a.ts);
  const dhtml=done.map(x=>{const t=team(x.team);return`<div class="qitem" style="flex-wrap:wrap"><span class="tid">${t.id}</span><span style="flex:1;min-width:0">รอบ ${x.round} · <b class="mono">${score(x)}</b> · <span class="mono muted">${fmtMs(x.ms)}</span>${x.edits?` <span class="pill warn">แก้ ${x.edits} ครั้ง</span>`:''}</span>
    ${S.clips?.[x.id]?`<a class="pill ac" href="${clipLink(S.clips[x.id])}" target="_blank" rel="noopener">▶ คลิป</a>`:''}
    ${x.sign==='yes'?`<button class="pill ok" data-act="signview" data-id="${x.id}">ลายเซ็น</button>`:x.sign==='no'?'<span class="pill warn">ทีมไม่เซ็น</span>':''}
    ${S.ui.pinFor===x.id?`<span class="row" style="width:100%"><input type="password" id="pin" inputmode="numeric" placeholder="PIN หัวหน้ากรรมการ" style="width:150px"><button class="btn sm pri" data-act="pinok" data-id="${x.id}">แก้คะแนน</button><button class="btn sm" data-act="pincancel">ยกเลิก</button></span>`:`<button class="btn sm jfix" data-act="editask" data-id="${x.id}">แก้</button>`}</div>`}).join('');
  // the team reads its score and signs with a finger on the judge's phone, as the rules ask ("ลงชื่อรับทราบผล")
  const signer=f&&S.ui.signing?(t=>`<div class="signer"><div><div class="small muted">สนาม ${c.field} · ${esc(cp.tag)} ${esc(c.level)} · รอบ ${f.round}</div><div class="jteam"><span class="tid">${t.id}</span> ${esc(t.name)}</div></div>
    <div class="sgscore"><b class="mono">${formTotal(f)}</b><span>คะแนน</span><span class="mono muted">เวลา ${fmtMs(elapsed(f))} · Retry ${f.pen}</span></div>
    <div class="sgpad"><canvas id="sig"></canvas><span class="sghint">ทีมเซ็นชื่อตรงนี้</span></div>
    <div class="sgrow"><button class="btn" data-act="signclear">ล้าง</button><button class="btn" data-act="signno">ทีมไม่เซ็น</button></div>
    <div class="sgrow"><button class="btn" data-act="signcancel">กลับ</button><button class="btn pri big" id="sgok" data-act="signok" disabled>รับทราบผล</button></div></div>`)(team(f.teamId)):'';
  const sv=S.ui.signView,viewer=sv?`<div class="signer"><div><div class="jteam">ลายเซ็นรับทราบผล · <span class="tid">${esc(sv.id.replace('_',' รอบ '))}</span></div><div class="small muted">${sv.d?`${sv.d.score} คะแนน · ${fmtMs(sv.d.ms)} · เซ็นเวลา ${esc(sv.d.at)}`:'ไม่มีลายเซ็นรอบนี้'}</div></div>
    ${sv.d?.pts?`<div class="sgpad"><canvas id="sigv"></canvas></div>`:''}<div class="sgrow"><button class="btn pri big" data-act="signclose">ปิด</button></div></div>`:'';
  return`<div class="grid">${signer}${viewer}
    ${LOCK?'':`<div class="chips fchips">${fieldChips}</div><select id="fsel" class="fsel" aria-label="เลือกสนาม">${fieldsSorted().map(x=>`<option value="${x.field}" ${x.field===S.ui.field?'selected':''}>สนาม ${x.field} · ${esc(S.comps[x.comp].tag)} ${esc(x.level)}</option>`).join('')}</select>`}
    <div class="grid g-side">${form}
      <div class="grid" style="align-content:start">
        <div class="panel"><h3>คิวสนาม ${c.field}${curRound(c.id)?' · รอบ '+curRound(c.id):''}</h3><div>${qhtml||'<span class="muted small">ไม่มีทีมรอคิว</span>'}</div></div>
        <div class="panel"><h3>ส่งคะแนนแล้ว</h3><p class="small muted" style="margin:0">ส่งแล้วคะแนนจะล็อก แก้ได้เฉพาะหัวหน้ากรรมการ${ROLE==='staff'?` (PIN ตัวอย่าง: ${S.pin})`:''}</p><div>${dhtml||'<span class="muted small">ยังไม่มี</span>'}</div></div>
        ${ROLE==='judge'?`<button class="btn narrow jboard" data-act="tab" data-v="board">ดูกระดานผล</button>`:''}
      </div></div></div>`;
}
/* signature: strokes are kept as points on a 1000-wide grid, so they redraw the same on any screen */
let SIG=[],SIGON=false;
const SIGN_KEY='ptarena:signs',sigDecode=s=>s?s.split(';').map(a=>a.split(',').map(Number)):[];
function sigPaint(id,strokes){
  const cv=$('#'+id);if(!cv)return;const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;
  const x=cv.getContext('2d'),k=cv.width/1000;x.lineWidth=2.8*d;x.lineCap=x.lineJoin='round';x.strokeStyle='#10151F';
  strokes.forEach(s=>{x.beginPath();x.moveTo(s[0]*k,s[1]*k);for(let i=2;i<s.length;i+=2)x.lineTo(s[i]*k,s[i+1]*k);if(s.length===2)x.lineTo(s[0]*k+.5,s[1]*k);x.stroke()});
}
function sigAfter(){sigPaint('sig',SIG);const ok=$('#sgok');if(ok)ok.disabled=!SIG.length;const h=$('.sghint');if(h)h.hidden=!!SIG.length;if(S.ui.signView?.d?.pts)sigPaint('sigv',sigDecode(S.ui.signView.d.pts))}
const sigPt=e=>{const r=$('#sig').getBoundingClientRect(),k=1000/r.width;return[Math.round((e.clientX-r.left)*k),Math.round((e.clientY-r.top)*k)]};
document.addEventListener('pointerdown',e=>{if(e.target.id!=='sig')return;e.preventDefault();SIGON=true;SIG.push(sigPt(e));sigAfter()});
document.addEventListener('pointermove',e=>{if(!SIGON||!$('#sig'))return;const s=SIG[SIG.length-1],p=sigPt(e);if(Math.abs(p[0]-s[s.length-2])+Math.abs(p[1]-s[s.length-1])<4)return;s.push(...p);sigAfter()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{SIGON=false}));
// signatures are not public like scores: they go to a staff-only place, and this phone keeps its own copy too
const localSigns=()=>{try{return JSON.parse(localStorage.getItem(SIGN_KEY))||{}}catch(e){return{}}};
function saveSign(id,d){
  const k=S.venue+'_'+id;try{const m=localSigns();m[k]=d;localStorage.setItem(SIGN_KEY,JSON.stringify(m))}catch(e){}
  if(CLOUD)window.PT_BACKEND.sign(k,d).catch(()=>toast('ลายเซ็นยังไม่ได้อัปโหลด เซฟไว้ในเครื่องนี้แล้ว'));
}
const getSign=id=>{const k=S.venue+'_'+id,mine=localSigns()[k]||null;return CLOUD?window.PT_BACKEND.getSign(k).then(d=>d||mine,()=>mine):Promise.resolve(mine)};
function tickSW(){const f=S.ui.form,el=$('#sw');if(!f||!el)return;const ms=elapsed(f);el.textContent=fmtMs(ms);const lim=compOf(team(f.teamId).cls).timeLimit*1000;el.classList.toggle('over',ms>lim);
  const su=$('#su');if(su&&f.setupEnd){const left=f.setupEnd-Date.now();su.textContent=left>0?'ตั้งหุ่น '+fmtMs(left):'หมดเวลาตั้งหุ่น';su.classList.toggle('over',left<=0)}}
setInterval(()=>{autoStop();if(S.ui.view==='judge'&&S.ui.form)tickSW();if(S.ui.view==='timer')tickTimer();if(S.ui.view==='screen'||S.ui.view==='live'||S.ui.view==='devices')document.querySelectorAll('[data-tm]').forEach(el=>el.textContent=fmtMs(tElapsed(timerOf(el.dataset.tm))))},40);

/* ---------- timer laptop: Space bar or a USB clicker starts and stops the clock, the webcam records the run ---------- */
const CLICKER=[' ','Enter','PageDown','PageUp','ArrowRight','ArrowLeft','ArrowUp','ArrowDown','b','B','.','F5'];
let CAM=null,CAMERR='',CAMASK=false,REC=null,RECERR='',RECFAIL=0,CLIP=null,LASTKEY='',LASTPRESS=0;
function vTimer(){
  const c=clsOfField(LOCK),q=queue(c.id),t=timerOf(LOCK),who=t.state!=='idle'&&team(t.team)||q[0];
  const label={idle:who?'พร้อม · กด Space bar เพื่อเริ่ม':'ไม่มีทีมรอคิว',run:'กำลังแข่ง · กด Space bar เพื่อหยุด',stop:'หยุดแล้ว · รอกรรมการส่งคะแนน'}[t.state];
  const canPick='showDirectoryPicker' in window;
  return`<div class="stage">
    <div class="stage-grid tgrid">
      <div style="position:relative"><div id="cvbox"></div>${REC?'<span class="pill bad" style="position:absolute;top:10px;left:50%;transform:translateX(-50%)">● กำลังอัด</span>':''}</div>
      <div class="tbox"><button class="tbig mono ${t.state}" id="tm" data-act="tpress" aria-label="เริ่มหรือหยุดเวลา">${fmtMs(tElapsed(t))}</button>
        <div style="font-size:18px">${label}</div>
        <div><button class="btn" data-act="tfull">⛶ เต็มจอ</button></div><div class="sub2">ปุ่มที่กดล่าสุด: <b>${esc(LASTKEY||'ยังไม่มี')}</b></div>
        ${CAMERR?`<div><b>เปิดกล้องไม่ได้</b><ol style="margin:4px 0;padding-left:20px"><li>เช็กว่าเสียบกล้องแล้ว</li><li>กดรูปกล้องบนแถบที่อยู่เว็บ แล้วเลือกอนุญาต</li><li>กดปุ่มข้างล่าง</li></ol><button class="btn sm" data-act="camon">เปิดกล้องอีกครั้ง</button></div>`:''}
        ${RECERR?`<div><b>อัดวิดีโอไม่ได้</b> <span class="sub2">${esc(RECERR)}</span></div>`:''}
        ${CAMS.length||PHONE||CAMID==='phone'?`<label class="tset"><span>กล้อง</span><select id="camsel" ${t.state==='run'?'disabled':''}>${CAMS.map((d,n)=>`<option value="${esc(d.deviceId)}" ${d.deviceId===CAMID?'selected':''}>${esc(d.label||'กล้อง '+(n+1))}</option>`).join('')}<option value="phone" ${CAMID==='phone'?'selected':''}>กล้องมือถือ (#cam-${esc(LOCK)})${PHONE?' · ต่ออยู่':''}</option></select></label>`:''}
        ${CAMID==='phone'&&!PHONE?`<div class="sub2"><b>รอภาพจากมือถือ</b> เปิดลิงก์ #cam-${esc(LOCK)} บนมือถือที่ต่อ Wi‑Fi เดียวกัน แล้วกด ▶ เริ่มส่งภาพ</div>`:''}
        <label class="tset"><span>ความชัด</span><select id="qsel" ${t.state==='run'?'disabled':''}>${Object.entries(CAMQ).map(([k,q])=>`<option value="${k}" ${k===QUAL?'selected':''}>${q.label}</option>`).join('')}</select></label>
        <label class="tset"><span>เสียงในคลิป · <b id="audwhere">${esc(audioWhere())}</b></span><select id="audsel" ${t.state==='run'?'disabled':''}><option value="on" ${AUDIO?'selected':''}>เปิด</option><option value="off" ${AUDIO?'':'selected'}>ปิด</option></select></label>
        <label class="tset"><span>ความลื่น (ภาพต่อวินาที)</span><select id="fpsel" ${t.state==='run'?'disabled':''}>${Object.entries(FPS_LIST).map(([k,v])=>`<option value="${k}" ${+k===FPS?'selected':''}>${v}</option>`).join('')}</select></label>
        ${CAMREAL?`<div class="sub2" id="camreal">กล้องส่งภาพมา ${CAMREAL}</div>`:''}
        <div class="tset"><span>รูปแบบกราฟิก · ${Object.keys(GFX_LIST).length} แบบ</span>${(()=>{const opt=(k,tag,extra)=>{const [nm,ds]=GFX_LIST[k].split(' · '),w=GFX_SW[k]||['#333','#999'];return`<${tag} class="gopt" ${extra}><i style="background:linear-gradient(135deg,${w[0]} 50%,${w[1]} 50%)"></i><b>${esc(nm)}</b><small>${esc(ds||'')}</small></${tag}>`};
          return`<details class="gdrop"><summary>${opt(GFX,'span','')}<em aria-hidden="true">▾</em></summary><div class="glist" id="glist">${Object.keys(GFX_LIST).map(k=>opt(k,'button',`data-act="gfx" data-v="${k}" aria-pressed="${k===GFX}"`)).join('')}</div></details>`})()}</div>
        ${lensPanel()}
        ${CAM?`<label class="tset"><span>ครอปภาพ: เลื่อนแถบเพื่อซูม ลากบนภาพเพื่อเลือกส่วน</span><input type="range" id="czoom" min="1" max="3" step="0.05" value="${CROP.z}"></label>
        <div class="row"><button class="btn sm" data-act="cropreset">ภาพเต็ม</button><button class="btn sm" data-act="rotl" title="หมุนซ้าย 90°">⟲ หมุนซ้าย</button><button class="btn sm" data-act="rotr" title="หมุนขวา 90°">⟳ หมุนขวา</button><button class="btn sm" data-act="flip" aria-pressed="${FLIP}">⇋ กลับด้าน</button><span class="sub2">${ROT}°${FLIP?' · กลับด้าน':''}</span></div>`:''}
        <div class="sub2">เซฟคลิปที่: <b>${esc(DIR&&DIRSTATE==='ok'?DIR.name:'Downloads')}</b>${SAVED?`<br>ล่าสุด: ${esc(SAVED)}`:''}</div>
        ${S.drive?.url?`<div class="sub2" id="upst">${esc(upText())}</div>`:''}
        ${canPick?`<div class="row">${DIR&&DIRSTATE==='ask'?`<button class="btn sm pri" data-act="dirpick">ใช้โฟลเดอร์ ${esc(DIR.name)} ต่อ</button>`:''}<button class="btn sm" data-act="dirnew">เลือกโฟลเดอร์</button></div>`:''}
        ${CLIP&&t.state!=='run'?`<div class="sub2">ดูย้อนหลัง · ${esc(CLIP.name)}</div><video id="clip" controls src="${CLIP.url}"></video>`:''}</div>
    </div></div>`;
}
function timerAfter(){
  $('#cvbox')?.append(stageCanvas());if(!CAM&&!CAMERR&&!CAMASK)camOn();phoneListen();if(AUDIO&&!LAPMIC&&!MICERR)micOn();if(!DIRASKED){DIRASKED=true;dirLoad()}
  // a fresh recording has no length written in it; jumping to the end once makes the browser work it out, so the bar can be dragged
  const v=$('#clip');if(v)v.onloadedmetadata=()=>{if(v.duration===Infinity){v.ontimeupdate=()=>{v.ontimeupdate=null;v.currentTime=0};v.currentTime=1e9}};
}

/* The picture shown on the timer laptop and written into the recording: webcam frame with broadcast graphics on top.
   Drawing is fenced off from the clock: if a frame fails it is skipped, timing and scoring carry on. */
const LOGO=new Image();LOGO.src='logo-mark.png';
// Camera choices made on the timer laptop, remembered on that laptop. The graphics are laid out for 1280 x 720 and
// scaled to whichever size is picked; the sizes per run are for a full 3 minute match.
const CAMQ={low:{w:854,h:480,bps:1200000,label:'ประหยัด 480p · ราว 25 MB ต่อรอบ'},mid:{w:1280,h:720,bps:2500000,label:'ปกติ 720p · ราว 55 MB ต่อรอบ'},high:{w:1920,h:1080,bps:5000000,label:'ชัดมาก 1080p · ราว 110 MB ต่อรอบ'}};
const keep=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return''}};
// which part of the camera picture is used: z = zoom (1 = as much as fits), x and y = where the window sits (0..1)
// the camera picture may be mounted any way round above the field: turned in steps of 90°, and mirrored if needed
let ROT=[0,90,180,270].includes(+keep('ptarena:rot'))?+keep('ptarena:rot'):0,FLIP=keep('ptarena:flip')==='on';
const setRot=r=>{ROT=((+r%360)+360)%360;keep('ptarena:rot',String(ROT))},setFlip=f=>{FLIP=!!f;keep('ptarena:flip',FLIP?'on':'off')};
let CROP={z:1,x:.5,y:.5};try{const c=JSON.parse(keep('ptarena:crop')||'null');if(c&&c.z>=1&&c.z<=4)CROP={z:+c.z,x:Math.min(1,Math.max(0,+c.x)),y:Math.min(1,Math.max(0,+c.y))}}catch(e){}
const saveCrop=()=>keep('ptarena:crop',JSON.stringify(CROP));
// Graphic layouts the timer laptop can switch between. BAR holds the looks that share the bottom-bar layout of drawBar.
const GFX_LIST={none:'ภาพล้วน · ไม่มีกราฟิก',logo:'โลโก้อย่างเดียว · มุมขวาบน',strip:'Midnight · แถบล่าง น้ำเงินม่วง',tower:'Pit Lane · แถบข้างซ้าย แดงดำ',clean:'Arctic · แถบล่าง สีขาว',neon:'Neon · แถบล่าง ฟ้าม่วง',gold:'Champion · แถบล่าง ดำทอง',cast:'Broadcast · แถบเดียวเต็มขอบล่าง',head:'Headline · แถบเดียวเต็มขอบบน',bug:'Scorebug · กล่องเล็กมุมซ้ายบน',carbon:'Carbon · แถบล่าง เทาแดง',mono:'Mono · แถบล่าง ขาวดำ',sunset:'Sunset · แถบล่าง ส้มชมพู',emerald:'Emerald · แถบล่าง เขียว',royal:'Royal · แถบข้างซ้าย น้ำเงินทอง',day:'Daylight · กล่องเล็กมุมซ้ายบน สีขาว',studio:'Studio · แถบเดียวขอบล่าง สีขาว',crimson:'Crimson · แถบล่าง แดงดำ',ocean:'Ocean · แถบล่าง น้ำเงินเขียวทะเล',amber:'Amber · แถบเดียวขอบล่าง เหลืองอำพัน',rally:'Rally · กล่องเล็กมุมซ้ายบน ส้ม',matrix:'Matrix · แถบข้างซ้าย เขียวดำ'};
// two colours that stand for each look in the picker
const GFX_SW={none:['#20262f','#20262f'],logo:['#20262f','#7A4FE0'],strip:['#3B6FE8','#7A4FE0'],tower:['#E10600','#0C0C10'],clean:['#FFFFFF','#1F5BD6'],neon:['#00E0FF','#7A4FE0'],gold:['#F5D06B','#0C0C0E'],cast:['#0E1218','#2F6BFF'],head:['#0E1218','#12B886'],bug:['#2F6BFF','#FFFFFF'],carbon:['#1B1E22','#E5383B'],mono:['#000000','#FFFFFF'],sunset:['#FF8A00','#E52E71'],emerald:['#19C37D','#06181A'],royal:['#1B2A6B','#F5D06B'],day:['#FFFFFF','#10151F'],studio:['#FFFFFF','#1F5BD6'],crimson:['#FF3B3B','#0A0A0C'],ocean:['#00C2A8','#0077FF'],amber:['#0E1218','#FFB020'],rally:['#FF5A1F','#0D1118'],matrix:['#0E9F6E','#06140F']};
const BAR={
  clean:{panel:'#FFFFFF',ink:'#10151F',dim:'#5B6677',a:'#1F5BD6',b:'#1F5BD6',on:'#FFFFFF',ok:'#1C8A57',warn:'#B86E05',r:10,skew:0,pips:false,shade:.3,glow:null},
  neon:{panel:'rgba(8,10,26,.9)',ink:'#FFFFFF',dim:'#A9B4D0',a:'#00E0FF',b:'#7A4FE0',on:'#FFFFFF',ok:'#00E0FF',warn:'#FFC857',r:0,skew:16,pips:true,shade:.75,glow:'#00E0FF'},
  carbon:{panel:'rgba(27,30,34,.95)',ink:'#FFFFFF',dim:'#A3ABB5',a:'#E5383B',b:'#E5383B',on:'#FFFFFF',ok:'#FFFFFF',warn:'#FFB454',r:3,skew:0,pips:false,shade:.6,glow:null},
  mono:{panel:'rgba(0,0,0,.92)',ink:'#FFFFFF',dim:'#9A9A9A',a:'#FFFFFF',b:'#FFFFFF',on:'#000000',ok:'#FFFFFF',warn:'#FFFFFF',r:0,skew:0,pips:true,shade:.6,glow:null},
  sunset:{panel:'rgba(22,10,24,.9)',ink:'#FFFFFF',dim:'#D9BCCB',a:'#FF8A00',b:'#E52E71',on:'#FFFFFF',ok:'#FFB36B',warn:'#FFD166',r:0,skew:16,pips:true,shade:.7,glow:null},
  emerald:{panel:'rgba(6,24,20,.93)',ink:'#FFFFFF',dim:'#A8C9BE',a:'#19C37D',b:'#0E9F6E',on:'#FFFFFF',ok:'#3EE6A0',warn:'#FFC857',r:12,skew:0,pips:false,shade:.65,glow:null},
  crimson:{panel:'rgba(10,10,12,.93)',ink:'#FFFFFF',dim:'#C9B5B8',a:'#FF3B3B',b:'#B00020',on:'#FFFFFF',ok:'#FF6B6B',warn:'#FFC857',r:0,skew:16,pips:true,shade:.72,glow:null},
  ocean:{panel:'rgba(8,20,40,.93)',ink:'#FFFFFF',dim:'#A9C0DA',a:'#00C2A8',b:'#0077FF',on:'#FFFFFF',ok:'#3FE0C5',warn:'#FFC857',r:14,skew:0,pips:false,shade:.65,glow:null},
  gold:{panel:'rgba(12,12,14,.92)',ink:'#FFFFFF',dim:'#B9B4A6',a:'#F5D06B',b:'#C99A2E',on:'#14110A',ok:'#F5D06B',warn:'#FF9F5A',r:4,skew:0,pips:true,shade:.7,glow:null}};
let GFX=GFX_LIST[keep('ptarena:gfx')]?keep('ptarena:gfx'):'strip';
let CAMID=keep('ptarena:cam'),QUAL=CAMQ[keep('ptarena:camq')]?keep('ptarena:camq'):'mid',CAMS=[],CAMREAL='';
// frames per second for the picture, the drawing and the recording; 60 needs a camera that gives 60 and a laptop that keeps up
const FPS_LIST={25:'25 fps · ประหยัดเครื่อง',30:'30 fps · ปกติ',60:'60 fps · ลื่น ไฟล์ใหญ่ขึ้นราว 1.6 เท่า'};
let FPS=FPS_LIST[keep('ptarena:fps')]?+keep('ptarena:fps'):30,DRAWT=null;
// sound in the clip: the phone's microphone when the picture comes from the phone, else this laptop's (or the webcam's)
let AUDIO=keep('ptarena:audio')!=='off',LAPMIC=null,MICERR='';
async function micOn(){
  if(!AUDIO||LAPMIC)return;
  try{LAPMIC=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true},video:false});MICERR=''}
  catch(e){LAPMIC=null;MICERR=e.name||'error'}
  if(S.ui.view==='timer')render();
}
const recAudio=()=>{if(!AUDIO)return null;const ph=CAMID==='phone'&&PHONE?.getAudioTracks?.()[0];return ph&&ph.readyState==='live'?ph:LAPMIC?.getAudioTracks()[0]||null};
const audioWhere=()=>!AUDIO?'ปิดอยู่':CAMID==='phone'&&PHONE?.getAudioTracks?.().length?'ไมค์มือถือ':LAPMIC?'ไมค์เครื่องนี้':MICERR?'ใช้ไมค์ไม่ได้ ('+MICERR+')':'รออนุญาตไมค์';
let CV=null,CX=null,VID=null,CSTREAM=null,G={score:0,target:0,bump:0,evn:null,pop:null};
const FONT={ui:'"IBM Plex Sans Thai",sans-serif',head:'"Chakra Petch","IBM Plex Sans Thai",sans-serif',num:'"IBM Plex Sans Thai",sans-serif'};
/* The webcam's own lens controls, when the camera offers them: zoom in, pan, tilt, and focus held still
   (autofocus hunting each time a hand passes is the usual problem). Settings are remembered per camera. */
const LENS_KEYS={zoom:'ซูม',pan:'เลื่อนซ้าย-ขวา',tilt:'เลื่อนขึ้น-ลง',focusDistance:'ระยะโฟกัส'};
let LENS=null;   // {caps:{key:{min,max,step}}, val:{key:number}, focusAuto:bool, canFocus:bool}
async function lensRead(){
  LENS=null;const tr=CAM?.getVideoTracks?.()[0];if(!tr||CAMID==='phone'||!tr.getCapabilities)return;
  const cap=tr.getCapabilities(),set=tr.getSettings(),caps={};
  Object.keys(LENS_KEYS).forEach(k=>{if(cap[k]&&cap[k].max>cap[k].min)caps[k]={min:cap[k].min,max:cap[k].max,step:cap[k].step||((cap[k].max-cap[k].min)/100)}});
  const canFocus=(cap.focusMode||[]).includes('manual')&&!!caps.focusDistance;if(!canFocus)delete caps.focusDistance;
  if(!Object.keys(caps).length&&!canFocus)return;
  let saved={};try{saved=JSON.parse(keep('ptarena:lens:'+(set.deviceId||''))||'{}')}catch(e){}
  LENS={caps,canFocus,focusAuto:saved.focusAuto!==false,val:{}};
  Object.keys(caps).forEach(k=>LENS.val[k]=saved[k]??set[k]??caps[k].min);
  await lensApply();
}
async function lensApply(){
  const tr=CAM?.getVideoTracks?.()[0];if(!tr||!LENS)return;const a={};
  Object.keys(LENS.caps).forEach(k=>{if(k!=='focusDistance')a[k]=LENS.val[k]});
  if(LENS.canFocus){a.focusMode=LENS.focusAuto?'continuous':'manual';if(!LENS.focusAuto)a.focusDistance=LENS.val.focusDistance}
  try{await tr.applyConstraints({advanced:[a]})}catch(e){}
  keep('ptarena:lens:'+(tr.getSettings().deviceId||''),JSON.stringify({...LENS.val,focusAuto:LENS.focusAuto}));
}
function lensPanel(){
  if(!CAM||CAMID==='phone')return'';
  if(!LENS)return`<div class="sub2">เลนส์กล้อง: กล้องนี้ซูม/โฟกัสจากเว็บไม่ได้ ใช้ครอปข้างล่างแทน</div>`;
  return`<div class="tset"><span>เลนส์กล้อง (ปรับที่ตัวกล้อง)</span>
    ${Object.keys(LENS.caps).filter(k=>k!=='focusDistance').map(k=>{const c=LENS.caps[k];return`<label class="lensrow"><span>${LENS_KEYS[k]}</span><input type="range" data-lens="${k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${LENS.val[k]}"></label>`}).join('')}
    ${LENS.canFocus?`<label class="lensrow"><span>โฟกัส</span><select data-lensfocus><option value="auto" ${LENS.focusAuto?'selected':''}>อัตโนมัติ</option><option value="lock" ${LENS.focusAuto?'':'selected'}>ล็อกไว้</option></select></label>
      ${LENS.focusAuto?'':`<label class="lensrow"><span>ระยะโฟกัส</span><input type="range" data-lens="focusDistance" min="${LENS.caps.focusDistance.min}" max="${LENS.caps.focusDistance.max}" step="${LENS.caps.focusDistance.step}" value="${LENS.val.focusDistance}"></label>`}`:''}
    <div><button class="btn sm" data-act="lensreset">เลนส์ค่าเริ่มต้น</button></div></div>`;
}
function drawLoop(){clearInterval(DRAWT);DRAWT=setInterval(()=>{try{drawStage()}catch(e){}},Math.floor(1000/FPS))}
function stageCanvas(){
  if(CV)return CV;
  CV=document.createElement('canvas');CV.width=CAMQ[QUAL].w;CV.height=CAMQ[QUAL].h;CX=CV.getContext('2d');
  ['500 20px '+FONT.ui,'600 20px '+FONT.ui,'700 20px '+FONT.head,'600 20px '+FONT.num].forEach(f=>document.fonts?.load(f,'ทีม 0'));
  drawLoop();
  // drag on the picture to move the cropped window
  let drag=null;CV.style.touchAction='none';CV.style.cursor='grab';
  CV.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};CV.setPointerCapture(e.pointerId);CV.style.cursor='grabbing'});
  CV.addEventListener('pointermove',e=>{if(!drag)return;const k=1280/CV.clientWidth,dx=(e.clientX-drag.x)*k,dy=(e.clientY-drag.y)*k;drag={x:e.clientX,y:e.clientY};
    if(G.ex>0)CROP.x=Math.min(1,Math.max(0,CROP.x-dx/G.ex));if(G.ey>0)CROP.y=Math.min(1,Math.max(0,CROP.y-dy/G.ey))});
  const drop=()=>{if(drag){drag=null;CV.style.cursor='grab';saveCrop()}};CV.addEventListener('pointerup',drop);CV.addEventListener('pointercancel',drop);
  return CV;
}
// camera picture into one region of the frame, cropped as chosen; false when there is no picture yet
function drawCam(x,rx,ry,rw,rh){
  x.fillStyle='#0A0F1A';x.fillRect(rx,ry,rw,rh);
  if(!(VID&&VID.readyState>=2&&VID.videoWidth))return false;
  // a quarter turn swaps the picture's width and height; the crop window is worked out on the turned picture
  const side=ROT===90||ROT===270,W0=side?VID.videoHeight:VID.videoWidth,H0=side?VID.videoWidth:VID.videoHeight;
  const k=Math.max(rw/W0,rh/H0)*CROP.z;G.ex=W0*k-rw;G.ey=H0*k-rh;
  x.save();x.beginPath();x.rect(rx,ry,rw,rh);x.clip();
  x.translate(rx+rw/2+G.ex*(0.5-CROP.x),ry+rh/2+G.ey*(0.5-CROP.y));if(FLIP)x.scale(-1,1);x.rotate(ROT*Math.PI/180);   // mirror on screen, after the turn
  x.drawImage(VID,-VID.videoWidth*k/2,-VID.videoHeight*k/2,VID.videoWidth*k,VID.videoHeight*k);x.restore();return true;
}
// bottom-bar layout drawn from a look in BAR: separate blocks for team, missions, retries and score
function drawBar(x,c,t,tm,cp,lim,now,T){
  const W=1280,H=720,M=36,GAP=6;
  const text=(str,px,py,font,color,align='left',glow)=>{x.save();x.font=font;x.fillStyle=color;x.textAlign=align;x.textBaseline='alphabetic';if(glow){x.shadowColor=glow;x.shadowBlur=16}x.fillText(str,px,py);x.restore()};
  const width=(str,font)=>{x.font=font;return x.measureText(str).width};
  const fit=(str,font,max)=>{if(width(str,font)<=max)return str;while(str.length>1&&width(str+'…',font)>max)str=str.slice(0,-1);return str+'…'};
  const grad=(px,pw)=>{const g=x.createLinearGradient(px,0,px+pw,0);g.addColorStop(0,T.a);g.addColorStop(1,T.b);return g};
  const box=(px,py,pw,ph,fill,l=T.skew,r=T.skew)=>{x.fillStyle=fill;x.beginPath();if(T.skew){x.moveTo(px+l,py);x.lineTo(px+pw,py);x.lineTo(px+pw-r,py+ph);x.lineTo(px,py+ph);x.closePath()}else x.roundRect(px,py,pw,ph,T.r);x.fill()};
  if(!drawCam(x,0,0,W,H))text(CAMERR?'ไม่มีภาพจากกล้อง':'กำลังเปิดกล้อง…',W/2,H/2,'500 26px '+FONT.ui,'#4D5B74','center');
  let g=x.createLinearGradient(0,0,0,160);g.addColorStop(0,`rgba(0,0,0,${T.shade*.7})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,160);
  g=x.createLinearGradient(0,H-240,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${T.shade})`);x.fillStyle=g;x.fillRect(0,H-240,W,240);

  // top left: mark, then what and where
  const n1='700 23px '+FONT.head,n2='500 18px '+FONT.ui,where=`สนาม ${c.field}  ·  ${c.level}${t.round&&t.state!=='idle'?'  ·  รอบ '+t.round:''}`;
  box(M,M,66,64,grad(M,66));
  if(LOGO.complete&&LOGO.naturalWidth){const lh=40,lw=lh*LOGO.naturalWidth/LOGO.naturalHeight;x.save();if(T.on!=='#FFFFFF')x.filter='brightness(0)';x.drawImage(LOGO,M+33-lw/2,M+32-lh/2,lw,lh);x.restore()}
  const lw2=Math.max(width(cp.name,n1),width(where,n2))+38+T.skew;
  box(M+66+GAP-T.skew,M,lw2,64,T.panel);text(cp.name,M+66+GAP+18,M+28,n1,T.ink);text(where,M+66+GAP+18,M+52,n2,T.dim);

  // top right: clock, with the time left under it
  const ms=Math.min(shownMs(t),lim),late=t.state==='run'&&lim-ms<30000,cw=300,cx=W-M-cw;
  box(cx,M,cw,86,T.panel,T.skew,0);
  text(t.state==='stop'?'หยุดเวลา':'เวลา',cx+20+T.skew,M+27,'600 15px '+FONT.ui,T.dim);
  text(fmtMs(ms),W-M-18,M+66,'600 50px '+FONT.num,late?'#E5484D':T.ink,'right',t.state==='run'&&!late?T.glow:null);
  x.save();x.globalAlpha=.16;x.fillStyle=T.ink;x.fillRect(cx+20,M+75,cw-38,4);x.restore();
  x.fillStyle=late?'#E5484D':grad(cx+20,cw-38);x.fillRect(cx+20,M+75,(cw-38)*(1-ms/lim),4);

  // bottom: team | missions | retries | score
  const bh=100,by=H-M-bh,items=t.live?.items||{},retry=t.live?.pen||0,scW=200,rtW=104,fl='600 15px '+FONT.ui,fv='600 28px '+FONT.num,PIP=20;
  const cols=cp.missions.map(m=>({m,name:m.short||m.label,w:Math.max(width(m.short||m.label,fl),T.pips?m.max*(PIP+6)-6:width(m.max+'/'+m.max,fv))+28}));
  const misW=cols.reduce((a,k)=>a+k.w,0)+20+T.skew,scX=W-M-scW,rtX=scX-GAP-rtW+T.skew,misX=rtX-GAP-misW+T.skew,teamW=misX-GAP-M+T.skew;
  box(M,by,teamW,bh,T.panel,0,T.skew);x.fillStyle=grad(M,8);x.beginPath();if(T.skew)x.rect(M,by,8,bh);else x.roundRect(M,by,8,bh,[T.r,0,0,T.r]);x.fill();
  if(tm){
    const fi='600 21px '+FONT.num,fn='700 34px '+FONT.head,iw=width(tm.id,fi)+24;
    x.save();x.globalAlpha=.1;x.fillStyle=T.ink;x.fillRect(M+26,by+17,iw,36);x.restore();text(tm.id,M+38,by+43,fi,T.ink);
    text(fit(tm.name,fn,teamW-iw-86),M+26+iw+14,by+47,fn,T.ink);text(fit(tm.school,'500 19px '+FONT.ui,teamW-70),M+26,by+81,'500 19px '+FONT.ui,T.dim);
  }else text('รอทีมถัดไป',M+26,by+60,'600 26px '+FONT.ui,T.dim);
  box(misX,by,misW,bh,T.panel);
  let px=misX+14+T.skew;
  cols.forEach(k=>{
    const n=Math.min(items[k.m.id]||0,k.m.max),hot=!!G.pop&&G.pop.id===k.m.id;
    text(k.name,px,by+36,fl,n>=k.m.max?T.ok:T.dim);
    if(T.pips)for(let q=0;q<k.m.max;q++){const qx=px+q*(PIP+6),qy=by+52;if(q<n){x.fillStyle=T.ok;x.fillRect(qx,qy,PIP,PIP)}else{x.save();x.globalAlpha=.4;x.strokeStyle=T.ink;x.lineWidth=2;x.strokeRect(qx+1,qy+1,PIP-2,PIP-2);x.restore()}}
    else text(n+'/'+k.m.max,px,by+76,fv,hot?T.ok:n?T.ink:T.dim);
    px+=k.w;
  });
  box(rtX,by,rtW,bh,T.panel);
  text('Retry',rtX+rtW/2,by+36,fl,retry?T.warn:T.dim,'center');text(String(retry),rtX+rtW/2,by+78,'600 34px '+FONT.num,retry?T.warn:T.ink,'center');
  box(scX,by,scW,bh,grad(scX,scW),T.skew,0);
  text('คะแนน',scX+22+T.skew,by+34,'600 16px '+FONT.ui,T.on);
  const bump=Math.max(0,1-(now-(G.bump||0))/320);
  text(String(Math.round(G.score)),W-M-20,by+86,`600 ${Math.round(64+10*bump)}px ${FONT.num}`,T.on,'right');

  // the judge's last tap, above the score
  if(G.pop){
    const age=now-G.pop.at,fa='600 25px '+FONT.ui,fp='700 28px '+FONT.num,lw=width(G.pop.label,fa)+44+T.skew,vw=width(G.pop.value,fp)+40+T.skew,inn=Math.min(1,age/260),e=1-Math.pow(1-inn,3),out=age>2200?(2600-age)/400:1,dx=(1-e)*90,ph=56,py=by-ph-10,rx=W-M;
    x.save();x.globalAlpha=Math.max(0,out)*inn;
    box(rx-vw-GAP-lw+T.skew+dx,py,lw,ph,T.panel);text(G.pop.label,rx-vw-GAP-lw+T.skew+dx+22+T.skew,py+37,fa,T.ink);
    box(rx-vw+dx,py,vw,ph,G.pop.color,T.skew,0);text(G.pop.value,rx-18+dx,py+39,fp,'#fff','right');
    x.restore();
  }
}
// television layout: one bar edge to edge along the bottom carrying everything, clock included, so the picture stays clear
function drawCast(x,c,t,tm,cp,lim,now,o){
  const W=1280,H=720,BH=96,y0=o.top?0:H-BH,INK=o.ink||'#FFFFFF',DIM=o.dim||'#98A6B9',BG=o.bg||'rgba(14,18,24,.96)',AC=o.ac,OK=o.ok||'#36D07F',WARN=o.warn||'#FFB454',RULE=o.rule||'rgba(255,255,255,.13)',OFF=o.off||'#5F6B7C';
  const text=(str,px,py,font,color,align='left')=>{x.font=font;x.fillStyle=color;x.textAlign=align;x.textBaseline='alphabetic';x.fillText(str,px,py)};
  const width=(str,font)=>{x.font=font;return x.measureText(str).width};
  const fit=(str,font,max)=>{if(width(str,font)<=max)return str;while(str.length>1&&width(str+'…',font)>max)str=str.slice(0,-1);return str+'…'};
  const rule=px=>{x.fillStyle=RULE;x.fillRect(px,y0+18,1,BH-36)};
  if(!drawCam(x,0,0,W,H))text(CAMERR?'ไม่มีภาพจากกล้อง':'กำลังเปิดกล้อง…',W/2,H/2-40,'500 26px '+FONT.ui,'#4D5B74','center');
  // top left: a small tag saying what is on
  const tag=`${cp.name}  ·  สนาม ${c.field}  ·  ${c.level}${t.round&&t.state!=='idle'?'  ·  รอบ '+t.round:''}`,ft='600 18px '+FONT.ui,tw=width(tag,ft)+36;
  const ty=o.top?H-72:32;x.fillStyle=BG;x.fillRect(32,ty,tw,40);x.fillStyle=AC;x.fillRect(32,ty,4,40);text(tag,52,ty+27,ft,INK);
  // the bar
  x.fillStyle=BG;x.fillRect(0,y0,W,BH);x.fillStyle=AC;x.fillRect(0,o.top?BH:y0-3,W,3);
  const LW=104,SW=176,CW=214,RW=96,fl='600 14px '+FONT.ui,fv='600 30px '+FONT.num;
  x.fillStyle=AC;x.fillRect(0,y0,LW,BH);
  if(LOGO.complete&&LOGO.naturalWidth){const lh=54,lw=lh*LOGO.naturalWidth/LOGO.naturalHeight;x.drawImage(LOGO,LW/2-lw/2,y0+BH/2-lh/2,lw,lh)}
  const items=t.live?.items||{},retry=t.live?.pen||0;
  const cols=cp.missions.map(m=>({m,name:m.short||m.label,w:Math.max(width(m.short||m.label,fl),width(m.max+'/'+m.max,fv))+36}));
  const misW=cols.reduce((a,k)=>a+k.w,0),scX=W-SW,ckX=scX-CW,rtX=ckX-RW,misX=rtX-misW,teamW=misX-LW;
  // team
  if(tm){const fn='700 32px '+FONT.head,fi='600 16px '+FONT.num;
    text(fit(tm.name,fn,teamW-48),LW+24,y0+46,fn,INK);text(fit(tm.id+'  ·  '+tm.school,'500 17px '+FONT.ui,teamW-48),LW+24,y0+74,'500 17px '+FONT.ui,DIM)}
  else text('รอทีมถัดไป',LW+24,y0+58,'600 26px '+FONT.ui,DIM);
  // missions: name on top, how many of how many under it; the one just scored turns green
  let px=misX;
  cols.forEach(k=>{rule(px);const n=Math.min(items[k.m.id]||0,k.m.max),hot=!!G.pop&&G.pop.id===k.m.id,cx=px+k.w/2;
    text(k.name,cx,y0+34,fl,DIM,'center');text(n+'/'+k.m.max,cx,y0+72,fv,hot||n>=k.m.max?OK:n?INK:OFF,'center');px+=k.w});
  rule(rtX);text('RETRY',rtX+RW/2,y0+34,fl,DIM,'center');text(String(retry),rtX+RW/2,y0+72,fv,retry?WARN:OFF,'center');
  // clock, with the time left as a line under the digits
  const ms=Math.min(shownMs(t),lim),late=t.state==='run'&&lim-ms<30000;
  rule(ckX);text(t.state==='stop'?'หยุดเวลา':'เวลา',ckX+CW/2,y0+30,fl,t.state==='stop'?WARN:DIM,'center');
  text(fmtMs(ms),ckX+CW/2,y0+68,'600 36px '+FONT.num,late?'#FF6B6B':INK,'center');
  x.fillStyle=RULE;x.fillRect(ckX+24,y0+80,CW-48,3);x.fillStyle=late?'#FF6B6B':AC;x.fillRect(ckX+24,y0+80,(CW-48)*(1-ms/lim),3);
  // score: the one light block on the bar
  x.fillStyle=o.sbg||'#FFFFFF';x.fillRect(scX,y0,SW,BH);text('คะแนน',scX+20,y0+30,fl,o.slab||'#5B6677');
  const bump=Math.max(0,1-(now-(G.bump||0))/320);
  text(String(Math.round(G.score)),W-22,y0+82,`600 ${Math.round(62+8*bump)}px ${FONT.num}`,o.sink||'#0E1218','right');
  // the judge's last tap rises from the bar on the right
  if(G.pop){
    const age=now-G.pop.at,fa='600 24px '+FONT.ui,fp='700 26px '+FONT.num,lw=width(G.pop.label,fa)+40,vw=width(G.pop.value,fp)+34,inn=Math.min(1,age/240),e=1-Math.pow(1-inn,3),out=age>2200?(2600-age)/400:1,ph=52,py=o.top?BH+13-(1-e)*30:y0-3-ph-10+(1-e)*30;
    x.save();x.globalAlpha=Math.max(0,out)*inn;
    x.fillStyle=BG;x.fillRect(W-32-vw-lw,py,lw,ph);text(G.pop.label,W-32-vw-lw+20,py+35,fa,INK);
    x.fillStyle=G.pop.color;x.fillRect(W-32-vw,py,vw,ph);text(G.pop.value,W-32-17,py+36,fp,'#fff','right');
    x.restore();
  }
}
// scorebug: one small box in the top left corner, the way a match score sits on a sports broadcast
function drawBug(x,c,t,tm,cp,lim,now,o){
  const W=1280,H=720,BX=32,BY=32,BW=470,INK=o.ink||'#FFFFFF',DIM=o.dim||'#9FACBD',BG=o.bg||'rgba(13,17,24,.95)',BG2=o.bg2||'rgba(24,30,40,.95)',AC=o.ac||'#2F6BFF',OK=o.ok||'#36D07F',WARN=o.warn||'#FFB454',RULE=o.rule||'rgba(255,255,255,.12)',OFF=o.off||'#5F6B7C';
  const text=(str,px,py,font,color,align='left')=>{x.font=font;x.fillStyle=color;x.textAlign=align;x.textBaseline='alphabetic';x.fillText(str,px,py)};
  const width=(str,font)=>{x.font=font;return x.measureText(str).width};
  const fit=(str,font,max)=>{if(width(str,font)<=max)return str;while(str.length>1&&width(str+'…',font)>max)str=str.slice(0,-1);return str+'…'};
  if(!drawCam(x,0,0,W,H))text(CAMERR?'ไม่มีภาพจากกล้อง':'กำลังเปิดกล้อง…',W/2,H/2,'500 26px '+FONT.ui,'#4D5B74','center');
  const items=t.live?.items||{},retry=t.live?.pen||0,ms=Math.min(shownMs(t),lim),late=t.state==='run'&&lim-ms<30000;
  // row 1: mark, team, score
  const R1=64,SW=112;
  x.fillStyle=AC;x.fillRect(BX,BY,R1,R1);
  if(LOGO.complete&&LOGO.naturalWidth){const lh=40,lw=lh*LOGO.naturalWidth/LOGO.naturalHeight;x.drawImage(LOGO,BX+R1/2-lw/2,BY+R1/2-lh/2,lw,lh)}
  x.fillStyle=BG;x.fillRect(BX+R1,BY,BW-R1-SW,R1);
  if(tm){text(fit(tm.name,'700 27px '+FONT.head,BW-R1-SW-32),BX+R1+16,BY+31,'700 27px '+FONT.head,INK);text(fit(tm.id+'  ·  '+tm.school,'500 15px '+FONT.ui,BW-R1-SW-32),BX+R1+16,BY+53,'500 15px '+FONT.ui,DIM)}
  else text('รอทีมถัดไป',BX+R1+16,BY+40,'600 22px '+FONT.ui,DIM);
  x.fillStyle=o.sbg||'#FFFFFF';x.fillRect(BX+BW-SW,BY,SW,R1);
  const bump=Math.max(0,1-(now-(G.bump||0))/320);
  text(String(Math.round(G.score)),BX+BW-SW/2,BY+48,`600 ${Math.round(42+6*bump)}px ${FONT.num}`,o.sink||'#0E1218','center');
  // row 2: clock on the left, where and which round on the right, the time left as a line along the bottom
  const R2=42,y2=BY+R1;
  x.fillStyle=BG2;x.fillRect(BX,y2,BW,R2);
  text(fmtMs(ms),BX+16,y2+30,'600 25px '+FONT.num,late?'#FF6B6B':t.state==='stop'?WARN:INK);
  text(`สนาม ${c.field} · ${c.level}${t.round&&t.state!=='idle'?' · รอบ '+t.round:''}`,BX+BW-16,y2+28,'500 16px '+FONT.ui,DIM,'right');
  x.fillStyle=RULE;x.fillRect(BX,y2+R2-3,BW,3);x.fillStyle=late?'#FF6B6B':AC;x.fillRect(BX,y2+R2-3,BW*(1-ms/lim),3);
  // row 3: every mission and the retries, evenly spaced
  const R3=54,y3=y2+R2,cells=[...cp.missions.map(m=>({id:m.id,name:m.short||m.label,val:Math.min(items[m.id]||0,m.max)+'/'+m.max,on:(items[m.id]||0)>0,full:(items[m.id]||0)>=m.max,color:OK})),{id:'retry',name:'Retry',val:String(retry),on:retry>0,full:false,color:WARN}],cw=BW/cells.length;
  x.fillStyle=BG;x.fillRect(BX,y3,BW,R3);
  cells.forEach((k,n)=>{const cx=BX+cw*n+cw/2,hot=!!G.pop&&G.pop.id===k.id;
    if(hot){x.fillStyle=k.id==='retry'?'rgba(255,180,84,.2)':'rgba(54,208,127,.2)';x.fillRect(BX+cw*n,y3,cw,R3)}
    if(n){x.fillStyle=RULE;x.fillRect(BX+cw*n,y3+10,1,R3-20)}
    text(fit(k.name,'600 12px '+FONT.ui,cw-10),cx,y3+20,'600 12px '+FONT.ui,DIM,'center');
    text(k.val,cx,y3+44,'600 20px '+FONT.num,k.id==='retry'?(k.on?WARN:OFF):hot||k.full?OK:k.on?INK:OFF,'center')});
  // top right: what is being played
  const ft='600 18px '+FONT.ui,tw=width(cp.name,ft)+36;
  x.fillStyle=BG;x.fillRect(W-32-tw,32,tw,40);x.fillStyle=AC;x.fillRect(W-36,32,4,40);text(cp.name,W-32-tw+16,59,ft,INK);
  // the judge's last tap drops out from under the box
  if(G.pop){
    const age=now-G.pop.at,fa='600 22px '+FONT.ui,fp='700 24px '+FONT.num,lw=width(G.pop.label,fa)+36,vw=width(G.pop.value,fp)+30,inn=Math.min(1,age/240),e=1-Math.pow(1-inn,3),out=age>2200?(2600-age)/400:1,ph=46,py=y3+R3+8-(1-e)*24;
    x.save();x.globalAlpha=Math.max(0,out)*inn;
    x.fillStyle=BG;x.fillRect(BX,py,lw,ph);text(G.pop.label,BX+18,py+31,fa,INK);
    x.fillStyle=G.pop.color;x.fillRect(BX+lw,py,vw,ph);text(G.pop.value,BX+lw+vw/2,py+32,fp,'#fff','center');
    x.restore();
  }
}
// side layout: a column down the left with everything in rows, the camera picture keeps the rest of the frame clear
function drawTower(x,c,t,tm,cp,lim,now,o){
  const W=1280,H=720,TW=292,P=22,RED=o.head||'#E10600',DIM='#9AA3B5',INK='#fff',ROW=46,OKC=o.ok||'#39D98A';
  const text=(str,px,py,font,color,align='left')=>{x.font=font;x.fillStyle=color;x.textAlign=align;x.textBaseline='alphabetic';x.fillText(str,px,py)};
  const width=(str,font)=>{x.font=font;return x.measureText(str).width};
  const fit=(str,font,max)=>{if(width(str,font)<=max)return str;while(str.length>1&&width(str+'…',font)>max)str=str.slice(0,-1);return str+'…'};
  if(!drawCam(x,TW,0,W-TW,H))text(CAMERR?'ไม่มีภาพจากกล้อง':'กำลังเปิดกล้อง…',TW+(W-TW)/2,H/2,'500 26px '+FONT.ui,'#4D5B74','center');
  x.fillStyle=o.bg||'#0C0C10';x.fillRect(0,0,TW,H);
  // what and where
  x.fillStyle=RED;x.fillRect(0,0,TW,94);
  let tx=P;if(LOGO.complete&&LOGO.naturalWidth){const lh=40,lw=lh*LOGO.naturalWidth/LOGO.naturalHeight;x.drawImage(LOGO,P,27,lw,lh);tx=P+lw+12}
  text(fit(cp.name,'700 20px '+FONT.head,TW-tx-P),tx,42,'700 20px '+FONT.head,INK);
  text(`สนาม ${c.field} · ${c.level}${t.round&&t.state!=='idle'?' · รอบ '+t.round:''}`,tx,68,'500 16px '+FONT.ui,'rgba(255,255,255,.92)');
  // who
  let y=94;
  if(tm){text(tm.id,P,y+34,'600 17px '+FONT.num,DIM);text(fit(tm.name,'700 30px '+FONT.head,TW-P*2),P,y+72,'700 30px '+FONT.head,INK);text(fit(tm.school,'500 16px '+FONT.ui,TW-P*2),P,y+100,'500 16px '+FONT.ui,DIM)}
  else text('รอทีมถัดไป',P,y+66,'600 24px '+FONT.ui,DIM);
  y+=120;
  // one row per mission; the row the judge just scored lights up with what was added
  const items=t.live?.items||{},retry=t.live?.pen||0,pop=G.pop;
  const row=(name,val,on,hot,extra,color)=>{
    if(hot){x.fillStyle=color==='#F0B45A'?'rgba(240,180,90,.18)':'rgba(57,217,138,.18)';x.fillRect(0,y,TW,ROW)}
    x.fillStyle='rgba(255,255,255,.1)';x.fillRect(0,y,TW,1);
    const v=val+(hot&&extra?'  '+extra:''),fv='600 19px '+FONT.num;
    text(v,TW-P,y+30,fv,on?color:'#5D6677','right');text(fit(name,'500 18px '+FONT.ui,TW-P*2-width(v,fv)-12),P,y+30,'500 18px '+FONT.ui,on?INK:DIM);y+=ROW};
  cp.missions.forEach(m=>{const n=Math.min(items[m.id]||0,m.max),hot=!!pop&&pop.id===m.id;row(m.short||m.label,n+'/'+m.max,n>0,hot,hot&&pop.value,OKC)});
  row('Retry',String(retry),retry>0,!!pop&&pop.id==='retry','','#F0B45A');
  x.fillStyle='rgba(255,255,255,.1)';x.fillRect(0,y,TW,1);
  // score, then the clock at the foot with the time left running across its top edge
  const CH=84,SH=124,sy=H-CH-SH,ms=Math.min(shownMs(t),lim),late=t.state==='run'&&lim-ms<30000;
  x.fillStyle=o.sbg||'#fff';x.fillRect(0,sy,TW,SH);text('คะแนน',P,sy+32,'600 17px '+FONT.ui,o.slab||'#5D6677');
  const bump=Math.max(0,1-(now-(G.bump||0))/320);
  text(String(Math.round(G.score)),TW-P,sy+SH-20,`600 ${Math.round(78+10*bump)}px ${FONT.num}`,o.sink||'#0C0C10','right');
  x.fillStyle=t.state==='stop'?'#1B1B22':RED;x.fillRect(0,H-CH,TW,CH);
  x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,H-CH,TW,6);x.fillStyle=late?'#FFD166':'#fff';x.fillRect(0,H-CH,TW*(1-ms/lim),6);
  text(t.state==='stop'?'หยุดเวลา':t.state==='run'?'เวลา':'พร้อม',P,H-CH+34,'600 15px '+FONT.ui,'rgba(255,255,255,.85)');
  text(fmtMs(ms),TW-P,H-22,'600 44px '+FONT.num,late?'#FFD166':INK,'right');
}
function drawStage(){
  if(ROLE!=='timer'||!READY||needGate())return;const c=clsOfField(LOCK);if(!c)return;
  CX.setTransform(CV.width/1280,0,0,CV.width/1280,0,0);
  const x=CX,W=1280,H=720,M=40,now=Date.now(),t=timerOf(LOCK),tm=t.team&&team(t.team)||queue(c.id)[0],cp=S.comps[c.comp],lim=limitOf(LOCK);
  const INK='#fff',DIM='#B4C0D4',PANEL='rgba(8,12,22,.9)';
  const text=(str,px,py,font,color,align='left')=>{x.font=font;x.fillStyle=color;x.textAlign=align;x.textBaseline='alphabetic';x.fillText(str,px,py)};
  const width=(str,font)=>{x.font=font;return x.measureText(str).width};
  // slanted panel: the shape television timing graphics are built from
  const slab=(px,py,pw,ph,fill,l=18,r=18)=>{x.fillStyle=fill;x.beginPath();x.moveTo(px+l,py);x.lineTo(px+pw,py);x.lineTo(px+pw-r,py+ph);x.lineTo(px,py+ph);x.closePath();x.fill()};
  const grad=(px,pw,a='#3B6FE8',b='#7A4FE0')=>{const g=x.createLinearGradient(px,0,px+pw,0);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const fit=(str,font,max)=>{if(width(str,font)<=max)return str;while(str.length>1&&width(str+'…',font)>max)str=str.slice(0,-1);return str+'…'};

  // shared by both layouts: the score eases to its new value, and the judge's last tap is kept for a moment
  const target=liveScore(LOCK)??0;if(target!==G.target){G.bump=now;G.target=target}
  G.score+=(target-G.score)*.3;if(Math.abs(target-G.score)<.5)G.score=target;
  if(t.ev&&t.ev.n!==G.evn){
    if(G.evn!==null||t.state==='run'){const e=t.ev,pos=e.pts>0;
      G.pop={at:now,id:e.pts?e.id:'retry',pts:e.pts,label:e.pts?e.label:'Retry',value:e.pts?(pos?'+':'−')+Math.abs(e.pts):'ครั้งที่ '+e.retry,color:pos?'#16A865':e.pts<0?'#5C6880':'#D48A16'}}
    G.evn=t.ev.n;
  }else if(!t.ev)G.evn=0;
  if(G.pop&&now-G.pop.at>2600)G.pop=null;
  // clean picture for a broadcast that adds its own graphics: nothing on top, or only the logo in a corner
  if(GFX==='none'||GFX==='logo'){
    if(!drawCam(x,0,0,W,H))text(CAMERR?'ไม่มีภาพจากกล้อง':'กำลังเปิดกล้อง…',W/2,H/2,'500 26px '+FONT.ui,'#4D5B74','center');
    if(GFX==='logo'&&LOGO.complete&&LOGO.naturalWidth){const lh=64,lw=lh*LOGO.naturalWidth/LOGO.naturalHeight;x.save();x.globalAlpha=.9;x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=12;x.drawImage(LOGO,W-M-lw,M,lw,lh);x.restore()}
    return;
  }
  if(GFX==='tower'){drawTower(x,c,t,tm,cp,lim,now,{});return}
  if(GFX==='royal'){drawTower(x,c,t,tm,cp,lim,now,{head:'#1B2A6B',bg:'#0A1030',sbg:'#F5D06B',sink:'#0A1030',slab:'#5B4A12',ok:'#F5D06B'});return}
  if(BAR[GFX]){drawBar(x,c,t,tm,cp,lim,now,BAR[GFX]);return}
  if(GFX==='cast'){drawCast(x,c,t,tm,cp,lim,now,{top:false,ac:'#2F6BFF'});return}
  if(GFX==='head'){drawCast(x,c,t,tm,cp,lim,now,{top:true,ac:'#12B886'});return}
  if(GFX==='bug'){drawBug(x,c,t,tm,cp,lim,now,{});return}
  if(GFX==='rally'){drawBug(x,c,t,tm,cp,lim,now,{ac:'#FF5A1F',ok:'#FFB36B'});return}
  if(GFX==='amber'){drawCast(x,c,t,tm,cp,lim,now,{top:false,ac:'#FFB020',sbg:'#FFB020',sink:'#14110A',slab:'#5B4A12',ok:'#FFD27A'});return}
  if(GFX==='matrix'){drawTower(x,c,t,tm,cp,lim,now,{head:'#0E9F6E',bg:'#06140F',sbg:'#0E9F6E',sink:'#FFFFFF',slab:'rgba(255,255,255,.85)',ok:'#3EE6A0'});return}
  const LIGHT={ink:'#10151F',dim:'#5B6677',bg:'rgba(255,255,255,.97)',bg2:'rgba(236,240,245,.97)',ac:'#1F5BD6',ok:'#1C8A57',warn:'#B86E05',off:'#B5BDC9',rule:'rgba(16,21,31,.13)'};
  if(GFX==='day'){drawBug(x,c,t,tm,cp,lim,now,{...LIGHT,sbg:'#10151F',sink:'#FFFFFF'});return}
  if(GFX==='studio'){drawCast(x,c,t,tm,cp,lim,now,{...LIGHT,top:false,sbg:'#1F5BD6',sink:'#FFFFFF',slab:'rgba(255,255,255,.88)'});return}
  if(!drawCam(x,0,0,W,H))text(CAMERR?'ไม่มีภาพจากกล้อง':'กำลังเปิดกล้อง…',W/2,H/2,'500 26px '+FONT.ui,'#4D5B74','center');
  // soft shade top and bottom so the graphics read over any picture
  let g=x.createLinearGradient(0,0,0,170);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,170);
  g=x.createLinearGradient(0,H-250,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=g;x.fillRect(0,H-250,W,250);

  // top left: event mark, then where and what
  slab(M,M,74,56,grad(M,74),14,14);
  if(LOGO.complete&&LOGO.naturalWidth){const lh=42,lw=lh*LOGO.naturalWidth/LOGO.naturalHeight;x.drawImage(LOGO,M+37-lw/2,M+28-lh/2,lw,lh)}else text('PT',M+37,M+38,'700 26px '+FONT.head,INK,'center');
  text(cp.name,M+88,M+25,'700 23px '+FONT.head,INK);
  text(`สนาม ${c.field}  ·  ${c.level}${t.round&&t.state!=='idle'?'  ·  รอบ '+t.round:''}`,M+88,M+51,'500 19px '+FONT.ui,DIM);

  // top right: the clock, with the match time running out underneath
  const ms=Math.min(shownMs(t),lim),cw=356,cx=W-M-cw,late=t.state==='run'&&lim-ms<30000;
  slab(cx,M,cw,96,PANEL,22,0);slab(cx,M,30,96,late?'#E5484D':t.state==='stop'?'#E2B748':grad(cx,30),22,22);
  text(t.state==='stop'?'หยุดเวลา':'เวลา',cx+46,M+30,'600 17px '+FONT.ui,t.state==='stop'?'#E2B748':DIM);
  text(fmtMs(ms),W-M-22,M+70,'600 56px '+FONT.num,late?'#FF8A85':INK,'right');
  x.fillStyle='rgba(255,255,255,.16)';x.fillRect(cx+38,M+82,cw-60,5);x.fillStyle=late?'#E5484D':'#7AA2FF';x.fillRect(cx+38,M+82,(cw-60)*(1-ms/lim),5);

  // bottom strip: team | each mission as it stands | retries | score
  const by=H-M-104,bh=104,items=t.live?.items||{},retry=t.live?.pen||0;
  const scW=210,rtW=118,scX=W-M-scW,rtX=scX-rtW+18;
  // missions, measured first so the team block can take what is left
  const fl='600 15px '+FONT.ui,PIP=20,GAP=6;
  const cols=cp.missions.map(m=>({m,name:m.short||m.label,w:Math.max(width(m.short||m.label,fl),m.max*(PIP+GAP)-GAP)+30}));
  let misW=cols.reduce((a,k)=>a+k.w,0)+16,misX=rtX-misW+18;
  const teamW=Math.max(300,misX-M+18);
  slab(M,by,teamW,bh,PANEL,0,18);x.fillStyle='#E2B748';x.fillRect(M,by,8,bh);
  if(tm){
    const fi='600 22px '+FONT.num,fn='700 36px '+FONT.head,iw=width(tm.id,fi)+26;
    x.fillStyle='rgba(255,255,255,.13)';x.fillRect(M+28,by+18,iw,38);text(tm.id,M+41,by+46,fi,INK);
    text(fit(tm.name,fn,teamW-iw-90),M+28+iw+16,by+49,fn,INK);
    text(fit(tm.school,'500 20px '+FONT.ui,teamW-80),M+28,by+84,'500 20px '+FONT.ui,DIM);
  }else text('รอทีมถัดไป',M+28,by+62,'600 28px '+FONT.ui,DIM);
  slab(misX,by,misW,bh,'rgba(16,22,36,.92)',18,18);
  let px=misX+30;
  cols.forEach(k=>{
    const n=Math.min(items[k.m.id]||0,k.m.max),full=n>=k.m.max;
    text(k.name,px,by+38,fl,full?'#7EE0AE':DIM);
    for(let q=0;q<k.m.max;q++){const on=q<n,qx=px+q*(PIP+GAP),qy=by+56;
      if(on){x.fillStyle='#2BBF7F';x.fillRect(qx,qy,PIP,PIP)}else{x.strokeStyle='rgba(255,255,255,.34)';x.lineWidth=2;x.strokeRect(qx+1,qy+1,PIP-2,PIP-2)}}
    px+=k.w;
  });
  slab(rtX,by,rtW,bh,PANEL,18,18);
  text('RETRY',rtX+rtW/2,by+38,'600 15px '+FONT.ui,retry?'#F0B45A':DIM,'center');
  text(String(retry),rtX+rtW/2,by+82,'600 36px '+FONT.num,retry?'#F0B45A':INK,'center');
  slab(scX,by,scW,bh,grad(scX,scW),18,0);
  text('คะแนน',scX+34,by+34,'600 17px '+FONT.ui,'rgba(255,255,255,.86)');
  const bump=Math.max(0,1-(now-(G.bump||0))/320),fs=Math.round(66+10*bump);
  text(String(Math.round(G.score)),W-M-22,by+90,`600 ${fs}px ${FONT.num}`,INK,'right');

  // each tap from the judge wipes in above the score, holds, then fades
  if(G.pop){
    const age=now-G.pop.at;
    {const fa='600 26px '+FONT.ui,fv='700 30px '+FONT.num,lw=width(G.pop.label,fa)+52,vw=width(G.pop.value,fv)+44,inn=Math.min(1,age/260),e=1-Math.pow(1-inn,3),out=age>2200?(2600-age)/400:1,dx=(1-e)*90,ph=58,py=by-ph-12,rx=W-M;
      x.globalAlpha=Math.max(0,out)*inn;
      slab(rx-vw-lw+18+dx,py,lw,ph,PANEL,18,18);text(G.pop.label,rx-vw-lw+18+dx+30,py+38,fa,INK);
      slab(rx-vw+dx,py,vw,ph,G.pop.color,18,0);text(G.pop.value,rx-20+dx,py+40,fv,INK,'right');
      x.globalAlpha=1}
  }
}

/* Where clips go: a folder the laptop picked once (for example one that Google Drive keeps in step), else Downloads. */
let DIR=null,DIRSTATE='none',DIRASKED=false,SAVED='';
const kv=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open('ptarena',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');o.onerror=()=>no(o.error);
  o.onsuccess=()=>{const db=o.result,tx=db.transaction('kv',mode),rq=fn(tx.objectStore('kv'));tx.oncomplete=()=>{db.close();ok(rq.result)};tx.onerror=()=>{db.close();no(tx.error)}}});
async function dirLoad(){
  try{DIR=await kv('readonly',st=>st.get('dir'))||null;if(DIR)DIRSTATE=await DIR.queryPermission({mode:'readwrite'})==='granted'?'ok':'ask'}catch(e){DIR=null}
  if(DIR&&S.ui.view==='timer')render();
}
// the browser forgets its permission when the page is reopened; one click on the remembered folder gives it back
async function dirPick(fresh){
  try{
    if(DIR&&!fresh){if(await DIR.requestPermission({mode:'readwrite'})==='granted')DIRSTATE='ok'}
    else{DIR=await showDirectoryPicker({mode:'readwrite'});DIRSTATE='ok';await kv('readwrite',st=>st.put(DIR,'dir'))}
  }catch(e){if(e.name!=='AbortError')toast('เลือกโฟลเดอร์ไม่ได้ ลองใช้ Chrome หรือ Edge')}
  if(S.ui.view==='timer')render();
}
async function saveClip(blob,name){
  if(DIR&&DIRSTATE==='ok'){
    try{const h=await DIR.getFileHandle(name,{create:true}),w=await h.createWritable();await w.write(blob);await w.close();SAVED=DIR.name+' / '+name;return}
    catch(e){DIRSTATE='ask'}
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();SAVED='Downloads / '+name;
}
/* Clips to Google Drive: after a run the clip is saved on this laptop as before, and a copy is sent in pieces to a small
   script on the owner's Google account (tools/drive_upload.gs). Clips wait in this browser until they have gone up. */
const UPCHUNK=8*1024*1024,clipLink=id=>`https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
let UPQ=[],UPBUSY=false,UPERR='',UPWAIT=5000,UPFAIL=[];
const UPTRIES=8;   // a clip that keeps failing is set aside so the ones behind it still go up; its original stays on this laptop
const upText=()=>(UPQ.length?`ไดรฟ์: รออัปโหลด ${UPQ.length} คลิป${UPERR?' · อัปโหลดไม่สำเร็จ จะลองใหม่เอง ('+UPERR+')':''}`:'ไดรฟ์: อัปโหลดครบแล้ว')+(UPFAIL.length?` · อัปโหลดไม่ได้ ${UPFAIL.length} คลิป (${UPFAIL.join(', ')}) คลิปยังอยู่ในเครื่องนี้`:'');
const upShow=msg=>{const el=$('#upst');if(el)el.textContent=msg||upText()};
const drivePost=body=>fetch(S.drive.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:S.drive.key,...body})}).then(r=>r.json());
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(r.error);r.readAsDataURL(blob)});
async function upLoad(){try{UPQ=((await kv('readonly',st=>st.getAll(IDBKeyRange.bound('up:','up:￿'))))||[]).filter(x=>x&&x.blob&&x.key).sort((a,b)=>a.key<b.key?-1:1)}catch(e){}upShow();upRun()}
function upAdd(blob,name,runId){
  if(!S.drive?.url||!blob.size)return;
  // the storage key carries the time, so a run played again in the same minute does not replace the first clip
  const it={key:'up:'+Date.now().toString(36)+':'+name,blob,name,runId,venue:S.venue,field:LOCK,tries:0};UPQ.push(it);
  kv('readwrite',st=>st.put(it,it.key)).catch(()=>{});upShow();upRun();
}
async function upOne(it){
  const type=it.blob.type.split(';')[0]||'video/webm',total=it.blob.size,folder=VENUES.find(v=>v[0]===it.venue)?.[1]||it.venue;
  const st=await drivePost({op:'start',name:`สนาม${it.field}_${it.name}`,size:total,type,folder});if(!st.ok)throw new Error(st.error);
  if(st.done)return st.id;   // already in Drive from an earlier try whose reply was lost
  for(let at=0;at<total;at+=UPCHUNK){
    const r=await drivePost({op:'chunk',session:st.session,start:at,total,type,data:await b64(it.blob.slice(at,at+UPCHUNK))});if(!r.ok)throw new Error(r.error);
    upShow(`ไดรฟ์: กำลังอัปโหลด ${it.name} · ${Math.round(Math.min(at+UPCHUNK,total)/total*100)}%${UPQ.length>1?` · รออีก ${UPQ.length-1}`:''}`);
    if(r.done)return r.id;
  }
  throw new Error('อัปโหลดแล้ว แต่ไดรฟ์ไม่ตอบกลับ');
}
// one clip at a time; a clip that fails is sent again from its start, waiting longer each time
// two timer tabs on one laptop share the queue: a browser lock lets only one of them send
async function upRun(){
  if(UPBUSY||!UPQ.length||!S.drive?.url||!navigator.onLine)return;UPBUSY=true;
  const step=async()=>{
    const it=UPQ[0],drop=async()=>{UPQ.shift();await kv('readwrite',st=>st.delete(it.key)).catch(()=>{})};
    try{
      const id=await upOne(it);await drop();
      if(it.runId&&it.venue===S.venue){S.clips={...S.clips,[it.runId]:id};save()}
      UPERR='';UPWAIT=5000;
    }catch(e){
      UPERR=String(e.message||e).slice(0,120);UPWAIT=Math.min(UPWAIT*2,120000);
      if(++it.tries>=UPTRIES){UPFAIL.push(it.name);await drop();UPERR=''}else kv('readwrite',st=>st.put(it,it.key)).catch(()=>{});
    }
  };
  try{if(navigator.locks)await navigator.locks.request('ptarena-upload',{ifAvailable:true},l=>l?step():null);else await step()}catch(e){}
  UPBUSY=false;upShow();if(UPQ.length)setTimeout(upRun,UPERR?UPWAIT:300);
}
window.addEventListener('online',upRun);
// also picks the queue up again after a wait, and once the Drive link arrives from the database
setInterval(()=>{if(UPQ.length&&!UPBUSY)upRun()},30000);
/* Phone as a camera: #cam-A runs in the phone's browser (iPhone or Android, no app) and sends its camera straight to the
   timer laptop of field A over the local network (WebRTC). The two pages swap a short note through the database
   (or, in sample mode, between two tabs of one browser) to find each other. */
const RTC_CFG={iceServers:[{urls:'stun:stun.l.google.com:19302'}]};
const rtcBus=(()=>{let bc=null;try{bc=new BroadcastChannel('ptarena-rtc')}catch(e){}
  return{send:(f,d)=>bc?.postMessage({...d,field:f}),watch:(f,cb)=>{const h=e=>{if(e.data?.field===f)cb(e.data)};bc?.addEventListener('message',h);return()=>bc?.removeEventListener('message',h)}}})();
const rtcSend=(f,d)=>CLOUD?window.PT_BACKEND?.rtcSend(f,d):rtcBus.send(f,d);
const rtcWatch=(f,cb)=>CLOUD?window.PT_BACKEND?.rtcWatch(f,cb):rtcBus.watch(f,cb);
const iceDone=pc=>new Promise(ok=>{if(pc.iceGatheringState==='complete')return ok();const t=setTimeout(ok,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);ok()}})});

// is this camera link one the desk has made? With no signal it stays undecided and is asked again
async function camKeyLook(){
  if(ROLE!=='cam'||!CAMKEY||CAMKEYOK!==null)return;
  const key=CAMKEY;let ok=null;
  try{ok=CLOUD?await window.PT_BACKEND.camLinkOk(openCh(LOCK,key)):JSON.parse(localStorage.getItem(CAMLINK_KEY)||'{}')[LOCK]===key}catch(e){}
  if(key!==CAMKEY)return;
  if(ok===null){setTimeout(camKeyLook,4000);return}
  if(!ok&&CAMP.stream)camStop();
  CAMKEYOK=ok;if(!ok)render();
}
const CAMLINK_KEY='ptarena:camlinks',newCamKey=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(b=>(b%36).toString(36)).join('');
// the keys of the field camera links, made once by the desk on the live computer and kept for staff only
async function camLinks(){
  if(CLOUD)return window.PT_BACKEND.camLinks(FIELDCAMS,newCamKey,openCh);
  const k=JSON.parse(localStorage.getItem(CAMLINK_KEY)||'{}');FIELDCAMS.forEach(c=>k[c]=k[c]||newCamKey());localStorage.setItem(CAMLINK_KEY,JSON.stringify(k));return k;
}

// laptop side
let PHONERTT=0,PHONE=null,PHONEPC=null,PHONESID='',RTCUN=null,PHONEMT=null,PHONELAG=500;   // PHONELAG: how far the phone picture is behind, in ms
// The official time comes from the clicker and is never changed here. Only the clock drawn on the picture is held back
// by the picture's delay, so in the clip the digits and the robot line up.
const usingPhone=()=>CAMID==='phone'&&!!PHONE;
function shownMs(t){
  if(!usingPhone()||!t.startAt||t.state==='idle')return tElapsed(t);
  const raw=(t.state==='run'?tElapsed(t):nowS()-t.startAt)-PHONELAG;
  return Math.max(0,t.state==='run'?raw:Math.min(raw,t.ms||0));
}
function phoneListen(){
  if(ROLE!=='timer'||!LOCK||RTCUN)return;
  RTCUN=rtcWatch(LOCK,d=>{
    if(d&&d.bye&&d.bye===PHONESID){try{PHONEPC?.close()}catch(e){}PHONEPC=null;PHONE=null;if(CAMID==='phone'){CAM=null;VID=null;CAMREAL=''}if(S.ui.view==='timer')render();return}
    if(d&&d.offer&&d.sid&&d.sid!==PHONESID&&Date.now()-(d.t||0)<120000)phoneAnswer(d).catch(()=>{});
  })||null;
}
async function phoneAnswer(d){
  PHONESID=d.sid;try{PHONEPC?.close()}catch(e){}
  const pc=new RTCPeerConnection(RTC_CFG);PHONEPC=pc;
  pc.ontrack=e=>{if(pc!==PHONEPC)return;try{e.receiver.jitterBufferTarget=400}catch(x){}try{e.receiver.playoutDelayHint=0.4}catch(x){}PHONE=e.streams[0]||new MediaStream([e.track]);if(CAMID!=='phone')toast('กล้องมือถือต่อแล้ว สลับไปใช้ภาพจากมือถือ');CAMID='phone';camOn()};
  pc.onconnectionstatechange=()=>{if(pc!==PHONEPC)return;if(pc.connectionState==='failed'||pc.connectionState==='closed'){PHONE=null;if(CAMID==='phone'){CAM=null;VID=null;CAMREAL=''}if(S.ui.view==='timer')render()}};
  await pc.setRemoteDescription({type:'offer',sdp:d.offer});
  await pc.setLocalDescription(await pc.createAnswer());await iceDone(pc);
  rtcSend(LOCK,{answer:pc.localDescription.sdp,asid:d.sid});
}
// reads what actually arrives from the phone, so the line under the picture says what it really delivers
function phoneMeter(){
  clearInterval(PHONEMT);let last=null;
  PHONEMT=setInterval(async()=>{
    if(CAMID!=='phone'||!PHONEPC){clearInterval(PHONEMT);return}
    try{const st=await PHONEPC.getStats();st.forEach(r=>{if(r.type==='candidate-pair'&&r.nominated&&r.currentRoundTripTime)PHONERTT=r.currentRoundTripTime*1000});st.forEach(r=>{
      if(r.type!=='inbound-rtp'||r.kind!=='video'||!r.frameWidth)return;
      const d=last&&r.timestamp>last.timestamp?(r.timestamp-last.timestamp)/1000:0,mbps=d?((r.bytesReceived-last.bytesReceived)*8/d/1e6):0;
      const got=d?(r.packetsReceived-last.packetsReceived):0,lost=d?Math.max(0,(r.packetsLost||0)-(last.packetsLost||0)):0,lossPct=got+lost?lost/(got+lost)*100:0;
      const freezes=d?(r.freezeCount||0)-(last.freezeCount||0):0;
      const buf=d&&r.jitterBufferEmittedCount>last.jitterBufferEmittedCount?(r.jitterBufferDelay-last.jitterBufferDelay)/(r.jitterBufferEmittedCount-last.jitterBufferEmittedCount):0;
      if(buf)PHONELAG=Math.round(Math.min(3000,buf*1000+(PHONERTT||0)/2+60));
      CAMREAL=`${r.frameWidth} × ${r.frameHeight} · ${Math.round(r.framesPerSecond||0)} fps · ${mbps.toFixed(1)} Mbps · ดีเลย์ ${(PHONELAG/1000).toFixed(2)} วิ · ภาพหาย ${lossPct.toFixed(1)}%${freezes>0?' · ค้าง '+freezes+' ครั้ง':''} (มือถือ)`;
      last=r;
    })}catch(e){}
    const el=$('#camreal');if(el)el.textContent='กล้องส่งภาพมา '+CAMREAL;
  },2000);
}
/* Walking cameras for the stream: each phone opens its own link (#cam-ROAM, #cam-ROAM2 .. #cam-ROAM4, the same camera page
   as a field, same handshake), and OBS shows #rx-ROAM as one Browser Source in the walking-camera scene. That page holds
   every phone that sends and shows one: the one the desk picked, or the first that is sending. The others stay linked,
   silent, and are asked to send small, so a switch is instant and the Wi-Fi carries one full picture, not four.
   While no phone sends the page is see-through, so whatever sits under it in the scene shows.
   The desk and this page talk through one more note (ROAMCTL): the desk writes pick, this page writes live and shown. */
const RX={on:{},un:null,pick:ROAM};
const rxVideo=ch=>{const id='rxv-'+ch;let v=document.getElementById(id);if(!v){v=document.createElement('video');v.id=id;v.className='rxv';v.playsInline=true;v.autoplay=true;v.hidden=true;document.body.append(v)}return v};
const rxChs=()=>LOCK===LED?[LED]:ROAMS;
const rxLive=()=>rxChs().filter(c=>RX.on[c]?.live);
const rxShown=()=>{const l=rxLive();return l.includes(RX.pick)?RX.pick:l[0]||''};
function rxApply(){
  const shown=rxShown();
  // the LED page stays silent: a page nobody has clicked may not play sound, and the hall has its own speakers
  rxChs().forEach(c=>{const v=rxVideo(c),on=c===shown,o=RX.on[c];v.hidden=!on;v.muted=!on||c===LED;if(on)v.play().catch(()=>{});
    if(o?.live&&o.low!==!on){o.low=!on;rtcSend(c,{low:!on,lsid:o.sid})}});
  if(LOCK===LED)ledWait(!shown);else rtcSend(ROAMCTL,{live:rxLive(),shown,t:Date.now()});
}
// the LED page: black with one line for the crew until the picture arrives, then nothing but the picture
function ledWait(on){let w=$('#ledwait');if(!w){w=document.createElement('div');w.id='ledwait';w.innerHTML='<b>รอภาพจากเครื่องไลฟ์</b><span>กด F เต็มจอ</span>';document.body.append(w)}w.hidden=!on}
async function ledAwake(){if(ROLE==='rx'&&LOCK===LED&&document.visibilityState==='visible')try{await navigator.wakeLock?.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',ledAwake);
const ledFull=()=>{if(ROLE!=='rx'||LOCK!==LED||needGate())return;if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})};
document.addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat)ledFull()});
document.addEventListener('dblclick',ledFull);
function rxDrop(ch){const o=RX.on[ch];if(!o)return;try{o.pc?.close()}catch(e){}o.pc=null;o.live=false;rxApply()}
function vRx(){
  if(!RX.un){
    const uns=rxChs().map(ch=>rtcWatch(ch,d=>{const o=RX.on[ch]||(RX.on[ch]={});
      if(d&&d.bye&&d.bye===o.sid)return rxDrop(ch);
      if(d&&d.offer&&d.sid&&d.sid!==o.sid&&Date.now()-(d.t||0)<120000)rxAnswer(ch,d).catch(()=>{});
    }));
    if(LOCK===LED){RX.un=uns;ledWait(true);ptScreens.page('led');ledAwake();rxVideo(LED);return''}
    uns.push(rtcWatch(ROAMCTL,d=>{if(d&&isRoam(d.pick)&&d.pick!==RX.pick){RX.pick=d.pick;rxApply()}}));
    // the desk reads this to know the page is alive and which phones are linked
    setInterval(()=>rtcSend(ROAMCTL,{live:rxLive(),shown:rxShown(),t:Date.now()}),30000);
    RX.un=uns;
  }
  rxChs().forEach(rxVideo);return'';
}
async function rxAnswer(ch,d){
  const o=RX.on[ch];o.sid=d.sid;try{o.pc?.close()}catch(e){}
  const pc=new RTCPeerConnection(RTC_CFG);o.pc=pc;o.live=false;o.low=undefined;
  pc.ontrack=e=>{if(pc!==o.pc)return;
    // a short buffer: the walking camera has no clock to line up with, so it can be close to live
    try{e.receiver.jitterBufferTarget=120}catch(x){}
    rxVideo(ch).srcObject=e.streams[0]||new MediaStream([e.track])};
  // a phone counts as linked only once its picture can really flow
  pc.onconnectionstatechange=()=>{if(pc!==o.pc)return;const cs=pc.connectionState,live=cs==='connected'?true:cs==='failed'||cs==='closed'?false:o.live;if(live!==o.live){o.live=live;rxApply()}};
  await pc.setRemoteDescription({type:'offer',sdp:d.offer});
  await pc.setLocalDescription(await pc.createAnswer());await iceDone(pc);
  rtcSend(ch,{answer:pc.localDescription.sdp,asid:d.sid});
}
// phone side
// size choices for the phone, with the most the encoder may send for each (times 1.5 at 60 fps); a home or venue router carries this easily
const CAM_RES={480:[854,480,4000000],720:[1280,720,10000000],1080:[1920,1080,16000000]};
const camCap=()=>(isFieldCam(LOCK)?{480:1500000,720:4000000,1080:6500000}[CAMP.res]:CAM_RES[CAMP.res][2])*(CAMP.fps>30?1.5:1);
const CAM_SHAPE={land:'แนวนอน',port:'แนวตั้ง',auto:'ตามการหมุนเครื่อง'};
const CAMP={asks:0,mic:null,full:false,shape:CAM_SHAPE[keep('ptarena:camshape')]?keep('ptarena:camshape'):'land',locked:false,mode:keep('ptarena:camkeep')==='sharp'?'sharp':'smooth',net:'',wide:keep('ptarena:camwide')==='on',can4k:false,res:CAM_RES[keep('ptarena:camres')]?+keep('ptarena:camres'):1080,stream:null,pc:null,sid:'',state:'idle',fps:keep('ptarena:camwide')==='on'?30:60,facing:'environment',dev:'',devs:[],adj:{},real:'',tries:[],wake:null,un:null,err:''};
// the sending side for the LED wall: a computer with OBS, so none of the phone's knobs
const ledCam=async()=>{const find=async()=>(await navigator.mediaDevices.enumerateDevices()).find(d=>d.kind==='videoinput'&&/obs/i.test(d.label));
  let d=await find();if(!d){(await navigator.mediaDevices.getUserMedia({video:true})).getTracks().forEach(t=>t.stop());d=await find()}
  if(!d)throw Object.assign(new Error(),{name:'noobs'});return d.deviceId};
function vLedCam(){
  if(!CAMP.led){CAMP.led=true;Object.assign(CAMP,{res:1080,fps:30,shape:'land'})}
  const st={idle:['','ยังไม่ได้ส่งภาพ'],wait:['warn',camWait()],on:['ok',camOnTxt()],lost:['bad','หลุด กำลังต่อใหม่…']}[CAMP.state];
  return`<div class="campg">
    <div class="row between"><b>ส่งภาพ OBS ขึ้นจอ LED</b><span class="pill ${st[0]}" id="camst">${st[1]}</span></div>
    <div class="campv"><video id="campv" playsinline muted autoplay></video>${CAMP.stream?'':'<span>กด เริ่มส่งภาพ</span>'}</div>
    <div class="small" id="camnet">${esc(CAMP.net)}</div>
    ${CAMP.err?`<div class="callout bad"><div><b>${CAMP.err==='noobs'?'ไม่เจอกล้องเสมือนของ OBS':`เปิดกล้องไม่ได้ (${esc(CAMP.err)})`}</b></div><ol style="margin:6px 0 0;padding-left:20px">${CAMP.err==='noobs'?'<li>เปิด OBS แล้วกด เริ่มกล้องเสมือน</li><li>ปิดเบราว์เซอร์แล้วเปิดใหม่</li>':'<li>กดอนุญาตให้เว็บนี้ใช้กล้อง</li><li>ปิดแอปอื่นที่ใช้กล้องเสมือนอยู่</li>'}<li>กด เริ่มส่งภาพ อีกครั้ง</li></ol></div>`:''}
    <button class="btn ${CAMP.stream?'':'pri'} big" data-act="camgo">${CAMP.stream?'■ หยุดส่งภาพ':'▶ เริ่มส่งภาพ'}</button>
    <p class="small muted" style="margin:0">กด เริ่มกล้องเสมือน ใน OBS ก่อน · ใช้เน็ตวงเดียวกับเครื่อง LED · เปิดหน้านี้ค้างไว้</p></div>`;
}
function vCam(){
  if(LOCK===LED)return vLedCam();
  // the size must not change on the way: the picture goes on to YouTube untouched. 1080p unless this phone chose another
  if(isFieldCam(LOCK)&&!CAMP.field){CAMP.field=true;Object.assign(CAMP,{res:+keep('ptarena:fieldres')||1080,fps:30,shape:'land'})}
  const st={idle:['','ยังไม่ได้ส่งภาพ'],wait:['warn',camWait()],on:['ok',camOnTxt()],lost:['bad','หลุด กำลังต่อใหม่…']}[CAMP.state];
  return`<div class="campg">
    <div class="row between"><b>${isRoam(LOCK)?'กล้องเดิน '+roamNo(LOCK)+' · ห้องส่ง':isFieldCam(LOCK)?'ไลฟ์ '+LOCK+' · '+esc(WATCH_CHS.find(c=>c.id===LOCK).name):'กล้อง · สนาม '+esc(LOCK)}</b><span class="pill ${st[0]}" id="camst">${st[1]}</span></div>
    ${CAMP.shape!=='auto'&&camPortrait()!==(CAMP.shape==='port')?`<div class="callout warn camrot"><b>หมุนมือถือเป็น${CAM_SHAPE[CAMP.shape]}</b><div class="small">ตั้งทิศภาพไว้เป็น${CAM_SHAPE[CAMP.shape]} ${camDims(CAMP.res).join(' × ')} ถือให้ตรงทิศ แล้วเปิดล็อกหมุนจอ</div></div>`:''}
    <div class="campv"><video id="campv" playsinline muted autoplay></video>${CAMP.stream?'':'<span>กด เริ่มส่งภาพ</span>'}
      ${CAMP.full?`<div class="camfbar"><span class="pill ${{idle:'',wait:'warn',on:'ok',lost:'bad'}[CAMP.state]}">${{idle:'ยังไม่ได้ส่งภาพ',wait:isRoam(LOCK)||isFieldCam(LOCK)?'รอห้องส่ง':'รอจุดจับเวลา',on:camOnTxt(),lost:'หลุด กำลังต่อใหม่…'}[CAMP.state]}</span>${CAMP.locked?'<span class="pill ok">🔒</span>':''}<span class="camfnet" id="camfnet">${esc(CAMP.net)}</span><button class="btn" data-act="camfull">ย่อ</button></div>`:''}</div>
    <div class="small" id="camnet">${esc(CAMP.net)}</div>
    <div class="small muted" id="camgot">${CAMP.real?'ภาพที่ได้ '+esc(CAMP.real):(isRoam(LOCK)||isFieldCam(LOCK)?'ภาพจะขึ้นที่ห้องส่ง ไม่ต้องโหลดแอป':'ภาพจะขึ้นที่จุดจับเวลาของสนามนี้ ไม่ต้องโหลดแอป')}</div>
    ${CAMP.tries.length?`<div class="small muted">ลองปรับกล้อง: ${CAMP.tries.map(esc).join(' · ')}</div>`:''}
    ${CAMP.err?`<div class="callout bad"><div><b>เปิดกล้องไม่ได้ (${esc(CAMP.err)})</b></div><ol style="margin:6px 0 0;padding-left:20px"><li>กดอนุญาตให้เว็บนี้ใช้กล้อง</li><li>iPhone: ตั้งค่า → Safari → กล้อง → อนุญาต</li><li>ปิดแอปอื่นที่ใช้กล้องอยู่ แล้วกดเริ่มใหม่</li></ol></div>`:''}
    ${CAMP.locked?`<div class="callout ok camlocked"><b>🔒 ล็อกกล้องอยู่</b><div class="small">หมุนเครื่องได้ ภาพไม่เปลี่ยน · กดค้าง 2 วิ เพื่อปลดล็อก</div></div><button class="btn big" data-act="camfull">⛶ เต็มจอ</button><button class="btn big" id="camunlock">กดค้างเพื่อปลดล็อก</button>`:`
    ${CAMP.devs.length>1?`<label class="tset" style="color:var(--muted)"><span>เลนส์ (มุมกว้าง / ปกติ / ซูม)</span><select id="camlens">${CAMP.devs.map((d,n)=>`<option value="${esc(d.deviceId)}" ${d.deviceId===CAMP.dev?'selected':''}>${esc(lensName(d.label,n))}</option>`).join('')}</select></label>`:''}
    ${Object.keys(CAMP.adj).length?`<div class="row camctl">${Object.entries(CAMP.adj).map(([k,a])=>`<label class="tset" style="color:var(--muted)"><span>${CAM_ADJ[k]} <b data-camadjv="${k}">${camAdjShow(a.val)}</b></span><input type="range" data-camadj="${k}" min="${a.min}" max="${a.max}" step="${a.step}" value="${a.val}"></label>`).join('')}${Object.keys(CAMP.adj).some(k=>CAM_ADJ_MODE[k])?'<button class="btn" data-act="camauto" title="โฟกัส แสง สี กลับเป็นอัตโนมัติ">อัตโนมัติ</button>':''}</div>`:CAMP.stream?'<div class="small muted">กล้องนี้ปรับจากเว็บไม่ได้ · เลือกเลนส์แทน หรือใช้แอปของกล้อง</div>':''}
    <div class="row camctl"><label class="tset"><span>ทิศภาพ</span><select id="camshape">${Object.entries(CAM_SHAPE).map(([k,v])=>`<option value="${k}" ${k===CAMP.shape?'selected':''}>${k==='auto'?v:v+' '+(()=>{const [a,b]=CAM_RES[CAMP.res];return k==='port'?b+'×'+a:a+'×'+b})()}</option>`).join('')}</select></label><label class="tset"><span>ความชัด</span><select id="camres">${Object.keys(CAM_RES).map(r=>`<option value="${r}" ${+r===CAMP.res?'selected':''}>${r}p</option>`).join('')}</select></label><label class="tset"><span>เน้น</span><select id="cammode"><option value="smooth" ${CAMP.mode==='smooth'?'selected':''}>ลื่น</option><option value="sharp" ${CAMP.mode==='sharp'?'selected':''}>คม</option></select></label><label class="tset"><span>ความลื่น</span><select id="camfps">${[30,60].map(f=>`<option value="${f}" ${f===CAMP.fps?'selected':''}>${f} fps</option>`).join('')}</select></label>
      ${CAMP.stream&&CAMP.can4k&&camWideOk()&&!camWantPort()?`<button class="btn camwide" data-act="camwide" aria-pressed="${CAMP.wide}" title="เปิดกล้องที่ 4K แล้วย่อก่อนส่ง">${CAMP.wide?'✓ ':''}มุมกว้างสุด</button>`:''}<button class="btn" data-act="camflip">สลับกล้องหน้า/หลัง</button><button class="btn" data-act="camrot" data-d="l" title="หมุนภาพซ้าย 90°">⟲</button><button class="btn" data-act="camrot" data-d="r" title="หมุนภาพขวา 90°">⟳</button><button class="btn" data-act="camflipimg" title="กลับด้านภาพ">⇋</button><button class="btn" data-act="camfull">⛶ เต็มจอ</button></div>
    <button class="btn ${CAMP.stream?'':'pri'} big" data-act="camgo">${CAMP.stream?'■ หยุดส่งภาพ':'▶ เริ่มส่งภาพ'}</button>
    ${CAMP.stream?`<button class="btn big" data-act="camlock">🔒 ล็อกกล้อง</button>`:''}`}
    <p class="small muted camtip" style="margin:0">ต่อ Wi‑Fi เดียวกับ${isFieldCam(LOCK)?'เครื่องไลฟ์':'จุดจับเวลา'} · วางมือถือให้นิ่ง · เสียบชาร์จ · เปิดหน้านี้ค้างไว้</p></div>`;
}
function camAfter(){const pv=$('#campv');if(pv){const r=+(CTRL[LOCK]?.turn?.rot??CAMP.rotSeen??0),fl=(CTRL[LOCK]?.turn?.flip??CAMP.flipSeen)==='on';pv.style.transform=`rotate(${r}deg)${fl?' scaleX(-1)':''}`}const v=$('#campv');if(v&&CAMP.stream&&v.srcObject!==CAMP.stream){v.srcObject=CAMP.stream;v.play().catch(()=>{})}}
const camWait=()=>LOCK===LED?'รอเครื่อง LED':isRoam(LOCK)||isFieldCam(LOCK)?'รอห้องส่ง':'รอจุดจับเวลาสนาม '+LOCK;
// a walking phone the desk has not picked keeps sending, but small, and says so
const camOnTxt=()=>isRoam(LOCK)&&CAMP.low?'ส่งภาพอยู่ · สำรอง':'● ส่งภาพอยู่';
function camStatus(){const el=$('#camst');if(!el||CAMP.full)return render();const st={idle:['','ยังไม่ได้ส่งภาพ'],wait:['warn',camWait()],on:['ok',camOnTxt()],lost:['bad','หลุด กำลังต่อใหม่…']}[CAMP.state];el.className='pill '+st[0];el.textContent=st[1]}
// lens names as phones report them, in plain words; unknown names are shown as they are
function lensName(label,n){
  const l=(label||'').toLowerCase();
  if(/ultra ?wide|อัลตร้า/.test(l))return'มุมกว้างพิเศษ (0.5×) · '+label;
  if(/tele/.test(l))return'ซูม (เทเล) · '+label;
  if(/front|user|หน้า/.test(l))return'กล้องหน้า · '+label;
  if(/triple|dual/.test(l))return'หลายเลนส์ (สลับเองตามซูม) · '+label;
  return label||'กล้อง '+(n+1);
}
// opens the camera; for 60 fps it asks firmly first at 1080p, then at 720p, before settling for 30
// Opens the camera, then, for 60 fps, asks the open camera to change: some phone browsers refuse a frame rate
// demanded at opening but accept it as a change afterwards. Every try and its answer is kept for the screen.
// width and height for a size, turned to the chosen shape
const camWantPort=()=>CAMP.shape==='port'||(CAMP.shape==='auto'&&camPortrait());
const camDims=r=>{const [a,b]=CAM_RES[r];return camWantPort()?[b,a]:[a,b]};
// the camera's own knobs shown under the preview, when the camera offers them
const CAM_ADJ={zoom:'ซูม',pan:'ซ้าย-ขวา',tilt:'ขึ้น-ลง',brightness:'สว่าง',contrast:'คอนทราสต์',saturation:'สีสด',sharpness:'คม',exposureCompensation:'ชดเชยแสง',focusDistance:'โฟกัส',exposureTime:'แสง',colorTemperature:'โทนสี'};
const CAM_ADJ_MODE={focusDistance:'focusMode',exposureTime:'exposureMode',colorTemperature:'whiteBalanceMode'};
const camAdjShow=v=>String(+(+v).toFixed(2));
// Some webcams narrow the view below 4K. "Widest view" opens a computer's webcam at 4K and shrinks the picture to the
// chosen size before sending. Not for phones, nor for field cameras, whose picture goes to YouTube untouched.
const CAM_4K=[3840,2160],camWideOk=()=>LOCK!==LED&&!isFieldCam(LOCK)&&!/android|iphone|ipad/i.test(navigator.userAgent);
const camWideOn=()=>CAMP.wide&&camWideOk()&&!camWantPort();
const camSetWide=on=>{CAMP.wide=on;keep('ptarena:camwide',on?'on':'off');if(on)CAMP.fps=30};
async function camOpen(){
  if(CAMP.wide&&CAMP.fps>30)camSetWide(false);   // 4K comes at 30 fps: choosing 60 means leaving the widest view
  if(!camWideOn())return camOpenAt(camDims(CAMP.res));
  let st=null;try{st=await camOpenAt(CAM_4K)}catch(e){}
  if((st?.getVideoTracks()[0].getSettings().width||0)>=CAM_4K[0])return st;
  st?.getTracks().forEach(t=>t.stop());camSetWide(false);toast('กล้องนี้เปิดมุมกว้างสุดไม่ได้ · กลับเป็นแบบเดิมแล้ว');
  return camOpenAt(camDims(CAMP.res));
}
async function camOpenAt([w,h]){
  const pick=CAMP.dev?{deviceId:{exact:CAMP.dev}}:{facingMode:{ideal:CAMP.facing}};
  const v={...pick,width:{ideal:w},height:{ideal:h},aspectRatio:{ideal:w/h},frameRate:{ideal:CAMP.fps}};
  // a computer browser hands over zoom and pan only when asked for them at opening; a camera or browser that refuses is opened without
  let st;try{st=await navigator.mediaDevices.getUserMedia({video:{...v,pan:true,tilt:true,zoom:true},audio:false})}catch(e){st=await navigator.mediaDevices.getUserMedia({video:v,audio:false})}
  CAMP.tries=[];
  const tr=st.getVideoTracks()[0],fps=()=>Math.round(tr.getSettings().frameRate||0);
  // some phones open smaller than asked: ask again, firmly, for the chosen size, and say what came of it
  const got=()=>tr.getSettings().width||0,want=Math.max(w,h);
  if(Math.max(got(),tr.getSettings().height||0)<want){
    for(const [nm,c] of [[`บังคับ ${w}×${h}`,{width:{exact:w},height:{exact:h}}],[`ขั้นต่ำ ${w}×${h}`,{width:{min:w},height:{min:h}}]]){
      try{await tr.applyConstraints(c);const s2=tr.getSettings();CAMP.tries.push(nm+': ได้ '+s2.width+'×'+s2.height);if(Math.max(s2.width,s2.height)>=want)break}
      catch(e){CAMP.tries.push(nm+': ไม่ได้ ('+(e.constraint?e.constraint+' ':'')+(e.name||'error')+')')}
    }
  }
  if(CAMP.fps>30&&fps()<50){
    // the chosen size first, then smaller ones, then 60 at whatever size the phone picks
    const sizes=[1080,720,480].filter(r=>CAMP.mode==='sharp'?r===CAMP.res:r<=CAMP.res).map(r=>[r+'p 60',{width:{ideal:camDims(r)[0]},height:{ideal:camDims(r)[1]},frameRate:{exact:60}}]);
    for(const [nm,c] of CAMP.mode==='sharp'?sizes:[...sizes,['60 ขนาดไหนก็ได้',{frameRate:{exact:60}}],['60 แบบขอ',{frameRate:{ideal:60}}]]){
      try{await tr.applyConstraints(c);const f=fps();CAMP.tries.push(nm+': ได้ '+f+' fps');if(f>=50)break}
      catch(e){CAMP.tries.push(nm+': ไม่ได้ ('+(e.constraint?e.constraint+' ':'')+(e.name||'error')+')')}
    }
    if(fps()<50)try{await tr.applyConstraints({width:{ideal:w},height:{ideal:h},frameRate:{ideal:30}})}catch(e){}
  }
  return st;
}
// asks the phone's encoder for the bitrate that suits the chosen size and smoothness; weak Wi-Fi may still lower it
async function camBitrate(snd){
  try{const p=snd.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];p.encodings[0].maxBitrate=Math.round(CAMP.low?Math.min(1500000,camCap()):camCap());p.encodings[0].maxFramerate=CAMP.fps;p.encodings[0].scaleResolutionDownBy=camWideOn()?CAM_4K[0]/CAM_RES[CAMP.res][0]:1;p.degradationPreference=CAMP.mode==='sharp'?'maintain-resolution':'maintain-framerate';await snd.setParameters(p)}catch(e){}
}
// what the phone is really sending, and what the browser says is holding it back
function camNet(pc){
  let last=null;const iv=setInterval(async()=>{
    if(pc!==CAMP.pc){clearInterval(iv);return}
    try{(await pc.getStats()).forEach(r=>{
      if(r.type!=='outbound-rtp'||r.kind!=='video')return;
      const d=last&&r.timestamp>last.timestamp?(r.timestamp-last.timestamp)/1000:0,mbps=d?((r.bytesSent-last.bytesSent)*8/d/1e6):0;
      // sending at the ceiling we set is reported by the browser as a bandwidth limit: say what it really is
      // enough for this picture: about 4 Mbps for 720p and 8 for 1080p at 30 fps, half as much again at 60
      const atCap=mbps>=camCap()/1e6*0.85,enough=mbps>=(r.frameHeight>=1000||r.frameWidth>=1900?8:r.frameHeight>=700||r.frameWidth>=1200?4:2)*((r.framesPerSecond||30)>40?1.5:1);
      const why=atCap?'ถึงค่าสูงสุดที่ตั้งไว้ '+(camCap()/1e6).toFixed(0)+' Mbps (ปกติ)':enough&&r.qualityLimitationReason==='bandwidth'?'ส่งได้เต็มที่แล้ว (พอสำหรับภาพขนาดนี้)':{bandwidth:'เน็ตช้า',cpu:'เครื่องไม่ไหว (ร้อนหรือช้า)',other:'อื่นๆ',none:'ไม่ติดอะไร'}[r.qualityLimitationReason]||'';
      CAMP.out=r.frameWidth?{w:r.frameWidth,h:r.frameHeight,fps:Math.round(r.framesPerSecond||0),mbps:+mbps.toFixed(1)}:null;
      CAMP.net=r.frameWidth?`กำลังส่ง ${r.frameWidth} × ${r.frameHeight} · ${Math.round(r.framesPerSecond||0)} fps · ${mbps.toFixed(1)} Mbps${why?' · ติดที่: '+why:''}${r.encoderImplementation?' · '+r.encoderImplementation:''}`:'';
      last=r;
    })}catch(e){}
    const el=$('#camnet');if(el)el.textContent=CAMP.net;const fe=$('#camfnet');if(fe)fe.textContent=CAMP.net;
  },2000);
}
// The picture's shape follows how the phone is held when the camera opens. When the phone turns, the camera is opened
// again on the same link, so a phone turned to landscape sends a landscape picture.
const camPortrait=()=>matchMedia('(orientation: portrait)').matches;
let CAMROT=null;
let CAMWASP=null;
const camTurned=()=>{
  if(ROLE!=='cam')return;const p=camPortrait();if(p===CAMWASP)return;
  if(CAMP.locked||CAMP.shape!=='auto'){CAMWASP=p;clearTimeout(CAMROT);CAMROT=setTimeout(render,700);return}   // fixed shape: only refresh the noticeCAMWASP=p;clearTimeout(CAMROT);
  CAMROT=setTimeout(()=>{if(CAMP.stream)camSwap();else render()},700);   // wait for the turn to finish
};
matchMedia('(orientation: portrait)').addEventListener?.('change',camTurned);
window.addEventListener('resize',camTurned);
setInterval(camTurned,1000);   // some phones report a turn late or not at all
// Lock: the picture stays as it is. Turning the phone no longer reopens the camera, the settings are hidden from stray
// fingers, and focus, light and colour are held where they are now if the phone lets the page do that.
async function camLock(){
  CAMP.locked=true;if(CAMP.shape==='land')camLand(true);
  const tr=CAMP.stream?.getVideoTracks()[0],cap=tr?.getCapabilities?.()||{},hold={};
  [['focusMode'],['exposureMode'],['whiteBalanceMode']].forEach(([k])=>{if((cap[k]||[]).includes('manual'))hold[k]='manual'});
  if(tr&&Object.keys(hold).length)try{await tr.applyConstraints({advanced:[hold]})}catch(e){}
  render();toast(Object.keys(hold).length?'ล็อกกล้องแล้ว (โฟกัส แสง สี)':'ล็อกกล้องแล้ว (รุ่นนี้ล็อกโฟกัส/แสงจากเว็บไม่ได้)');
}
async function camUnlock(){
  CAMP.locked=false;const tr=CAMP.stream?.getVideoTracks()[0],cap=tr?.getCapabilities?.()||{},free={};
  [['focusMode'],['exposureMode'],['whiteBalanceMode']].forEach(([k])=>{if((cap[k]||[]).includes('continuous'))free[k]='continuous'});
  if(tr&&Object.keys(free).length)try{await tr.applyConstraints({advanced:[free]})}catch(e){}
  CAMWASP=null;render();
}
// unlocking takes a two-second press, so a brush of the hand while mounting the phone does nothing
let CAMHOLD=null;
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('#camunlock')){const b=e.target.closest('#camunlock');b.classList.add('holding');CAMHOLD=setTimeout(()=>{CAMHOLD=null;camUnlock()},2000)}});
['pointerup','pointercancel','pointerleave'].forEach(n=>document.addEventListener(n,()=>{if(CAMHOLD){clearTimeout(CAMHOLD);CAMHOLD=null;$('#camunlock')?.classList.remove('holding')}},true));
// full screen for the phone page: the picture fills the screen. Where the browser cannot go full screen (iPhone),
// the page itself fills the window, which looks much the same.
async function camFull(on){
  CAMP.full=on;document.body.classList.toggle('camfull',on);
  try{
    if(on){if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.();if(CAMP.shape==='land')await screen.orientation?.lock?.('landscape').catch(()=>{})}
    else if(document.fullscreenElement)await document.exitFullscreen();
  }catch(e){}
  render();
}
document.addEventListener('fullscreenchange',()=>{if(ROLE==='cam'&&!document.fullscreenElement&&CAMP.full){CAMP.full=false;document.body.classList.remove('camfull');render()}});
async function camLand(quiet){
  let full=false;
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.();full=!!document.fullscreenElement}catch(e){}
  try{await screen.orientation.lock('landscape');if(!quiet)toast('เต็มจอ และล็อกแนวนอนแล้ว');return}catch(e){}
  if(!quiet)toast(full?'เต็มจอแล้ว แต่ล็อกแนวนอนจากเว็บไม่ได้ · หมุนเป็นแนวนอนแล้วเปิดล็อกหมุนจอ':'iPhone เปิดเต็มจอจากเว็บไม่ได้ · หมุนเป็นแนวนอนแล้วเปิดล็อกหมุนจอ');
}
function camRead(){
  const tr=CAMP.stream.getVideoTracks()[0],s=tr.getSettings(),cap=tr.getCapabilities?.()||{};
  CAMP.dev=s.deviceId||CAMP.dev;CAMP.can4k=(cap.width?.max||0)>=CAM_4K[0]&&(cap.height?.max||0)>=CAM_4K[1];
  // every knob this camera offers; focus, exposure time and colour only when the camera lets them be set by hand
  CAMP.adj={};Object.keys(CAM_ADJ).forEach(k=>{const c=cap[k],m=CAM_ADJ_MODE[k];
    if(c&&c.max>c.min&&(!m||(cap[m]||[]).includes('manual')))CAMP.adj[k]={min:c.min,max:c.max,step:c.step||(c.max-c.min)/100,val:s[k]??c.min}});
  CAMP.real=`${s.width||'?'} × ${s.height||'?'}${s.frameRate?' · '+Math.round(s.frameRate)+' fps':''}${cap.frameRate?.max?` (กล้องรองรับสูงสุด ${Math.round(cap.frameRate.max)} fps${cap.width?.max?' · '+cap.width.max+' × '+cap.height.max:''})`:''}`;
}
// turns one knob; back to automatic for focus, light and colour. Rejects when the camera refuses
const camAdj=(k,v)=>{const m=CAM_ADJ_MODE[k];if(CAMP.adj[k])CAMP.adj[k].val=v;return CAMP.stream.getVideoTracks()[0].applyConstraints({advanced:[m?{[m]:'manual',[k]:v}:{[k]:v}]})};
async function camAuto(){
  const tr=CAMP.stream?.getVideoTracks()[0],cap=tr?.getCapabilities?.()||{},free={};
  Object.values(CAM_ADJ_MODE).forEach(m=>{if((cap[m]||[]).includes('continuous'))free[m]='continuous'});
  if(!tr||!Object.keys(free).length)return;
  await tr.applyConstraints({advanced:[free]}).catch(()=>{});camRead();render();
}
/* A field phone, and a walking one, answers to the desk: it says how it is doing and carries out orders, so nobody has to walk to the table.
   The two meet in a second note beside the camera's own one. Its name is the link's key backwards and it uses the same
   entries (offer = the phone's report, answer = the desk's order), so the database rules for camera links cover it. */
const ctlCh=(ch,key)=>key?openCh(ch,[...key].reverse().join('')):ch+'_CTL';
const FCT={un:null,ch:'',k:'',at:0,say:'',busy:false},FCT_DID='ptarena:camdid',FCT_GO='ptarena:camgo';
// read once as the page opens: the page about to be refreshed must not use up its own note
FCT.go=!!sessionStorage.getItem(FCT_GO);sessionStorage.removeItem(FCT_GO);
function fctReport(){
  return{st:CAMP.state,low:!!CAMP.low,out:CAMP.state==='on'?CAMP.out||null:null,err:CAMP.err,res:CAMP.res,lock:CAMP.locked,hid:document.hidden,
    bat:BATT?Math.round(BATT.level*100):null,chg:BATT?BATT.charging:null,dev:/iphone|ipad/i.test(navigator.userAgent)?'iPhone':/android/i.test(navigator.userAgent)?'Android':'',
    adj:CAMP.stream?Object.fromEntries(Object.entries(CAMP.adj).map(([k,a])=>[k,[a.min,a.max,a.step,a.val]])):{},did:keep(FCT_DID)||'',say:FCT.say,at:Math.round(nowS())};
}
function fctTick(force){
  if(ROLE!=='cam'||!isFieldCam(LOCK)&&!isRoam(LOCK)||!READY||needGate())return;
  const ch=ctlCh(LOCK,camKeyed()?CAMKEY:'');
  if(ch!==FCT.ch){FCT.un?.();FCT.ch=ch;FCT.k='';FCT.un=rtcWatch(ch,fctOrder)||null;if(!FCT.un)FCT.ch=''}
  // the desk asked for a fresh page: the camera starts again by itself where the phone still allows it
  if(FCT.go&&(!CAMKEY||CAMKEYOK)){FCT.go=false;if(!CAMP.stream)camStart()}
  const d=fctReport(),k=JSON.stringify([d.st,d.low,d.err,d.res,d.lock,d.hid,d.chg,d.bat==null?null:Math.floor(d.bat/10),d.adj,d.did,d.say,!!d.out]);
  if(!force&&k===FCT.k&&Date.now()-FCT.at<30000)return;
  FCT.k=k;FCT.at=Date.now();rtcSend(ch,{offer:JSON.stringify(d),sid:'phone',t:Date.now()});
}
async function fctOrder(d){
  let c=null;try{c=JSON.parse(d?.answer||'')}catch(e){}
  if(!c?.id||c.id===keep(FCT_DID)||FCT.busy||Math.abs(nowS()-c.at)>60000)return;
  FCT.busy=true;keep(FCT_DID,c.id);FCT.say='';
  try{
    if(c.op==='start'){if(!CAMP.stream)await camStart()}
    else if(c.op==='relink'){if(CAMP.stream)await camOffer();else await camStart()}
    else if(c.op==='reload'){sessionStorage.setItem(FCT_GO,'1');setTimeout(()=>location.reload(),600)}
    else if(c.op==='res'){if(CAM_RES[c.v]){CAMP.res=+c.v;keep('ptarena:fieldres',String(CAMP.res));const held=CAMP.locked;await camResize();
      // the camera opened again: let light and colour settle, then hold them as before
      if(held&&CAMP.stream){await new Promise(ok=>setTimeout(ok,2500));if(CAMP.stream)await camLock()}}}
    else if(c.op==='lock'){if(CAMP.stream)await(c.v?camLock():camUnlock())}
    else if(c.op==='auto')await camAuto();
    else if(c.op==='adj'){const a=CAMP.stream&&CAMP.adj[c.k],v=+c.v;if(a&&Number.isFinite(v)){await camAdj(c.k,Math.min(a.max,Math.max(a.min,v)));render()}else FCT.say='กล้องนี้ปรับค่านี้ไม่ได้'}
    if(CAMP.err)FCT.say='เปิดกล้องไม่ได้';
  }catch(e){FCT.say='กล้องไม่ยอมปรับ'}
  FCT.busy=false;fctTick(true);
}
setInterval(fctTick,2000);document.addEventListener('visibilitychange',()=>fctTick(true));
async function camStart(){
  CAMP.err='';
  try{if(LOCK===LED)CAMP.dev=await ledCam();CAMP.stream=await camOpen()}catch(e){CAMP.stream=null;CAMP.err=e.name||'error';render();return}
  // the phone's microphone goes along; without permission the picture still goes
  if(LOCK!==LED)try{CAMP.mic=CAMP.mic||await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true},video:false})}catch(e){CAMP.mic=null}
  camRead();
  // lens names only show once the camera is allowed, so the list is read after opening it
  try{CAMP.devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput')}catch(e){}
  try{CAMP.wake=await navigator.wakeLock?.request('screen')}catch(e){}
  if(!CAMP.un)CAMP.un=rtcWatch(camCh(),d=>{const pc=CAMP.pc;if(d&&d.answer&&d.asid===CAMP.sid&&pc&&!pc.currentRemoteDescription)pc.setRemoteDescription({type:'answer',sdp:d.answer}).catch(()=>{});
    if(d&&d.lsid===CAMP.sid&&pc&&!!d.low!==!!CAMP.low){CAMP.low=!!d.low;const snd=pc.getSenders().find(x=>x.track?.kind==='video');if(snd)camBitrate(snd);camStatus()}})||null;
  render();camOffer();
}
// another lens, side or smoothness while sending: the new picture replaces the old one on the same link, so the laptop keeps it
async function camSwap(){
  if(!CAMP.stream)return camStart();
  const old=CAMP.stream;old.getTracks().forEach(t=>t.stop());   // some phones open only one camera at a time
  try{CAMP.stream=await camOpen()}catch(e){CAMP.stream=null;CAMP.err=e.name||'error';camStop();return}
  camRead();
  const snd=CAMP.pc?.getSenders().find(x=>x.track?.kind==='video'||!x.track);
  try{if(snd){if(camWideOn())await camBitrate(snd);await snd.replaceTrack(CAMP.stream.getVideoTracks()[0]);await camBitrate(snd)}else camOffer()}catch(e){camOffer()}
  render();
}
// a new picture size. A field camera starts a fresh link for it, so the live to YouTube also starts again with the right size
const camResize=()=>{if(!CAMP.stream)return render();if(isFieldCam(LOCK)){camStop();return camStart()}return camSwap()};
function camStop(){
  // tells the laptop straight away, instead of leaving it on a frozen picture until the link times out
  if(CAMP.sid)rtcSend(camCh(),{bye:CAMP.sid,offer:null,sid:null});
  CAMP.locked=false;CAMP.asks=0;
  try{CAMP.pc?.close()}catch(e){}CAMP.pc=null;CAMP.stream?.getTracks().forEach(t=>t.stop());CAMP.stream=null;CAMP.out=null;CAMP.mic?.getTracks().forEach(t=>t.stop());CAMP.mic=null;CAMP.state='idle';CAMP.real='';
  try{CAMP.wake?.release()}catch(e){}CAMP.wake=null;render();
}
async function camOffer(){
  if(!CAMP.stream)return;try{CAMP.pc?.close()}catch(e){}
  const pc=new RTCPeerConnection(RTC_CFG),sid=Date.now().toString(36)+Math.random().toString(36).slice(2,6);CAMP.pc=pc;CAMP.sid=sid;CAMP.low=false;CAMP.state='wait';camStatus();
  CAMP.stream.getVideoTracks().forEach(t=>pc.addTrack(t,CAMP.stream));
  CAMP.mic?.getAudioTracks().forEach(t=>pc.addTrack(t,CAMP.stream));
  // phones have a video chip for H.264; using it keeps the phone cooler and steadier than encoding in software
  try{const tc=pc.getTransceivers()[0],cs=RTCRtpSender.getCapabilities('video').codecs;tc.setCodecPreferences([...cs.filter(c=>/h264/i.test(c.mimeType)),...cs.filter(c=>!/h264/i.test(c.mimeType))])}catch(e){}
  camNet(pc);
  pc.onconnectionstatechange=()=>{
    if(pc!==CAMP.pc)return;const cs=pc.connectionState;
    if(cs==='connected'){CAMP.state='on';CAMP.asks=0}
    else if(cs==='failed'||cs==='disconnected'){CAMP.state='lost';setTimeout(()=>{if(pc===CAMP.pc&&CAMP.stream&&pc.connectionState!=='connected')camOffer()},4000)}
    camStatus();
  };
  await pc.setLocalDescription(await pc.createOffer());
  // ask the encoder for the full picture and the chosen smoothness; the network may still lower it on weak Wi-Fi
  await camBitrate(pc.getSenders().find(x=>x.track?.kind==='video'));
  await iceDone(pc);if(pc!==CAMP.pc)return;
  const offer={sid,offer:pc.localDescription.sdp,t:Date.now()};rtcSend(camCh(),{...offer,answer:null,asid:null});
  // the laptop page may open later: say it again until it answers. On the real site each repeat is one write to the
  // database, so it is quick (every 5 s) for the first minute, while someone stands waiting, then every 30 s.
  // A repeat must not carry answer:null, or it would wipe an answer that is on its way.
  // The desk page answers a request only once, so a request whose answer never arrived would wait for ever:
  // every fourth time, start over with a new request instead
  const gap=()=>CLOUD?(CAMP.asks<12?5000:30000):2000;
  const again=()=>{if(pc!==CAMP.pc||pc.currentRemoteDescription)return;
    if(++CAMP.asks%4===0)return camOffer();
    rtcSend(camCh(),{...offer,t:Date.now()});setTimeout(again,gap())};
  setTimeout(again,gap());
}
function tickTimer(){const el=$('#tm');if(!el||!clsOfField(LOCK))return;const t=timerOf(LOCK),ms=tElapsed(t);el.textContent=fmtMs(ms);el.classList.toggle('over',ms>=limitOf(LOCK))}
function tPress(src){
  const now=Date.now();LASTKEY=src;
  if(now-LASTPRESS<1000){render();return} // a bouncing or double press counts once
  LASTPRESS=now;const t=timerOf(LOCK);
  if(t.state==='run')tStop(LOCK);
  else if(!tStart(LOCK))toast(t.state==='stop'?'รอกรรมการส่งคะแนนก่อน':'ไม่มีทีมรอคิว');
  save();render();
}
async function camOn(){
  CAMASK=true;CAMERR='';
  if(CAMID==='phone'){
    const q=CAMQ[QUAL];if(CAM&&CAM!==PHONE)CAM.getTracks().forEach(k=>k.stop());CAM=PHONE;CAMREAL='';VID=null;
    if(PHONE){VID=document.createElement('video');VID.muted=true;VID.playsInline=true;VID.srcObject=PHONE;VID.play().catch(()=>{});phoneMeter()}
    try{CAMS=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput')}catch(e){}
    if(CV){CV.width=q.w;CV.height=q.h}CSTREAM=null;drawLoop();CAMASK=false;if(S.ui.view==='timer')render();return;
  }
  // the request for the camera's own zoom and pan is a bonus: a camera or browser that refuses it is opened without it
  const q=CAMQ[QUAL],ask=async id=>{const v={...(id?{deviceId:{exact:id}}:{}),width:{ideal:q.w},height:{ideal:q.h},frameRate:{ideal:FPS}};
    try{return await navigator.mediaDevices.getUserMedia({video:{...v,pan:true,tilt:true,zoom:true},audio:false})}catch(e){return navigator.mediaDevices.getUserMedia({video:v,audio:false})}};
  const why={NotReadableError:'มีแอปอื่นใช้กล้องนี้อยู่ ปิดแอปนั้นก่อน',OverconstrainedError:'กล้องไม่รองรับค่าที่ตั้ง',NotAllowedError:'ยังไม่ได้อนุญาตกล้อง',NotFoundError:'ไม่เจอกล้อง เช็กสาย USB'};
  try{
    if(CAM&&CAM!==PHONE)CAM.getTracks().forEach(k=>k.stop());
    // the chosen camera first; if it cannot open, say why, then fall back to whatever is there so the field still records
    try{CAM=await ask(CAMID)}catch(e){if(!CAMID)throw e;const nm=CAMS.find(d=>d.deviceId===CAMID)?.label||'ที่เลือก';CAMID='';CAM=await ask('');toast(`เปิดกล้อง ${nm} ไม่ได้: ${why[e.name]||e.name} · ใช้กล้องอื่นแทน`)}
    const st=CAM.getVideoTracks()[0].getSettings();CAMID=st.deviceId||CAMID;CAMREAL=st.width&&st.height?st.width+' × '+st.height+(st.frameRate?' · '+Math.round(st.frameRate)+' fps':''):'';
    CAMS=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput');
    await lensRead();
    VID=document.createElement('video');VID.muted=true;VID.playsInline=true;VID.srcObject=CAM;VID.play().catch(()=>{});
  }catch(e){CAM=null;CAMERR=e.name||'error'}
  if(CV){CV.width=q.w;CV.height=q.h}
  CSTREAM=null;drawLoop();   // the next recording picks up the new frame rate
  CAMASK=false;if(S.ui.view==='timer')render();
}
navigator.mediaDevices?.addEventListener?.('devicechange',async()=>{if(ROLE!=='timer'||!CAM)return;try{CAMS=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput')}catch(e){}if(S.ui.view==='timer')render()});
// recording follows the clock, whoever started it: this laptop, or the judge's phone
function syncRec(){
  if(ROLE!=='timer'||!LOCK||!CAM)return;const t=timerOf(LOCK);
  if(t.state==='run'&&!REC&&RECFAIL!==t.startAt){
    const aud=recAudio();
    const mime=(aud?['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']:['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4']).find(m=>MediaRecorder.isTypeSupported(m));
    // the file name carries the team's name too, so a clip is easy to find in a folder; characters Windows refuses are dropped
    const tname=(team(t.team)?.name||'').replace(/[\\/:*?"<>|]+/g,'').trim().slice(0,40);
    const name=`${t.team}${tname?'_'+tname:''}_R${t.round}_${nowHM().replace(':','')}.${mime&&mime.startsWith('video/mp4')?'mp4':'webm'}`,chunks=[];
    let rec;
    // a recorder that refuses our settings must not take the clock down with it: fall back to the browser's own, then give up for this run
    // what is recorded is the picture with graphics; without that, the bare camera
    let src=CAM;try{CSTREAM=CSTREAM||stageCanvas().captureStream(FPS);src=aud?new MediaStream([...CSTREAM.getVideoTracks(),aud]):CSTREAM}catch(e){}
    try{rec=new MediaRecorder(src,{mimeType:mime,videoBitsPerSecond:Math.round(CAMQ[QUAL].bps*(FPS>30?1.6:1))})}catch(e){try{rec=new MediaRecorder(src)}catch(e2){RECERR=`${e2.name}: ${e2.message}`;RECFAIL=t.startAt;return}}
    REC=rec;RECERR='';
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{
      REC=null;if(CLIP)URL.revokeObjectURL(CLIP.url);
      const blob=new Blob(chunks,{type:rec.mimeType});CLIP={url:URL.createObjectURL(blob),name};
      saveClip(blob,name).catch(()=>{}).then(()=>{if(S.ui.view==='timer')render()});
      upAdd(blob,name,t.team+'_'+t.round);
      if(S.ui.view==='timer')render();
    };
    try{rec.start(1000)}catch(e){REC=null;RECERR=`${e.name}: ${e.message}`;RECFAIL=t.startAt}
  }else if(t.state!=='run'&&REC&&REC.state==='recording'){
    // a moment more after the stop: the picture arrives late (a phone over Wi-Fi more so), and the finish must be in the clip
    if(!REC.stopAt)REC.stopAt=Date.now()+(usingPhone()?PHONELAG:0)+700;
    if(Date.now()>=REC.stopAt)REC.stop();
  }
}
setInterval(()=>{if(REC&&REC.stopAt)syncRec()},100);

/* ---------- board ---------- */
function vBoard(){
  const c=cls(S.ui.boardCls),rows=standings(c.id),cp=S.comps[c.comp];
  const chips=fieldsSorted().map(x=>`<button class="chip" data-act="bcls" data-v="${x.id}" aria-pressed="${x.id===c.id}">${esc(S.comps[x.comp].tag)} <b>${esc(x.level)}</b></button>`).join('');
  const head=Array.from({length:S.rounds},(_,i)=>`<th class="num">รอบ ${i+1}</th>`).join('');
  // phone: one card per team instead of a wide table
  const mine=ROLE==='staff'?null:myTeam();
  const isMe=r=>mine&&mine.id===r.t.id;
  const rounds=r=>Array.from({length:S.rounds},(_,i)=>{const x=runOf(r.t.id,i+1);return`<i class="${x?'on':''}">${x?score(x):'–'}</i>`}).join('');
  const top=rows.filter(r=>r.rank&&r.rank<=3);
  const podium=top.length?`<div class="podium">${[top[1],top[0],top[2]].map(r=>r?`<div class="pd p${r.rank} ${isMe(r)?'me':''}"><span class="rk r${r.rank}">${r.rank}</span><b>${esc(r.t.name)}</b><small>${esc(r.t.school)}</small><em class="mono">${r.b.score}</em><span class="pt mono">${icon('wait')} ${fmtMs(r.b.run.ms)}</span></div>`:'<div class="pd empty"></div>').join('')}</div>`:'';
  const cards=rows.filter(r=>!top.includes(r)).map(r=>`<div class="brow ${isMe(r)?'me':''}"><span class="rk">${r.rank||'–'}</span>
    <div class="who"><b>${esc(r.t.name)}${isMe(r)?' <span class="metag">ทีมฉัน</span>':''}</b><small>${esc(r.t.school)}</small>${r.b?`<span class="rds">${rounds(r)}<span class="mono">${icon('wait')} ${fmtMs(r.b.run.ms)}</span></span>`:''}</div>
    <b class="bs mono">${r.b?r.b.score:'–'}</b></div>`).join('');
  const body=rows.map(r=>{const rd=Array.from({length:S.rounds},(_,i)=>{const x=runOf(r.t.id,i+1);return`<td class="num">${x?score(x):'<span class="muted">–</span>'}</td>`}).join('');
    return`<tr><td>${r.rank?`<span class="rk ${r.rank<=3?'r'+r.rank:''}">${r.rank}</span>`:'<span class="muted small">รอแข่ง</span>'}</td>
      <td><span class="tid">${r.t.id}</span> <b>${esc(r.t.name)}</b><div class="small muted">${esc(r.t.school)}</div></td>${rd}
      <td class="num best">${r.b?r.b.score:'–'}</td><td class="num">${r.b?fmtMs(r.b.run.ms):'–'}</td><td class="num">${r.b?r.b.run.pen||0:'–'}</td></tr>`}).join('');
  return`<div class="panel">
    <div class="row between"><div><h2>${esc(cp.name)} · ${esc(c.level)}</h2><div class="small muted"><span class="livedot"></span>สนาม ${c.field} · อัปเดตสด</div></div>${ROLE==='staff'?'<button class="btn sm" data-act="copycsv">คัดลอกผลเป็น CSV</button>':''}</div>
    <div class="chips fchips">${chips}</div><select id="bsel" class="fsel" aria-label="เลือกรุ่น">${fieldsSorted().map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(S.comps[x.comp].tag)} ${esc(x.level)}</option>`).join('')}</select>
    ${mine&&mine.cls===c.id?`<button class="btn sm narrow tome" data-act="tome">↓ ไปที่ทีมฉัน</button>`:''}
    <div class="narrow bwrap">${podium}<div class="blist">${cards}</div></div>
    <div class="tbl-wrap wide"><table><thead><tr><th>อันดับ</th><th>ทีม</th>${head}<th class="num">คะแนนดีสุด</th><th class="num">เวลา</th><th class="num">Retry</th></tr></thead><tbody>${body}</tbody></table></div>
    <p class="small muted" style="margin:0">ใช้รอบที่ดีที่สุด · คะแนนเท่ากัน ดูเวลาน้อยกว่า แล้วดู Retry น้อยกว่า</p></div>`;
}

/* ---------- field pictures: files the owner drops into the fields folder, named after the field letter ---------- */
const FIELD_EXT=['jpg','png','webp','jpeg'],FIELD_PIC={};   // FIELD_PIC: which file type was found for a name, -1 = none
function fieldPic(name,alt,none){
  const n=FIELD_PIC[name]??0,src=`fields/${name}.${FIELD_EXT[Math.max(n,0)]}`;
  return`<a class="fpic" href="${src}" target="_blank" rel="noopener" ${n<0?'hidden':''}><img data-fpic="${name}" data-n="${Math.max(n,0)}" src="${src}" alt="${esc(alt)}"></a><div class="fnone" ${n<0&&none?'':'hidden'}>${none}</div>`;
}
document.addEventListener('load',e=>{const im=e.target;if(im.dataset?.fpic)FIELD_PIC[im.dataset.fpic]=+im.dataset.n},true);
document.addEventListener('error',e=>{const im=e.target;if(!im.dataset?.fpic)return;const n=+im.dataset.n+1,a=im.parentElement;
  if(n<FIELD_EXT.length){im.dataset.n=n;im.src=a.href=`fields/${im.dataset.fpic}.${FIELD_EXT[n]}`}
  else{FIELD_PIC[im.dataset.fpic]=-1;a.hidden=true;const none=a.nextElementSibling;none.hidden=!none.textContent}},true);
function vField(){
  const mine=ROLE==='staff'?null:myTeam(),c=cls(S.ui.fieldCls)||(mine&&cls(mine.cls))||fieldsSorted()[0],cp=S.comps[c.comp],lim=cp.timeLimit;
  const chips=fieldsSorted().map(x=>`<button class="chip" data-act="pcls" data-v="${x.id}" aria-pressed="${x.id===c.id}"><b>${x.field}</b> ${esc(S.comps[x.comp].tag)} ${esc(x.level)}</button>`).join('');
  return`<div class="panel fpage">
    <div><h2>สนาม ${c.field} · ${esc(cp.name)} · ${esc(c.level)}</h2><div class="small muted">เวลาแข่ง ${Math.floor(lim/60)}:${String(lim%60).padStart(2,'0')} นาที${mine&&mine.cls===c.id?' · สนามของทีมคุณ':''}</div></div>
    <div class="chips fchips">${chips}</div><select id="psel" class="fsel" aria-label="เลือกสนาม">${fieldsSorted().map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>สนาม ${x.field} · ${esc(S.comps[x.comp].tag)} ${esc(x.level)}</option>`).join('')}</select>
    ${fieldPic(c.field,'ภาพสนาม '+c.field,'ยังไม่มีภาพสนามนี้')}
    ${fieldPic('map','ผังงาน','')}
    <p class="small muted ftap">แตะภาพเพื่อดูขนาดเต็ม</p>
    ${ROLE==='staff'?`<p class="note" style="margin:0"><b>วิธีใส่ภาพ</b> · วางไฟล์ในโฟลเดอร์ <span class="mono">fields</span> ตั้งชื่อตามสนาม เช่น <span class="mono">A.jpg</span> ถึง <span class="mono">G.jpg</span> และ <span class="mono">map.jpg</span> สำหรับผังงาน ใช้ jpg png หรือ webp ได้</p>`:''}</div>`;
}

/* ---------- live: the stream itself is watched on YouTube, Facebook or TikTok (the event site links there too, nothing is embedded);
   this tab gives the three links and, per competition, what is happening on each field right now ---------- */
function channels(){const m=[];fieldsSorted().forEach(c=>{const tag=S.comps[c.comp].tag;let ch=m.find(x=>x.tag===tag);if(!ch)m.push(ch={id:c.comp,tag,cls:[]});ch.cls.push(c)});return m}
const LIVE_SITES=[['yt','YouTube','youtube.com/@ชื่อช่อง/live'],['fb','Facebook','facebook.com/ชื่อเพจ/live'],['tt','TikTok','tiktok.com/@ชื่อบัญชี/live']];
const liveLinks=()=>LIVE_SITES.map(([k,n])=>[k,n,((S.live||{})[k]||'').trim()]).filter(x=>/^https:\/\//.test(x[2]));
function liveCh(){const all=channels(),mine=ROLE==='staff'?null:myTeam();return all.find(x=>x.id===S.ui.liveCh)||(mine&&all.find(x=>x.cls.some(c=>c.id===mine.cls)))||all[0]}
const liveKey=()=>liveLinks().map(x=>x[2]).join('|');
const chBar=()=>{const on=liveCh();return channels().map(ch=>`<button class="ch" data-act="ch" data-v="${ch.id}" aria-pressed="${ch.id===on.id}"><b>${esc(ch.tag)}</b><small>สนาม ${ch.cls.map(c=>c.field).join(' ')}${ch.cls.some(c=>timerOf(c.field).state==='run')?' <i class="dot"></i>':''}</small></button>`).join('')};
function liveBody(){
  const ch=liveCh(),mine=ROLE==='staff'?null:myTeam();
  return ch.cls.map(c=>{
    const cp=S.comps[c.comp],t=timerOf(c.field),q=queue(c.id),on=t.state!=='idle'&&team(t.team),now=on||q[0],rest=q.filter(x=>!now||x.id!==now.id),sc=on?liveScore(c.field):null,items=t.live?.items||{};
    const state=on?(t.state==='run'?'<span class="pill bad">● กำลังแข่ง</span>':'<span class="pill warn">หยุดเวลา · รอส่งคะแนน</span>'):now?'<span class="pill ac">รอเริ่ม</span>':'<span class="pill">ว่าง</span>';
    const myIdx=mine&&mine.cls===c.id?q.findIndex(x=>x.id===mine.id):-1;
    const top=standings(c.id).filter(r=>r.rank).slice(0,3);
    return`<div class="panel lcard ${on&&t.state==='run'?'run':''}">
      <div class="row between"><h3>สนาม ${c.field} · ${esc(c.level)}${on?` · รอบ ${t.round}`:''}</h3>${state}</div>
      ${now?`<div class="lnow"><div class="who"><b>${esc(now.name)}${mine&&mine.id===now.id?' <span class="metag">ทีมฉัน</span>':''}</b><small><span class="tid">${now.id}</span> ${esc(now.school)}</small></div>
        ${on?`<div class="lnum"><b class="mono">${sc??0}</b><small>คะแนน</small></div>`:''}</div>
        ${on?`<div class="lclock mono" data-tm="${c.field}">${fmtMs(tElapsed(t))}</div>
        <div class="lmis">${cp.missions.map(m=>{const n=Math.min(items[m.id]||0,m.max);return`<span class="${n?'on':''}">${esc(m.short||m.label)} <b class="mono">${n}/${m.max}</b></span>`}).join('')}<span class="${t.live?.pen?'rty':''}">Retry <b class="mono">${t.live?.pen||0}</b></span></div>`:''}`
        :`<p class="muted small" style="margin:0">ยังไม่มีทีมในคิว</p>`}
      ${myIdx>0?`<div class="lmine">ทีมคุณอีก ${myIdx} คิว</div>`:''}
      ${rest.length?`<div class="small muted">ถัดไป: ${rest.slice(0,3).map(x=>`<span class="tid">${x.id}</span> ${esc(x.name)}`).join(' · ')}</div>`:''}
      ${top.length?`<div class="ltop">${top.map(r=>`<span><i class="rk r${r.rank}">${r.rank}</i>${esc(r.t.name)} <b class="mono">${r.b.score}</b></span>`).join('')}</div>`:''}
    </div>`}).join('');
}
function vLive(){
  const links=liveLinks();
  const go=links.length?`<div class="lgo">${links.map(([k,n,u])=>`<a class="lgo-${k}" href="${esc(u)}" target="_blank" rel="noopener"><i aria-hidden="true">▶</i><span><small>ดูไลฟ์ทาง</small><b>${n}</b></span></a>`).join('')}</div>`
    :'<p class="small muted" style="margin:0;text-align:center">ลิงก์ไลฟ์จะขึ้นที่นี่ก่อนเริ่มถ่ายทอดสด</p>';
  return`<div class="live"><div id="ytbox" data-k="${esc(liveKey())}">${go}</div><div class="chbar">${chBar()}</div><div id="livebody" class="grid">${liveBody()}</div></div>`;
}

/* ---------- "your turn" alerts on a team's phone: one when a single team is ahead, one when it is their turn.
   They show while the page is open, even tucked in the background. On iPhone the page must be added to the home screen first. */
const NOTE_KEY='ptarena:notify',NOTE_SEEN='ptarena:notified';
const noteOn=()=>keep(NOTE_KEY)==='on';
const iosNotApp=()=>/iphone|ipad/i.test(navigator.userAgent)&&!(matchMedia('(display-mode: standalone)').matches||navigator.standalone);
let NOTEAC=null;
const noteSoundReady=()=>{try{NOTEAC=NOTEAC||new (window.AudioContext||window.webkitAudioContext)();NOTEAC.resume()}catch(e){}};
function noteSound(n){
  if(!NOTEAC)return;
  for(let i=0;i<n;i++)try{const o=NOTEAC.createOscillator(),g=NOTEAC.createGain(),t=NOTEAC.currentTime+i*0.35;o.frequency.value=880;o.connect(g);g.connect(NOTEAC.destination);
    g.gain.setValueAtTime(0.001,t);g.gain.exponentialRampToValueAtTime(0.3,t+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+0.28);o.start(t);o.stop(t+0.3)}catch(e){}
}
async function noteEnable(){
  noteSoundReady();keep(NOTE_KEY,'on');
  if('Notification' in window&&Notification.permission==='default')try{await Notification.requestPermission()}catch(e){}
  try{localStorage.removeItem(NOTE_SEEN)}catch(e){}
  toast('เปิดแจ้งเตือนแล้ว');render();   // render last: an alert that is already due shows over this message
}
function noteHint(){
  if(!('Notification' in window))return iosNotApp()?'iPhone: กดปุ่มแชร์ → "เพิ่มลงหน้าจอโฮม" แล้วเปิดจากไอคอนนั้น จึงจะแจ้งเตือนได้ · ตอนนี้เตือนด้วยเสียงบนหน้านี้แทน':'เครื่องนี้รับแจ้งเตือนจากเว็บไม่ได้ · จะเตือนด้วยเสียงบนหน้านี้แทน';
  if(Notification.permission==='denied')return'การแจ้งเตือนถูกปิดอยู่ · เปิดได้ที่ตั้งค่าเว็บไซต์ในเบราว์เซอร์ · ตอนนี้เตือนด้วยเสียงบนหน้านี้แทน';
  return'เปิดหน้านี้ค้างไว้ (สลับไปแอปอื่นได้) · ถ้าปิดเบราว์เซอร์จะไม่แจ้งเตือน';
}
function noteCheck(){
  if(ROLE!=='view'||!noteOn()||!READY)return;
  const t=myTeam();if(!t)return;const c=cls(t.cls),r=curRound(c.id);if(!r)return;
  const idx=queue(c.id).findIndex(x=>x.id===t.id),stage=idx===0?'now':idx===1?'next':null;if(!stage)return;
  const key=t.id+'_'+r+'_'+stage;let seen=[];try{seen=JSON.parse(localStorage.getItem(NOTE_SEEN)||'[]')}catch(e){}
  if(seen.includes(key))return;
  seen.push(key);try{localStorage.setItem(NOTE_SEEN,JSON.stringify(seen.slice(-40)))}catch(e){}
  const title=stage==='now'?`ถึงคิวแล้ว · ${t.name}`:`เตรียมตัว · อีก 1 คิว`,body=stage==='now'?`ไปที่สนาม ${c.field} ทันที · รอบ ${r}`:`${t.name} · สนาม ${c.field} · รอบ ${r} · เตรียมหุ่นให้พร้อม`;
  try{navigator.vibrate?.(stage==='now'?[400,150,400,150,400]:[250,120,250])}catch(e){}
  noteSound(stage==='now'?3:2);toast(title+' · '+body);
  if('Notification' in window&&Notification.permission==='granted'){
    const opt={body,tag:'ptarena-queue',renotify:true,icon:'logo-mark.png',vibrate:[300,100,300]};
    (navigator.serviceWorker?navigator.serviceWorker.getRegistration():Promise.resolve(null)).then(reg=>reg?reg.showNotification(title,opt):new Notification(title,opt)).catch(()=>{try{new Notification(title,opt)}catch(e){}});
  }
}
setInterval(noteCheck,15000);

/* ---------- device status: every staff device reports what it is doing; the head of the event sees them all on one page ----------
   A device writes when something that matters changes, and at least once a minute so the page can tell it is still there. */
const BEAT_MS=60000;
let BEATKEY='',BEATT=0,STATUS={},BATT=null;
navigator.getBattery?.().then(b=>{BATT=b;['levelchange','chargingchange'].forEach(e=>b.addEventListener(e,()=>beat()))}).catch(()=>{});
const statusBus=(()=>{try{const bc=new BroadcastChannel('ptarena-status');bc.onmessage=e=>{STATUS[e.data.key]=e.data.d;if(S?.ui?.view==='devices')render()};return bc}catch(e){return null}})();
function beatData(){
  const ua=navigator.userAgent,d={role:ROLE,field:LOCK||S.ui.field||'',online:navigator.onLine,dev:/iphone|ipad/i.test(ua)?'iPhone':/android/i.test(ua)?'Android':'คอม',
    bat:BATT?Math.round(BATT.level*100):null,charging:BATT?BATT.charging:null};
  if(ROLE==='timer'){const t=timerOf(LOCK);Object.assign(d,{clock:t.state,cam:CAMID==='phone'?'มือถือ':'เว็บแคม',camOk:!!(VID&&VID.readyState>=2),camReal:CAMREAL||'',camErr:CAMERR||'',
    rec:!!REC,recErr:RECERR||'',upQ:UPQ.length,upFail:UPFAIL.length,upErr:UPERR||'',drive:!!S.drive?.url,sound:audioWhere(),
    set:{gfx:GFX,qual:QUAL,fps:String(FPS),audio:AUDIO?'on':'off',src:CAMID==='phone'?'phone':'webcam',rot:String(ROT),flip:FLIP?'on':'off'}})}
  if(ROLE==='cam')Object.assign(d,{camState:CAMP.state,camReal:CAMP.real||'',net:CAMP.net||'',locked:CAMP.locked,
    set:{shape:CAMP.shape,res:String(CAMP.res),fps:String(CAMP.fps),mode:CAMP.mode,locked:CAMP.locked?'on':'off'}});
  if(ROLE==='judge')Object.assign(d,{team:S.ui.form?.teamId||''});
  return d;
}
// only what matters decides whether to write now; numbers that wobble every second (fps, Mbps) ride along without forcing a write
const beatKey=d=>JSON.stringify([d.field,d.online,d.bat==null?null:Math.round(d.bat/10),d.charging,d.clock,d.cam,d.camOk,d.camErr,d.rec,d.recErr,d.upQ,d.upFail,!!d.upErr,d.drive,d.camState,d.locked,d.team,d.set]);
function beat(force){
  if(!['timer','cam','judge'].includes(ROLE)||needGate()||!READY)return;
  const d=beatData(),k=beatKey(d),now=Date.now();
  if(!force&&k===BEATKEY&&now-BEATT<BEAT_MS)return;
  BEATKEY=k;BEATT=now;
  const key=ROLE+'_'+(d.field||'-')+'_'+String(DEVICE).slice(-4);
  if(CLOUD)window.PT_BACKEND?.beat?.(key,d);else{STATUS[key]={...d,t:Date.now()};statusBus?.postMessage({key,d:STATUS[key]})}
}
setInterval(()=>beat(),5000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')beat(true)});
setInterval(()=>{if(S?.ui?.view==='devices'&&!/^(SELECT|INPUT)$/.test(document.activeElement?.tagName||''))render()},5000);

const ROLE_NAME={timer:'จุดจับเวลา',cam:'กล้อง',judge:'กรรมการ'};
function devProblems(d){
  const p=[];
  if(d.online===false)p.push('เน็ตหลุด');
  if(d.bat!=null&&d.bat<20&&!d.charging)p.push('แบตเหลือ '+d.bat+'%');
  if(d.role==='timer'){
    if(!d.camOk)p.push(d.camErr?'เปิดกล้องไม่ได้ ('+d.camErr+')':'กล้องไม่มีภาพ');
    if(d.recErr)p.push('อัดวิดีโอไม่ได้');
    if(d.upFail)p.push('อัปโหลดไม่ได้ '+d.upFail+' คลิป');
    if(d.upQ>=3)p.push('คลิปรออัปโหลด '+d.upQ);
    else if(d.upErr)p.push('อัปโหลดสะดุด กำลังลองใหม่');
  }
  if(d.role==='cam'&&d.camState!=='on')p.push(d.camState==='idle'?'ยังไม่ได้กดส่งภาพ':d.camState==='wait'?'รอจุดจับเวลา':'ภาพหลุด กำลังต่อใหม่');
  return p;
}
/* ---------- control room: the head of the event sees every field and changes their settings from one machine ----------
   Orders go through the database (or between tabs in sample mode). They only touch the picture, sound and clip upload:
   the clock and the scores are never changed from here. A timer laptop in the middle of a run waits until the run is over.
   Each device notes the last order it carried out, so an order runs once, even across a reload, and a failing order
   only fails itself: everything here is fenced off from the rest of the page. */
let CTRL={},SNAPS={},CTRLLOG=[],CTRLSEEN=null,CTRLSOUND=false,CTRLAUTO=false;
const ctrlBus=(()=>{try{const bc=new BroadcastChannel('ptarena-ctrl');bc.onmessage=e=>{const m=e.data;
  if(m.kind==='ctrl'){CTRL=m.d;ctrlApply()}else if(m.kind==='snap'){SNAPS[m.key]=m.d;if(S?.ui?.view==='devices')render()}};return bc}catch(e){return null}})();
function ctrlSend(field,part,patch){
  const cur=CTRL[field]||{},next={...(cur[part]||{}),...patch,n:Date.now()};
  CTRL={...CTRL,[field]:{...cur,[part]:next}};
  if(CLOUD)window.PT_BACKEND?.ctrlSend?.(field,part,next);else ctrlBus?.postMessage({kind:'ctrl',d:CTRL});
}
// how the picture is turned is kept apart from the other settings, so turning it from anywhere never replays older orders
const ctrlSelf=patch=>ctrlSend(LOCK,'turn',patch);
const ctrlCmd=(field,target,op)=>ctrlSend(field,'cmd_'+target,{op,id:Date.now().toString(36)+Math.random().toString(36).slice(2,6)});
const ctrlDone=k=>{try{return JSON.parse(localStorage.getItem('ptarena:ctrldone')||'{}')[k]}catch(e){return null}};
const ctrlMark=(k,v)=>{try{const m=JSON.parse(localStorage.getItem('ptarena:ctrldone')||'{}');m[k]=v;localStorage.setItem('ptarena:ctrldone',JSON.stringify(m))}catch(e){}};
let CTRLBUSY=false;
async function ctrlApply(){
  if(CTRLBUSY||!['timer','cam'].includes(ROLE)||!LOCK||needGate()||!READY)return;CTRLBUSY=true;
  try{
    const c=CTRL[LOCK]||{},mine=c[ROLE];
    const turn=c.turn;
    if(ROLE==='timer'&&turn){
      let turned=false;
      if(turn.rot!=null&&+turn.rot!==ROT){setRot(turn.rot);turned=true}
      if(turn.flip&&(turn.flip==='on')!==FLIP){setFlip(turn.flip==='on');turned=true}
      if(turned){render();beat(true)}
    }
    if(ROLE==='timer'&&mine&&mine.n!==ctrlDone('timer'+LOCK)&&timerOf(LOCK).state!=='run'){
      ctrlMark('timer'+LOCK,mine.n);let reopen=false;
      if(mine.gfx&&GFX_LIST[mine.gfx]&&mine.gfx!==GFX){GFX=mine.gfx;keep('ptarena:gfx',GFX)}
      if(mine.qual&&CAMQ[mine.qual]&&mine.qual!==QUAL){QUAL=mine.qual;keep('ptarena:camq',QUAL);reopen=true}
      if(mine.fps&&FPS_LIST[mine.fps]&&+mine.fps!==FPS){FPS=+mine.fps;keep('ptarena:fps',String(FPS));reopen=true}
      if(mine.audio&&(mine.audio==='on')!==AUDIO){AUDIO=mine.audio==='on';keep('ptarena:audio',AUDIO?'on':'off');if(AUDIO)micOn();else{LAPMIC?.getTracks().forEach(k=>k.stop());LAPMIC=null}}
      if(mine.src==='phone'&&CAMID!=='phone'){CAMID='phone';reopen=true}
      if(mine.src==='webcam'&&CAMID==='phone'){const w=keep('ptarena:cam');CAMID=w&&w!=='phone'?w:'';reopen=true}
      if(reopen)await camOn();else render();
      toast('ห้องควบคุมปรับค่าแล้ว');beat(true);
    }
    if(ROLE==='cam'&&mine&&mine.n!==ctrlDone('cam'+LOCK)){
      ctrlMark('cam'+LOCK,mine.n);let swap=false;
      if(mine.shape&&CAM_SHAPE[mine.shape]&&mine.shape!==CAMP.shape){CAMP.shape=mine.shape;keep('ptarena:camshape',CAMP.shape);swap=true}
      if(mine.res&&CAM_RES[mine.res]&&+mine.res!==CAMP.res){CAMP.res=+mine.res;keep('ptarena:camres',String(CAMP.res));swap=true}
      if(mine.fps&&+mine.fps!==CAMP.fps){CAMP.fps=+mine.fps===60?60:30;swap=true}
      if(mine.mode&&mine.mode!==CAMP.mode){CAMP.mode=mine.mode==='sharp'?'sharp':'smooth';keep('ptarena:camkeep',CAMP.mode);swap=true}
      if(swap&&CAMP.stream)await camSwap();
      if(mine.locked&&(mine.locked==='on')!==CAMP.locked&&CAMP.stream){if(mine.locked==='on')await camLock();else await camUnlock()}
      render();toast('ห้องควบคุมปรับค่าแล้ว');beat(true);
    }
    const cmd=c['cmd_'+ROLE];
    if(cmd&&cmd.id!==ctrlDone('cmd'+ROLE+LOCK)){
      ctrlMark('cmd'+ROLE+LOCK,cmd.id);
      // an old order found when the page opens is not carried out (a reload order would otherwise reload forever)
      if(Date.now()-(cmd.n||0)<120000){
        if(cmd.op==='snap')snapSend();
        if(cmd.op==='upnow'&&ROLE==='timer'){UPWAIT=5000;UPERR='';upRun();toast('ห้องควบคุมสั่งอัปโหลดคลิปที่ค้าง')}
        if(cmd.op==='reload'){toast('ห้องควบคุมสั่งรีเฟรช');setTimeout(()=>location.reload(),800)}
      }
    }
  }catch(e){}
  CTRLBUSY=false;
}
setInterval(ctrlApply,5000);
// a small picture of what this device shows now, for the control room
function snapSend(){
  try{
    let src=null,w=384,h=216;
    if(ROLE==='timer'&&CV)src=CV;
    if(ROLE==='cam'){const v=$('#campv');if(v&&v.videoWidth){src=v;h=Math.round(w*v.videoHeight/v.videoWidth)}}
    if(!src)return;
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(src,0,0,w,h);
    const img=c.toDataURL('image/jpeg',0.6),key=LOCK+'_'+ROLE;
    if(CLOUD)window.PT_BACKEND?.snapSend?.(key,img);else ctrlBus?.postMessage({kind:'snap',key,d:{img,t:Date.now()}});
  }catch(e){}
}
// problems that appear and clear, kept as a running log, with a sound when a new one appears
function ctrlScan(){
  if(ROLE!=='staff')return;
  try{
    const now=CLOUD?nowS():Date.now(),cur={};
    Object.entries(STATUS).forEach(([k,d])=>{const age=d.t?(now-d.t)/1000:1e9,who=`สนาม ${d.field||'-'} · ${ROLE_NAME[d.role]||d.role}`;
      if(age>1800)return;
      if(age>150)cur[k+'|off']=who+': ออฟไลน์ (ปิดหน้าหรือเน็ตหลุด)';else devProblems(d).forEach(p=>cur[k+'|'+p]=who+': '+p)});
    if(CTRLSEEN){
      const at=new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'});let fresh=0;
      Object.keys(cur).forEach(k=>{if(!(k in CTRLSEEN)){CTRLLOG.unshift({at,txt:cur[k],bad:true});fresh++}});
      Object.keys(CTRLSEEN).forEach(k=>{if(!(k in cur))CTRLLOG.unshift({at,txt:CTRLSEEN[k]+' · แก้แล้ว',bad:false})});
      CTRLLOG=CTRLLOG.slice(0,40);
      if(fresh&&CTRLSOUND){noteSoundReady();noteSound(2)}
    }
    CTRLSEEN=cur;
  }catch(e){}
}
setInterval(ctrlScan,5000);
setInterval(()=>{if(CTRLAUTO&&ROLE==='staff')fieldsSorted().forEach(c=>ctrlCmd(c.field,'timer','snap'))},30000);

function vDevices(){
  const now=CLOUD?nowS():Date.now();
  const all=Object.entries(STATUS).map(([k,d])=>({k,...d,age:d.t?Math.max(0,(now-d.t)/1000):1e9}));
  const live=d=>d.age<=150,seen=d=>d.age<=600;
  const ago=a=>a<60?Math.round(a)+' วิ':a<3600?Math.round(a/60)+' นาที':a<86400?Math.round(a/3600)+' ชม.':'นานแล้ว';
  const issues=all.filter(live).flatMap(d=>devProblems(d).map(x=>({f:d.field,txt:`${ROLE_NAME[d.role]||d.role}: ${x}`})));
  const gone=all.filter(d=>d.age>3600);
  // one setting: what the control room asked for, else what the device reports, and whether the device has caught up
  const pick=(f,part,key,opts,label)=>{
    const want=CTRL[f]?.[part]?.[key],dev=all.filter(d=>d.field===f&&d.role===(part==='turn'?'timer':part)&&live(d)).map(d=>d.set?.[key])[0],cur=want??dev??'';
    return`<label class="cc"><span>${label}${want!=null&&dev!=null&&want!==dev?' <em>กำลังเปลี่ยน</em>':''}</span><select data-ctrl="${f}|${part}|${key}"><option value="" ${cur===''?'selected':''}>—</option>${opts.map(([v,t])=>`<option value="${v}" ${String(v)===String(cur)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`};
  const O={gfx:Object.entries(GFX_LIST).map(([k,v])=>[k,v.split(' · ')[0]]),qual:Object.entries(CAMQ).map(([k,q])=>[k,q.label.split(' · ')[1]||k]),fps:Object.keys(FPS_LIST).map(k=>[k,k+' fps']),
    audio:[['on','เปิด'],['off','ปิด']],src:[['webcam','เว็บแคม'],['phone','มือถือ']],shape:Object.entries(CAM_SHAPE),res:Object.keys(CAM_RES).map(k=>[k,k+'p']),cfps:[['30','30 fps'],['60','60 fps']],mode:[['smooth','ลื่น'],['sharp','คม']],locked:[['on','ล็อก'],['off','ปลด']],rot:[['0','0°'],['90','90° ขวา'],['180','180°'],['270','90° ซ้าย']],flip:[['off','ปกติ'],['on','กลับด้าน']]};
  const timerCtl=f=>[pick(f,'timer','gfx',O.gfx,'กราฟิก'),pick(f,'timer','src',O.src,'กล้อง'),pick(f,'timer','qual',O.qual,'ความชัด'),pick(f,'timer','fps',O.fps,'ความลื่น'),pick(f,'timer','audio',O.audio,'เสียง'),pick(f,'turn','rot',O.rot,'หมุนภาพ'),pick(f,'turn','flip',O.flip,'กลับด้าน')].join('');
  const camCtl=f=>[pick(f,'cam','shape',O.shape,'ทิศภาพ'),pick(f,'cam','res',O.res,'ความชัด'),pick(f,'cam','fps',O.cfps,'fps'),pick(f,'cam','mode',O.mode,'เน้น'),pick(f,'cam','locked',O.locked,'ล็อก')].join('');
  const led=(d,label)=>`<span class="led ${!d?'none':live(d)?(devProblems(d).length?'warn':'ok'):seen(d)?'warn':'off'}" title="${d?(live(d)?'ออนไลน์':'ออฟไลน์ '+ago(d.age)):'ยังไม่เปิด'}">${label}</span>`;
  const tile=c=>{
    const f=c.field,ds=all.filter(d=>d.field===f&&d.age<86400),one=r=>ds.filter(d=>d.role===r).sort((a,b)=>a.age-b.age)[0];
    const tl=one('timer'),cm=one('cam'),jg=one('judge'),t=timerOf(f),tm=t.state!=='idle'&&team(t.team)||queue(c.id)[0];
    const snap=SNAPS[f+'_timer']||SNAPS[f+'_cam'],probs=issues.filter(x=>x.f===f);
    const sc=t.state!=='idle'?liveScore(f):null;
    return`<div class="cr-tile ${probs.length?'bad':''} ${S.ui.crHi===f?'hi':''}" id="crtile-${f}">
      <div class="cr-head"><b class="cr-letter">${f}</b><span class="cr-what">${esc(S.comps[c.comp].tag)}<br>${esc(c.level)}</span><span class="cr-leds">${led(tl,'จับเวลา')}${led(cm,'กล้อง')}${led(jg,'กรรมการ')}</span></div>
      <div class="cr-pic" id="crpic-${f}">${snap?`<img src="${snap.img}" alt="ภาพสนาม ${f}"><span class="cr-age">${ago(Math.max(0,(now-snap.t)/1000))}ที่แล้ว</span>`:'<span class="cr-nopic">ยังไม่มีภาพ</span>'}
        ${tl?.rec?'<span class="cr-rec">● REC</span>':''}</div>
      <div class="cr-live"><div><b>${tm?esc(tm.name):'ไม่มีทีม'}</b><small>${tm?tm.id:''}${t.state==='run'?' · กำลังแข่ง':t.state==='stop'?' · รอส่งคะแนน':' · รอเริ่ม'}</small></div>
        <span class="cr-clock mono" ${t.state!=='idle'?`data-tm="${f}"`:''}>${fmtMs(tElapsed(t))}</span><span class="cr-score mono">${sc??'–'}</span></div>
      ${probs.length?`<div class="devp">${probs.map(p=>`<span>${esc(p.txt)}</span>`).join('')}</div>`:''}
      <div class="cr-info">${tl?`${tl.drive?(tl.upQ?'⤴ ค้าง '+tl.upQ:'⤴ ครบ'):'⤴ ยังไม่ตั้งไดรฟ์'} · 🎙 ${tl.sound&&tl.sound!=='ปิดอยู่'?(/มือถือ/.test(tl.sound)?'มือถือ':'เครื่อง'):'ปิด'}${tl.camReal?' · '+esc(tl.camReal.split(' (')[0].split(' · ')[0]):''}`:'ยังไม่เปิดหน้าจับเวลา'}</div>
      <div class="cr-act">
        <button class="btn sm pri" data-act="ctrlopen" data-f="${f}" title="ตั้งค่าสนามนี้">⚙ ตั้งค่า</button>
        <button class="btn sm" data-act="ctrlcmd" data-f="${f}" data-t="${tl&&live(tl)?'timer':'cam'}" data-op="snap" title="ขอภาพล่าสุด">📷 ภาพ</button>
        <button class="btn sm" data-act="ctrlcmd" data-f="${f}" data-t="timer" data-op="upnow" ${tl?.upQ||tl?.upFail?'':'disabled'} title="อัปโหลดคลิปที่ค้างขึ้นไดรฟ์">⤴ คลิป${tl?.upQ?' '+tl.upQ:''}</button>
        <button class="btn sm" data-act="ctrlcmd" data-f="${f}" data-t="timer" data-op="reload" ${t.state==='run'?'disabled title="กำลังแข่ง รีเฟรชแล้วคลิปจะขาด"':'title="รีเฟรชหน้าจับเวลา"'}>↻ รีเฟรช</button>
      </div></div>`};
  const allPick=(part,key,opts,label)=>`<label class="cc"><span>${label}</span><select data-ctrl="*|${part}|${key}"><option value="">—</option>${opts.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join('')}</select></label>`;
  // the settings side panel: one field, or every field at once
  const cf=S.ui.crField,drawer=!cf?'':cf==='*'?`<div class="cr-drawer"><div class="row between"><h3>ตั้งค่าทุกสนาม</h3><button class="btn sm" data-act="ctrlclose">✕ ปิด</button></div>
      <p class="small muted" style="margin:0">ใช้กับทั้ง ${fieldsSorted().length} สนามทันที · สนามที่กำลังแข่งจะเปลี่ยนหลังจบรอบ</p>
      <div class="cr-grp"><b>จุดจับเวลา</b><div class="cr-ctl">${allPick('timer','gfx',O.gfx,'กราฟิก')}${allPick('timer','src',O.src,'กล้อง')}${allPick('timer','qual',O.qual,'ความชัด')}${allPick('timer','fps',O.fps,'ความลื่น')}${allPick('timer','audio',O.audio,'เสียง')}</div></div>
      <div class="cr-grp"><b>กล้อง</b><div class="cr-ctl">${allPick('cam','shape',O.shape,'ทิศภาพ')}${allPick('cam','res',O.res,'ความชัด')}${allPick('cam','fps',O.cfps,'fps')}${allPick('cam','mode',O.mode,'เน้น')}${allPick('cam','locked',O.locked,'ล็อก')}</div></div></div>`
    :(()=>{const c=cls(fieldsSorted().find(x=>x.field===cf)?.id),run=timerOf(cf).state==='run';return`<div class="cr-drawer"><div class="row between"><h3>ตั้งค่า สนาม ${cf}${c?' · '+esc(S.comps[c.comp].tag)+' '+esc(c.level):''}</h3><button class="btn sm" data-act="ctrlclose">✕ ปิด</button></div>
      ${run?'<div class="callout warn small">สนามนี้กำลังแข่ง จุดจับเวลาจะปรับหลังจบรอบ</div>':''}
      <div class="cr-grp"><b>จุดจับเวลา</b><div class="cr-ctl">${timerCtl(cf)}</div>
        <div class="row"><button class="btn sm" data-act="ctrlcmd" data-f="${cf}" data-t="timer" data-op="snap">📷 ภาพจุดจับเวลา</button><button class="btn sm" data-act="ctrlcmd" data-f="${cf}" data-t="timer" data-op="upnow">⤴ อัปโหลดคลิปค้าง</button><button class="btn sm" data-act="ctrlcmd" data-f="${cf}" data-t="timer" data-op="reload" ${run?'disabled':''}>รีเฟรช</button></div></div>
      <div class="cr-grp"><b>กล้อง</b><div class="cr-ctl">${camCtl(cf)}</div>
        <div class="row"><button class="btn sm" data-act="ctrlcmd" data-f="${cf}" data-t="cam" data-op="snap">📷 ภาพกล้อง</button><button class="btn sm" data-act="ctrlcmd" data-f="${cf}" data-t="cam" data-op="reload">รีเฟรช</button></div></div></div>`})();
  return`<div class="cr ${cf?'drawer-open':''}">
    <div class="cr-top">
      <div class="cr-title"><h2>ห้องควบคุม</h2><span class="small muted">ออนไลน์ ${all.filter(live).length} เครื่อง · อัปเดตทุก 5 วิ</span></div>
      <div class="cr-sum ${issues.length?'bad':'ok'}">${issues.length?`⚠ มีปัญหา ${issues.length} จุด`:all.some(live)?'✓ ทุกเครื่องปกติ':'ยังไม่มีเครื่องออนไลน์'}</div>
      <div class="cr-tools"><button class="btn sm pri" data-act="ctrlopen" data-f="*">⚙ ตั้งค่าทุกสนาม</button><button class="btn sm" data-act="ctrlsnapall">ดูภาพทุกสนาม</button>
        <button class="btn sm" data-act="ctrlauto" aria-pressed="${CTRLAUTO}">${CTRLAUTO?'■ หยุดอัปเดตภาพ':'อัปเดตภาพทุก 30 วิ'}</button>
        <button class="btn sm" data-act="ctrlsound" aria-pressed="${CTRLSOUND}">${CTRLSOUND?'🔔 เสียงเตือน':'🔕 เสียงเตือน'}</button>
        ${gone.length?`<button class="btn sm" data-act="devclean">ลบเครื่องที่ออฟไลน์ (${gone.length})</button>`:''}</div>
    </div>
    ${issues.length?`<div class="cr-issues">${issues.map(x=>`<button data-act="crgo" data-f="${x.f}"><b>สนาม ${x.f||'-'}</b> ${esc(x.txt)}</button>`).join('')}</div>`:''}
    <div class="cr-grid">${fieldsSorted().map(tile).join('')}</div>
    <div class="cr-body"><div class="panel cr-log"><h3>เหตุการณ์</h3>${CTRLLOG.length?CTRLLOG.map(l=>`<div class="${l.bad?'bad':'ok'}"><span class="mono">${l.at}</span> ${esc(l.txt)}</div>`).join(''):'<p class="small muted" style="margin:0">ยังไม่มีเหตุการณ์</p>'}</div></div>
    ${drawer}
  </div>`;
}

/* ---------- on air: matches recorded by RoboArena, played out through OBS ---------- */
// RoboArena writes one folder per team: <match>.match.json (result and timeline) beside the clip it names; they reach this
// computer through a Google Drive folder kept on disk. OBS plays the clip itself (Media Source "PT คลิป"); the clip already
// carries RoboArena's match graphics, so ours (Browser Source "PT กราฟิก" = overlay.html) show only between clips, drawn in
// RoboArena's look. This page is the desk: it reads the folder, keeps the queue, and drives OBS through obs-websocket.
const OA_SCENE='PT รีเพลย์',OA_CAM='PT กล้องเดิน',OA_BREAK='PT พักเบรก',OA_CLIP='PT คลิป',OA_GFX='PT กราฟิก',OA_ADS='PT โฆษณา',OA_MUSIC='PT เพลง',OA_STING='PT เสียงคั่น',OA_ADVID='PT วิดีโอโฆษณา';
// the ads sit in this window of the 1920×1080 break screen; overlay.html leaves the same window see-through
const OA_ADBOX={x:800,y:200,w:1040,h:585};
// what the window beside the countdown shows (board.html, source "PT ตาราง"): the ads; the KidsBiT bracket from RoboArena;
// the standings of the solo programmes from what we have aired; or the fields live right now from RoboArena
const OA_BOARD='PT ตาราง',OA_SHOW={ads:'โฆษณา',bracket:'สายการแข่ง KidsBiT',rank:'อันดับ (ที่ออกอากาศแล้ว)',live:'สดจากสนาม ⚠️ บอกผลก่อนคลิป',broll:'บรรยากาศในงาน (คลิปและภาพในโฟลเดอร์ broll)'};
const OA_REGION={C:'central',S:'south',E:'east',N:'north',NE:'northeast'};
// the sound folder holds three files with fixed names: the break bed (loops), the card sting, the show opener
const OA_SND={loop:'pt_loop.wav',sting:'pt_sting.wav',open:'pt_open.wav'};
const OA_BRK={break:'พักการแข่งขัน',match:'ก่อนเริ่มแข่ง',live:'ก่อนเริ่มไลฟ์'};
// break music: the file in the sound folder, picked per break
const OA_BGM={'':'ไม่มีเพลง','pt_loop.wav':'สดใส ปลุกใจ','pt_loop_chill.wav':'ชิลล์ (vaportrap)','pt_loop_house.wav':'แดดเช้า (house)','pt_loop_wave.wav':'ลอยๆ (wave)','pt_loop_hiphop.wav':'ฮิปฮอป (boom-bap)','pt_loop_funk.wav':'ฟังก์ (funk)','pt_loop_ca.wav':'มืดๆ เท่ๆ (alt-R&B)'};
// tools/studio_helper.py on this computer keeps copies of the clips that OBS can jump inside
// the graphics come in ten looks (themes/<name>.html, one contract: themes/CONTRACT.md); the desk's dropdown picks one
const OA_THEMES={sports:'ทีวีกีฬา',esports:'อีสปอร์ต',minimal:'มินิมอล',thaitv:'ทีวีไทย',arcade:'อาร์เคด',poster:'โปสเตอร์',blueprint:'บลูพรินต์',playful:'เด็กสนุก',cinema:'ภาพยนตร์',light:'สว่าง'};
// the camera's corner in the cinema look: the company name in faint text, or the LIVE box it had before
const OA_BUGS={text:'PT ROBOTICS จาง',live:'LIVE + ชื่อสนาม'};
const OA_HELPER='http://127.0.0.1:8788',OA_FIELDLIVE='http://127.0.0.1:8789',OA_WHEP='http://127.0.0.1:8889';
// the walking camera (DJI Osmo Pocket 4P through the Mimo app) sends RTMP to MediaMTX on this computer
// (rtmp://<this computer>:1935/live/osmo); OBS reads it back over RTSP, which carries the camera's H.265 picture well
const OA_OSMO='PT Osmo',OA_OSMO_URL='rtsp://127.0.0.1:8554/live/osmo';
// the phone as the walking camera: our own camera page, no app (see #cam-ROAM / #rx-ROAM)
// RoboArena's field cameras: their Live Hub on this computer, our receiver page fields.html in its own scene;
// the desk picks which field is big, the page reports what it has
const OA_FIELD='PT สนามสด',OA_FIELDS='PT ภาพสนาม';
const OA_PHONE='PT มือถือ',oaSite=()=>location.origin+location.pathname+location.search;
const OA={H:null,hsig:'',files:[],webm:[],stable:new Set(),ipSeen:'',list:[],order:[],played:new Set(),bad:new Map(),auto:true,delay:0,prog:'all',skipSetup:true,cur:null,nextM:null,phase:'idle',err:'',
  ws:'ws://127.0.0.1:4455',pw:'',theme:'sports',bug:'text',ads:'',advid:'',snd:'',credit:'',brk:null,cache:{},helperOk:false,hlGroup:'',hlRound:1,hl:null,brkMode:'break',brkMin:5,brkAuto:true,brkHl:false,brollVol:0,blocks:true,progOrder:[],block:'',blockShown:'',brkShow:'ads',board:null,boardHas:false,boardErr:'',boardAt:0,boardSig:'',sfx:false,bgm:'pt_loop.wav',obsWant:false,field:{main:'',layout:'big'},fl:null,obsState:'off',obsErr:'',scene:'',stat:null,hold:false,offAir:false,shown:0,cursor:0,dur:0,paused:false,gen:0,waitAt:0,waitFn:null};
try{const k=JSON.parse(localStorage.getItem('ptarena:oa')||'{}');OA.order=k.order||[];OA.played=new Set(k.played||[]);OA.auto=k.auto!==false;OA.delay=k.delay||0;OA.prog=k.prog||'all';OA.skipSetup=k.skipSetup!==false;OA.tests=!!k.tests;
  OA.ws=k.ws||OA.ws;OA.pw=k.pw||'';OA.ipSeen=k.ipSeen||'';OA.obsWant=!!k.obsWant;
  if(k.field&&typeof k.field.main==='string')OA.field={main:k.field.main,layout:k.field.layout==='one'?'one':'big'};
  OA.ads=k.ads||'';OA.advid=k.advid||'';OA.snd=k.snd||'';OA.credit=k.credit||'';OA.brkMode=k.brkMode||'break';OA.brkMin=k.brkMin||5;OA.brkAuto=k.brkAuto!==false;OA.brkHl=k.brkHl===true;OA.brollVol=Math.max(0,Math.min(100,+k.brollVol||0));OA.blocks=k.blocks!==false;OA.progOrder=Array.isArray(k.progOrder)?k.progOrder.filter(x=>typeof x==='string'):[];OA.brkShow=k.brkShow in OA_SHOW?k.brkShow:'ads';OA.sfx=k.sfx===true;OA.bgm=k.bgm in OA_BGM?k.bgm:'pt_loop.wav';OA.theme=k.theme in OA_THEMES?k.theme:'sports';OA.bug=k.bug in OA_BUGS?k.bug:'text'}catch(e){}
const oaKeep=()=>{try{localStorage.setItem('ptarena:oa',JSON.stringify({order:OA.order,played:[...OA.played],auto:OA.auto,delay:OA.delay,prog:OA.prog,skipSetup:OA.skipSetup,tests:OA.tests,ws:OA.ws,pw:OA.pw,ipSeen:OA.ipSeen,obsWant:OA.obsWant,field:OA.field,ads:OA.ads,advid:OA.advid,snd:OA.snd,credit:OA.credit,brkMode:OA.brkMode,brkMin:OA.brkMin,brkAuto:OA.brkAuto,brkHl:OA.brkHl,brollVol:OA.brollVol,blocks:OA.blocks,progOrder:OA.progOrder,brkShow:OA.brkShow,sfx:OA.sfx,bgm:OA.bgm,theme:OA.theme,bug:OA.bug}))}catch(e){}};
const oaGroup=m=>`${m.prog} · สนาม ${m.field}`;
// the queue's small line: the round, or the stage when a match has no round number; nothing rather than a bare "ROUND"
const oaRoundTag=m=>m.round!==''&&m.round!=null?' · ROUND '+esc(m.round):m.stageName?' · '+esc(m.stageName):m.stage?' · STAGE '+esc(m.stage):'';
const oaTime=v=>{const t=typeof v==='number'?v:new Date(v||0).getTime();return isFinite(t)?t:0};

// the only place that knows RoboArena's file layout: if their files change, only this changes.
// Everything is turned into plain strings and numbers here, so nothing from a file reaches the page as markup.
function oaParse(d,rel){
  if(d&&d.schemaVersion===1&&d.recordingId&&Array.isArray(d.participants))return oaParseRec(d,rel);
  if(d&&d.format==='pt-arena-result/1')return oaParseH2H(d,rel);
  const m=d.match||{},r=d.result||d.latestScore||{},ev=Array.isArray(d.timeline)?d.timeline:[],at=t=>ev.find(e=>e.type===t);
  const sub=ev.filter(e=>e.type==='result-submitted').pop(),num=(v,f=0)=>isFinite(+v)&&v!==null&&v!==''?+v:f,str=v=>v==null?'':String(v);
  return{id:str(d.matchId||m.id),team:str(m.team||r.team),teamId:str(m.teamId||r.teamId),school:str(m.school||r.school),field:str(m.field||r.field||'-'),round:num(m.round||r.round,1),
    prog:str(d.rules?.name||m.competition),comp:str(m.competition||r.competition),
    missions:(d.rules?.missions||[]).map(x=>({id:str(x.id),label:str(x.label),pts:num(x.pts),max:num(x.max)})),
    total:num(r.total??sub?.total),items:r.items||{},retry:num(r.retry),ms:num(r.ms??m.ms),ok:!!r.submitted,at:oaTime(r.submittedAt||sub?.at||d.createdAt),
    // when the run starts and ends inside the clip, and every score change with the total it made
    start:num(at('match-started')?.videoMs,0),end:(v=>v==null?null:num(v))(ev.find(e=>e.type==='phase-changed'&&e.phase==='finished')?.videoMs??at('session-ended')?.videoMs),
    steps:ev.filter(e=>e.type==='score-adjusted'&&e.videoMs!=null&&!e.afterVideo).map(e=>({v:num(e.videoMs),total:num(e.total)})).sort((a,b)=>a.v-b.v),
    file:str(d.video?.file),vok:d.video?.status==='saved',rel}}
// RoboArena's matches are two teams in one clip, decided by win or lose. The result file it uploads beside each clip
// follows the format we handed over (handoff/roboarena-result): one file per clip, named like the clip.
// A match is keyed by its clip's file name, so a clip that shows up before its result file keeps its place in the queue.
const oaKey=f=>'clip:'+String(f).replace(/\.[^.]*$/,'');
function oaParseH2H(d,rel){
  const num=(v,f=0)=>isFinite(+v)&&v!==null&&v!==''?+v:f,str=v=>v==null?'':String(v);
  const teams=(Array.isArray(d.teams)?d.teams:[]).slice(0,2).map(t=>({teamId:str(t.teamId),name:str(t.name||t.teamId),school:str(t.school),
    score:t.score==null||t.score===''?null:num(t.score),timeMs:t.timeMs==null?null:num(t.timeMs),winner:t.winner===true}));
  const clip=str(d.clip),w=teams.find(t=>t.winner),named=oaClipName(clip);
  // there are no draws: no winner named = no result card
  return{id:oaKey(clip),h2h:true,teams,team:teams.map(t=>t.name).join(' vs '),teamId:teams.map(t=>t.teamId).join(' vs '),school:'',
    field:str(d.field||'-'),round:num(d.round,named?.round||1),prog:str(d.competition||named?.comp||''),comp:'',missions:[],items:{},retry:0,
    total:w&&w.score!=null?w.score:'',ms:w?.timeMs||0,ok:d.confirmed===true,at:oaTime(d.confirmedAt)||named?.at||0,
    start:num(d.startMs,0),end:d.endMs==null?null:num(d.endMs),steps:[],file:clip,vok:true,noResult:!w,rel}}
// RoboArena's own file beside each clip, <recordingId>.recording.json (schemaVersion 1): who raced, the programme, field and
// round, when the run started and stopped, and whether the result is confirmed. The clip is the .webm or .mp4 whose name
// ends in __<recordingId>. One run can come as two recordings (recordingView: the picture before and after it is
// straightened); only the straightened one goes in the queue. A recording another attempt replaced is skipped. Who won is read from participants[].winner
// when the file carries it; without it there is no result card, only the clip.
function oaParseRec(d,rel){
  const num=(v,f=0)=>isFinite(+v)&&v!==null&&v!==''?+v:f,str=v=>v==null?'':String(v),t=v=>{const x=Date.parse(v);return isFinite(x)?x:null};
  const id=str(d.recordingId),tails=['.webm','.mp4'].map(e=>('_'+id+e).toLowerCase()),dir=rel.join('/'),view=d.recordingView||{};
  const clip=OA.webm.find(x=>tails.some(e=>x.toLowerCase().endsWith(e))&&x.slice(0,x.lastIndexOf('/')+1)===(dir?dir+'/':''))||'';
  // RoboArena wiped this result (the match was reset and run again): it is gone, like one replaced by a later attempt
  const replaced=d.resultStatus==='historical-reset'||!!d.supersededByAttemptId||!!(d.currentAttemptId&&d.attemptId&&d.currentAttemptId!==d.attemptId);
  const teams=d.participants.map(p=>({teamId:str(p.teamId),name:str(p.team||p.teamId),school:str(p.school),side:str(p.side),
    score:p.score==null||p.score===''?null:num(p.score),timeMs:p.timeMs==null?null:num(p.timeMs),winner:p.winner===true,vside:str(p.videoSide),
    sw:p.seriesWins==null?null:num(p.seriesWins),swin:p.seriesWinner===true}));
  // left of the picture first, so the names sit on the side each robot runs
  const sideAt=x=>/^left$/i.test(x.vside)?0:/^right$/i.test(x.vside)?1:/^(left|a)$/i.test(x.side)?0:/^(right|b)$/i.test(x.side)?1:0.5;teams.sort((a,b)=>sideAt(a)-sideAt(b));
  const rec=t(d.recordingCreatedAt),go=t(d.matchStartedAt),stop=t(d.matchStoppedAt);
  const clipAt={start:rec!=null&&go!=null?Math.max(0,go-rec):0,end:rec!=null&&stop!=null?Math.max(0,stop-rec):null};
  const ok=d.resultStatus==='confirmed'&&d.verified!==false&&!replaced,at=t(d.confirmedAt)||rec||0;
  const series=d.series&&d.series.bestOf>1?{game:num(d.series.game,1),bestOf:num(d.series.bestOf),wins:teams.map(x=>x.sw==null?0:x.sw),winner:(teams.find(x=>x.swin)||{}).name||''}:null;
  const common={id:'rec:'+id,rec:true,replaced,set:str(view.recordingSetId),view:str(view.view),matchId:str(d.matchId),field:str(d.fieldName||d.fieldId||'-'),round:d.round==null&&d.stage!=null?'':num(d.round,1),stage:d.stage==null?'':str(d.stage),stageName:str(d.stageName),series,
    prog:str(d.competitionName||String(d.competition||'').toUpperCase()),comp:str(d.competition),matchNo:d.matchNo==null||d.matchNo===''?'':str(d.matchNo),
    missions:[],items:{},steps:[],ok,at,...clipAt,file:clip.split('/').pop(),vok:!!clip,rel};
  // kind "solo" (RoboArena's word): one team runs alone and is judged on its own score and time, no winner;
  // its result card is the one-team card, without a score in the file there is no card
  if(d.kind==='solo'||teams.length===1){const p=d.participants[0]||{},x=teams[0]||{name:'',teamId:'',school:'',score:null,timeMs:null};
    return{...common,team:x.name,teamId:x.teamId,school:x.school,total:x.score==null?'':x.score,retry:num(p.retry,0),
      ms:x.timeMs!=null?x.timeMs:(go!=null&&stop!=null?stop-go:0),noResult:x.score==null}}
  // kind "pair": two teams in one clip; there are no draws, so a file that names no winner has no result yet
  const w=teams.find(x=>x.winner);
  return{...common,h2h:true,noResult:!w,teams,team:teams.map(x=>x.name).join(' vs '),teamId:teams.map(x=>x.teamId).join(' vs '),school:'',
    total:w&&w.score!=null?w.score:'',ms:go!=null&&stop!=null?stop-go:0,retry:0}}
// what a clip's own name tells: <programme>_<match>_<team A>_vs_<team B>_<round>_<time>_... (team codes only, no names or result)
function oaClipName(f){
  const x=/^([a-z0-9]+)_([0-9a-f-]{36})_(.+?)_vs_(.+?)_(\d+)_(\d{4}-\d\d-\d\d)T(\d\d)_(\d\d)_(\d\d)_(\d+)Z_/i.exec(String(f));
  if(!x)return null;
  return{comp:x[1].toUpperCase(),a:x[3],b:x[4],round:+x[5],at:Date.parse(`${x[6]}T${x[7]}:${x[8]}:${x[9]}.${x[10]}Z`)||0};
}
// a clip without a result file: it can still go on air, named by the team codes in its file name, with no result card
function oaBare(path){
  const parts=path.split('/'),file=parts.pop(),n=oaClipName(file);if(!n)return null;
  return{id:oaKey(file),h2h:true,bare:true,teams:[{teamId:n.a,name:n.a,winner:false},{teamId:n.b,name:n.b,winner:false}],team:n.a+' vs '+n.b,teamId:n.a+' vs '+n.b,
    school:'',field:'-',round:n.round,prog:n.comp,comp:'',missions:[],items:{},retry:0,total:'',ms:0,ok:true,at:n.at,start:0,end:null,steps:[],file,vok:true,rel:parts}}
// tools/studio_helper.py (started by open_Studio.cmd) reads the match folder for the desk and hands over every result
// file, as it is, and which files have stopped growing. The match folder is set only there.
function oaScan(){
  const out=new Map(),gone=[];
  // RoboArena uploads its trial recordings into folders named for tests ("RoboArena LAB - isolated test recordings",
  // "Integration Tests"); the real ones sit at the top. Those stay off the queue unless the desk asks for them, for a rehearsal.
  const test=r=>/test|lab/i.test(r[0]||'');
  for(const f of OA.files){if(test(f.rel)&&!OA.tests)continue;try{const m=oaParse(JSON.parse(f.text),f.rel);m.src=String(f.name||'');const o=out.get(m.id);if(m.rec&&m.replaced)gone.push(m.id.slice(4).toLowerCase());
    if(m.id&&(m.file||m.rec)&&!m.replaced&&(!o||(/\.recording\.json$/i.test(m.src)&&!/\.recording\.json$/i.test(o.src))))out.set(m.id,m)}catch(e){}}
  // a result file whose clip has not arrived yet waits; a clip whose result file has not arrived plays on its own
  const clips=new Set(OA.webm);
  // the clip of a dropped result stays out too: it must not come back as a clip with no result
  const recIds=[...[...out.values()].filter(m=>m.rec).map(m=>m.id.slice(4).toLowerCase()),...gone].filter(Boolean);
  // two pictures of one run: the straightened one (after-perspective) stays, the other is left out
  const best=new Set([...out.values()].filter(m=>m.set&&m.view==='after-perspective').map(m=>m.set));
  for(const[k,m]of out)if(m.set&&best.has(m.set)&&m.view!=='after-perspective')out.delete(k);
  for(const m of out.values())if(m.h2h)m.vok=!!m.file&&clips.has(oaRel(m));
  const mine=new Set([...out.values()].filter(m=>m.file).map(oaRel));
  for(const p of OA.webm){if(test(p.split('/').slice(0,-1))&&!OA.tests)continue;const low=p.toLowerCase();if(recIds.some(i=>low.includes(i)))continue;const b=oaBare(p);if(b&&!mine.has(p)&&!out.has(b.id))out.set(b.id,b)}
  // Drive brings the small result file long before the clip: a clip counts only once it is on disk and has stopped growing
  for(const m of out.values())m.synced=OA.stable.has(oaRel(m))||!!oaCopy(m);
  OA.list=[...out.values()].sort((a,b)=>a.at-b.at);
  // a programme lock left over from other matches (a rehearsal, another venue) would hide the whole queue while the
  // dropdown shows "ทุกรายการ": a lock on a programme that is not in the list any more is let go
  if(OA.prog!=='all'&&OA.list.length&&!OA.list.some(m=>oaGroup(m)===OA.prog)){OA.prog='all';oaKeep()}
  let grew=false;for(const m of OA.list)if(!OA.order.includes(m.id)){OA.order.push(m.id);grew=true}
  if(grew||!OA.newAt)OA.newAt=Date.now();
  if(grew)oaKeep();
  // the page is drawn again only when something about the matches changed, so a button is never swapped under the mouse
  const sig=OA.list.map(m=>m.id+m.ok+m.vok+m.synced+m.total+oaReady(m)).join();
  if(sig!==OA.sig){OA.sig=sig;oaDraw()}
  // a match that has just come in starts by itself when the stream is sitting on the break card
  if(OA.auto&&OA.wantRun&&OA.phase==='idle'&&!OA.hold&&OBS.ok)oaNext();
}
// what goes out next: confirmed, clip on disk, old enough for the hold-back, not played, did not fail, in the chosen programme
const oaReady=m=>m.ok&&m.vok&&m.synced&&!OA.bad.has(m.id)&&Date.now()-m.at>=OA.delay*60000;
// while recording as batches, only the file being recorded is queued, in its own order
const oaQueueRaw=()=>(OA.batch?OA.batch.list:OA.order).map(id=>OA.list.find(m=>m.id===id)).filter(m=>m&&!OA.played.has(m.id)&&(OA.prog==='all'||oaGroup(m)===OA.prog));
// Several fields race at once, so clips arrive mixed. On air they go out in blocks, one programme at a time:
// the block on air carries on while it has a clip ready; then the next programme in the desk's order that has at least
// OA_BLOCK_MIN ready (else any that has one). Inside a block: round by round, in bracket order, then as queued.
// Anything wrong in here and the queue falls back to the plain order: the show never stops for the sorting.
const OA_BLOCK_MIN=3,OA_BLOCK_WAIT=15*60000;
const oaProgs=()=>{const seen=[...new Set(OA.list.map(m=>m.prog).filter(Boolean))];
  return[...OA.progOrder.filter(p=>seen.includes(p)),...seen.filter(p=>!OA.progOrder.includes(p))]};
function oaBlockPick(q){
  const ready=q.filter(oaReady),n=p=>ready.filter(m=>m.prog===p).length,order=oaProgs();
  if(OA.block&&n(OA.block)>0)return OA.block;
  const i=order.indexOf(OA.block),rot=i<0?order:[...order.slice(i+1),...order.slice(0,i+1)];
  // a small programme (one or two teams) never waits for ever: once its oldest ready clip has waited OA_BLOCK_WAIT, it goes next
  const waited=p=>ready.filter(m=>m.prog===p).some(m=>Date.now()-(m.at||0)>=OA_BLOCK_WAIT);
  return rot.find(p=>n(p)>0&&waited(p))||rot.find(p=>n(p)>=OA_BLOCK_MIN)||rot.find(p=>n(p)>0)||OA.block||order[0]||'';
}
function oaBracketPos(){
  const pos={};let k=0;
  try{Object.values(OA.board?.brackets||{}).forEach(br=>[...(br.groups||[]).flatMap(g=>g.rounds||[]).sort((a,b)=>(a.round||0)-(b.round||0)),...(br.finals||[])]
    .forEach(r=>(r.matches||[]).forEach(m=>{pos[m.id]=k++})))}catch(e){}
  return pos;
}
function oaQueue(){
  const q=oaQueueRaw();if(!OA.blocks||OA.batch||q.length<2)return q;
  try{
    const at=Object.fromEntries(OA.order.map((id,i)=>[id,i])),bp=oaBracketPos(),rnd=m=>m.round===''?99:+m.round||0;
    const inBlock=(a,b)=>rnd(a)-rnd(b)||(bp[a.matchId]??1e6)-(bp[b.matchId]??1e6)||at[a.id]-at[b.id];
    const order=oaProgs(),first=oaBlockPick(q),i=order.indexOf(first),rot=i<0?order:[...order.slice(i),...order.slice(0,i)];
    // a match without a programme name still plays, after the blocks
    const out=[...rot.flatMap(p=>q.filter(m=>m.prog===p).sort(inBlock)),...q.filter(m=>!m.prog||!order.includes(m.prog))];
    return out.length===q.length?out:q;
  }catch(e){console.warn('queue blocks',e);return q}
}
// walking phones: what the receiver page in OBS reports (live, shown), and the desk's pick
const OAROAM={live:[],shown:'',pick:'',t:0,k:'',un:null};
function oaRoamWatch(){if(OAROAM.un)return;ROAMS.forEach(c=>fcWatch(c,ctlCh(c,'')));OAROAM.un=rtcWatch(ROAMCTL,d=>{if(!d)return;Object.assign(OAROAM,{live:d.live??OAROAM.live,shown:d.shown??OAROAM.shown,pick:d.pick??OAROAM.pick,t:d.t??OAROAM.t});const k=JSON.stringify([OAROAM.live,OAROAM.shown,OAROAM.pick]);if(k!==OAROAM.k){OAROAM.k=k;oaDraw()}})||null}
/* Viewers' channels: watch.html shows the ones switched on here. The whole list lives in one public document (app/watch);
   in sample mode it stays in this browser. The tables follow RoboArena's field list for the Northeastern event. */
const WATCH_CHS=[{id:'main',name:'รายการหลัก',sub:'บรรยากาศภายในงาน'},{id:'T1',name:'KidsBiT',sub:'ประถม · มัธยม'},{id:'T2',name:'กู้ภัย',sub:'ประถม · มัธยม สนาม A'},
  {id:'T3',name:'ดิลิฟเวอร์ลี่',sub:'ประถม · มัธยมต้น'},{id:'T4',name:'กู้ภัย',sub:'มัธยม สนาม B'},{id:'T5',name:'ดิลิฟเวอร์ลี่',sub:'มัธยมปลาย'}];
const WATCH_KEY='ptarena:watch',watchYt=u=>(/^https:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|embed\/)|studio\.youtube\.com\/video\/|youtu\.be\/)([\w-]{11})(?![\w-])/.exec(u||'')||[])[1];
const OAW={chs:null,past:[],un:null};
const oawTake=d=>{const past=Array.isArray(d?.past)?d.past:[],moved=JSON.stringify(past)!==JSON.stringify(OAW.past);OAW.past=past;const next=WATCH_CHS.map(c=>{const o=d?.channels?.find(x=>x.id===c.id);return{...c,url:o?.url||'',on:!!o?.on}});
  if(!moved&&JSON.stringify(next)===JSON.stringify(OAW.chs))return;OAW.chs=next;oaDraw()};
function oawWatch(){
  if(OAW.un)return;
  if(CLOUD){OAW.un=window.PT_BACKEND?.watchOn(oawTake)||null;return}
  const read=()=>{let d=null;try{d=JSON.parse(localStorage.getItem(WATCH_KEY))}catch(e){}oawTake(d)};
  OAW.un=()=>{};addEventListener('storage',e=>{if(e.key===WATCH_KEY)read()});setTimeout(read);
}
// every live that is opened is kept for "ดูย้อนหลัง" on the viewers' page, which shows it once it is no longer on air
const thaiDay=()=>new Date(nowS()+7*3600000).toISOString().slice(0,10),thaiTime=()=>new Date(nowS()+7*3600000).toISOString().slice(11,16);
const oawKeep=()=>OAW.chs.forEach(c=>{const yt=c.on&&watchYt(c.url);if(yt&&!OAW.past.some(p=>p.yt===yt))OAW.past=[...OAW.past,{yt,day:thaiDay(),at:thaiTime(),ch:c.id,name:c.name,sub:c.sub}]});
const oawSave=()=>{oawKeep();const d={channels:OAW.chs,past:OAW.past};if(CLOUD)window.PT_BACKEND?.watchSend(d);else try{localStorage.setItem(WATCH_KEY,JSON.stringify(d))}catch(e){}};
const oawBad=c=>!!c.url&&!watchYt(c.url);
/* Field lives: the phone page leaves its request in the database, this page hands it to the sender on the live computer
   and puts the answer back; the picture itself goes phone → that computer → YouTube and never through this page.
   Only the desk opened on the live computer can reach the sender, so any other desk just sees the switches. */
const OAF={miss:0,s:null,un:null,at:0,busy:{},keys:null,asking:false};
// the sender on the live computer still calls field T5 by its first name, T7
const oafCh=ch=>ch==='T5'?'T7':ch;
const oafPost=(what,ch,q,body)=>fetch(OA_FIELDLIVE+'/'+what+'?ch='+oafCh(ch)+(q||''),{method:'POST',headers:{'Content-Type':'text/plain'},body:body||''});
function oafListen(){
  // a field's phone can come in two ways: the link with a key, or the plain link with the staff code
  const on=(ch,at,ctl)=>{fcWatch(ch,ctl);return rtcWatch(at,async d=>{
    if(!OAF.s?.receiver||!d?.offer||!d.sid||d.asid===d.sid||OAF.busy[at]===d.sid||Date.now()-(d.t||0)>120000)return;
    OAF.busy[at]=d.sid;
    try{const r=await oafPost('offer',ch,'&sid='+encodeURIComponent(d.sid),d.offer);if(r.ok)rtcSend(at,{answer:await r.text(),asid:d.sid})}catch(e){}
    OAF.busy[at]='';
  })};
  if(!OAF.un)OAF.un=FIELDCAMS.map(ch=>on(ch,ch,ctlCh(ch,'')));
  if(!OAF.keys&&!OAF.asking){OAF.asking=true;
    camLinks().then(k=>{OAF.keys=k;FIELDCAMS.forEach(ch=>on(ch,openCh(ch,k[ch]),ctlCh(ch,k[ch])));oaDraw()}).catch(()=>{}).finally(()=>{OAF.asking=false})}
}
async function oafLook(){
  // a computer without the sender is asked rarely
  if(Date.now()-OAF.at<(OAF.s?2500:12000)){if(Object.keys(FC.wait).length)fcLook();return}
  OAF.at=Date.now();
  const was=JSON.stringify(OAF.s);
  try{const s=await(await fetch(OA_FIELDLIVE+'/state',{cache:'no-store'})).json();s.cams=Object.fromEntries(FIELDCAMS.filter(c=>s.cams[oafCh(c)]).map(c=>[c,s.cams[oafCh(c)]]));OAF.s=s;OAF.miss=0}
  catch(e){if(++OAF.miss>2||!OAF.s)OAF.s=null}   // one missed answer must not blank the previews
  if(OAF.s){oafListen();
    // the switch lives in the channel list; the sender follows it, also after either one is restarted
    (OAW.chs||[]).forEach(c=>{const f=OAF.s.cams[c.id];if(f&&f.on!==c.on)oafPost('on',c.id,'&v='+(c.on?1:0)).catch(()=>{});
      const t=!!FC.turn[c.id];if(f&&f.turn!=null&&f.turn!==t)oafPost('turn',c.id,'&v='+(t?1:0)).catch(()=>{})})}
  fcLook();
  if(was!==JSON.stringify(OAF.s))oaDraw();
}
async function oafKey(el){
  const ch=el.dataset.oafkey,v=el.value.trim();if(!v)return;el.value='';
  let r=null;try{r=await oafPost('key',ch,'',v)}catch(e){}
  toast(r?.ok?'เก็บคีย์ '+ch+' ไว้ในเครื่องนี้แล้ว':r?.status===400?'คีย์นี้ใช้ไม่ได้ ก๊อปใหม่จาก YouTube Studio':'เก็บคีย์ไม่ได้ ลองใหม่');
  OAF.at=0;await oafLook();
}
const oafState=f=>f.out==='live'?['good','● กำลังส่ง YouTube']:f.out==='retry'?['bad','ส่งไม่ออก กำลังลองใหม่ · ตรวจคีย์']:f.out==='start'?['','กำลังต่อ YouTube…']:f.in?(f.key?['good','มือถือพร้อม']:['good','มือถือพร้อม · ใส่คีย์ก่อน']):['','รอมือถือ'];
function oafRow(c){
  const f=OAF.s?.cams[c.id];if(!f)return'';const [k,t]=oafState(f);
  return`<div class="oafr"><span class="tagx ${k}" title="${esc(f.error)}">${t}</span><button class="btn sm" data-act="copylink" data-u="${esc(oaSite()+'#cam-'+c.id+(OAF.keys?'-'+OAF.keys[c.id]:''))}">ก๊อปลิงก์มือถือ</button><input type="password" data-oafkey="${c.id}" aria-label="คีย์สตรีม ${c.id}" placeholder="${f.key?'มีคีย์แล้ว ✓':'วางคีย์สตรีม'}" class="${f.key?'has':''}" autocomplete="off" spellcheck="false"></div>`;
}
/* Field cameras on the desk: each phone's picture as it arrives, before anything goes out, with what is wrong and the
   buttons that put it right from here. The pictures come from the receiver on this computer, so only the desk opened on
   the live computer has them. FC.r = each phone's last report, FC.wait = an order the phone has not confirmed yet. */
const FC_TURN='ptarena:fieldturn',MON_KEY='ptarena:monitor';
const FC={r:{},ctl:{},wait:{},open:{},bad:{},v:{},html:'',turn:(()=>{try{return JSON.parse(localStorage.getItem(FC_TURN))||{}}catch(e){return{}}})()};
const fcMonAll=()=>{try{return JSON.parse(localStorage.getItem(MON_KEY))||{}}catch(e){return{}}},fcMon=()=>fcMonAll().show||'all';
const fcMonSet=o=>{const a=fcMonAll(),b={...a,...o};if(JSON.stringify(a)!==JSON.stringify(b))localStorage.setItem(MON_KEY,JSON.stringify(b));fcDraw()};
// The main show reaches the projector page through OBS's virtual camera. "main" says it is running, so that page can
// put it beside the fields; without a link to OBS the desk only knows that somebody asked for it.
async function fcMainOn(){
  const cams=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput');
  try{
    // names stay hidden until this site may use cameras; asked here, so the question never lands on the projector
    if(!(await cams()).some(d=>d.label))(await navigator.mediaDevices.getUserMedia({video:true})).getTracks().forEach(t=>t.stop());
    if(!(await cams()).some(d=>/obs/i.test(d.label))){toast('ไม่เจอกล้องเสมือนของ OBS · ปิดเบราว์เซอร์แล้วเปิดใหม่');return false}
  }catch(e){toast('กดอนุญาตกล้องให้เว็บนี้ แล้วกด หลัก อีกครั้ง');return false}
  if(!OBS.ok)toast('กด เริ่มกล้องเสมือน ใน OBS ด้วย');
  else try{if(!(await OBS.req('GetVirtualCamStatus')).outputActive)await OBS.req('StartVirtualCam')}catch(e){toast('กด เริ่มกล้องเสมือน ใน OBS')}
  fcMonSet({main:true});return true;
}
// "show" is all, off, or the chosen screens joined by commas. With "mix" on, a press adds a screen or takes it away;
// with it off, a press switches the projector to that screen alone
const fcPicked=()=>{const m=fcMon();return m==='off'?[]:m==='all'?[...(fcMonAll().main?['main']:[]),...FIELDCAMS.filter(c=>OAF.s?.cams[c]?.in)]:m.split(',')};
async function fcPick(v){
  if(v==='all'||v==='off')return fcMonSet({show:v});
  const mix=()=>!!fcMonAll().mix,has=mix()&&fcPicked().includes(v);
  if(v==='main'&&!has&&!await fcMainOn())return;
  if(!mix())return fcMonSet({show:v});
  const now=fcPicked(),next=has?now.filter(c=>c!==v):[...now,v];
  fcMonSet({show:['main',...FIELDCAMS].filter(c=>next.includes(c)).join(',')||'off'});
}
const fcName=ch=>isRoam(ch)?'กล้องเดิน '+roamNo(ch):ch;
const fcFresh=ch=>{const r=FC.r[ch];return r&&nowS()-r.at<75000?r:null};
function fcWatch(ch,ctl){
  rtcWatch(ctl,d=>{
    if(!d){rtcSend(ctl,{t:0});return}   // the phone may use this note but not make it
    let r=null;try{r=JSON.parse(d.offer||'')}catch(e){}
    if(!r||typeof r.at!=='number'||(FC.r[ch]&&FC.r[ch].at>r.at))return;
    FC.r[ch]=r;FC.ctl[ch]=ctl;
    const w=FC.wait[ch];if(w&&r.did===w.id&&(w.op!=='reload'||r.at-w.at>1500)){delete FC.wait[ch];if(r.say)toast(fcName(ch)+': '+r.say)}
    fcDraw();
  });
}
const FC_BUSY={start:'กำลังเริ่มกล้อง…',relink:'กำลังต่อใหม่…',reload:'กำลังรีเฟรช…',res:'กำลังเปลี่ยนความชัด…'};
function fcOrder(ch,op,more){
  if(!FC.ctl[ch])return;const at=Math.round(nowS()),c={id:at.toString(36)+Math.random().toString(36).slice(2,6),op,...more,at};
  FC.wait[ch]={id:c.id,op,at,c,n:0};rtcSend(FC.ctl[ch],{answer:JSON.stringify(c),asid:c.id});fcDraw();
}
// an order can be missed while the phone is writing its own report, so it is said again; the phone does each one once
function fcLook(){
  Object.entries(FC.wait).forEach(([ch,w])=>{const age=nowS()-w.at;
    if(age>(w.op==='reload'?30000:14000)){delete FC.wait[ch];toast(fcName(ch)+': มือถือไม่ตอบ');return}
    if(age>4000*(w.n+1)&&w.op!=='reload'){w.n++;rtcSend(FC.ctl[ch],{answer:JSON.stringify(w.c),asid:w.c.id+'-'+w.n})}});
  fcDraw();oaAlerts();
}
// what a phone says is wrong with itself: down = why no picture comes, low = the battery; null = nothing
const fcDown=r=>r.hid?['bad','มือถือสลับแอปหรือจอพัก','ให้คนถือเปิดหน้ากล้องกลับมา']:r.err?['bad','มือถือเปิดกล้องไม่ได้','ให้คนถือกดอนุญาตกล้อง']:r.st==='idle'?['bad','มือถือยังไม่ส่งภาพ','กด เริ่มกล้อง']:null;
const fcBat=r=>r?.bat!=null&&r.bat<20&&!r.chg?['warn','แบตมือถือเหลือ '+(+r.bat)+'%','ให้คนถือเสียบชาร์จ']:null;
const fcFacts=r=>[r?.out?`${+r.out.w}×${+r.out.h} · ${+r.out.fps} fps${r.out.mbps>0?` · ${(+r.out.mbps).toFixed(1)} Mbps`:''}`:'',r&&r.bat!=null?`แบต ${+r.bat}%${r.chg?' ชาร์จอยู่':''}`:''].filter(Boolean).join(' · ');
// what is wrong with a field now and what to do, from the phone to YouTube; null = nothing
function fcWrong(ch){
  const f=OAF.s?.cams[ch],r=fcFresh(ch);if(!f)return null;
  if(!OAF.s.receiver)return['bad','เครื่องเรา: ตัวรับภาพไม่ทำงาน','เปิด open_Studio.cmd'];
  if(!f.in){
    if(!r)return['bad','มือถือไม่ตอบ','เช็กที่สนาม: มือถือเปิดอยู่ หน้ากล้องเปิดค้าง ต่อ Wi‑Fi แล้ว'];
    return fcDown(r)||['bad','มือถือกำลังต่อเข้ามา','เกิน 15 วิ ให้กด ต่อใหม่'];
  }
  if(f.out==='retry')return['bad','YouTube ไม่รับภาพ','ตรวจคีย์สตรีม และดูว่าไลฟ์ใน YouTube Studio ยังไม่จบ'];
  if(fcBat(r))return fcBat(r);
  if(r?.out&&r.out.mbps>0&&(r.out.mbps<1.2||Math.min(r.out.w,r.out.h)<480))return['warn','ภาพไม่ชัด เน็ตมือถือช้า',(r.res>720?'กด 720p ใต้ภาพ หรือ':'')+'ย้ายมือถือเข้าใกล้ Wi‑Fi'];
  return null;
}
const fcShown=()=>FIELDCAMS.filter(ch=>OAF.s?.cams[ch]&&(OAF.s.cams[ch].in||fcFresh(ch)||OAW.chs?.find(c=>c.id===ch)?.on));
function fcCard(ch){
  const f=OAF.s.cams[ch],r=fcFresh(ch),w=FC.wait[ch],bad=fcWrong(ch),[k,t]=oafState(f),open=FC.open[ch]&&r,dis=w?'disabled':'',name=WATCH_CHS.find(c=>c.id===ch);
  const b=(op,txt,cls='')=>`<button class="btn ${cls}" data-act="fc" data-f="${ch}" data-op="${op}" ${dis}>${txt}</button>`;
  const facts=fcFacts(r);
  return`<div class="fcc" data-f="${ch}"><div class="fcv" data-fcv="${ch}"><span>${f.in?'กำลังเปิดภาพ':'ไม่มีภาพ'}</span></div>
    <div class="fct"><b>${ch} ${esc(name.name)}</b><span class="fcs ${f.in?k:''}">${w?FC_BUSY[w.op]||'กำลังสั่ง…':f.out==='retry'?'ส่งไม่ออก':t}</span></div>
    <p class="fcm ${bad?bad[0]:''}">${bad?`<b>${esc(bad[1])}</b> ${esc(bad[2])}`:esc(facts||(r?'พร้อม':''))}</p>
    ${r?`<div class="fcb fcr" role="group" aria-label="ความชัด ${ch}">${Object.keys(CAM_RES).map(x=>`<button class="btn" data-act="fc" data-f="${ch}" data-op="res" data-v="${x}" aria-pressed="${+x===r.res}" ${dis}>${x}p</button>`).join('')}</div>
    <div class="fcb">${r.st==='idle'?b('start','เริ่มกล้อง','pri'):b('relink','ต่อใหม่')}<button class="btn" data-act="fc" data-f="${ch}" data-op="lock" aria-pressed="${!!r.lock}" ${dis}>${r.lock?'ปลดล็อก':'ล็อกแสงสี'}</button><button class="btn" data-act="fcopen" data-f="${ch}" aria-expanded="${!!open}">ปรับกล้อง</button></div>`
      :f.in?'<p class="fcm">สั่งจากที่นี่ไม่ได้: ให้คนที่สนามรีเฟรชหน้ากล้อง 1 ครั้ง</p>':''}
    ${open?`<div class="fca">${Object.entries(r.adj||{}).filter(([a,v])=>CAM_ADJ[a]&&Array.isArray(v)&&v.every(n=>typeof n==='number')).map(([a,v])=>`<label><span>${CAM_ADJ[a]} <i>${camAdjShow(v[3])}</i></span><input type="range" data-fcadj="${a}" data-f="${ch}" min="${v[0]}" max="${v[1]}" step="${v[2]}" value="${v[3]}"></label>`).join('')||'<p class="fcm">มือถือนี้ไม่ให้เว็บปรับซูมหรือแสง</p>'}
      <div class="fcb">${Object.keys(r.adj||{}).some(a=>CAM_ADJ_MODE[a])?b('auto','แสงสีอัตโนมัติ'):''}${f.turn!=null?`<button class="btn" data-act="fcturn" data-f="${ch}" aria-pressed="${!!f.turn}">กลับหัวภาพ</button>`:''}${b('reload','รีเฟรชมือถือ')}</div></div>`:''}</div>`;
}
function fcInner(){
  const on=fcShown(),m=fcMon(),mix=!!fcMonAll().mix,sel=fcPicked(),p=(v,t)=>`<button class="btn sm" data-act="fcmon" data-v="${v}" aria-pressed="${m===v||sel.includes(v)&&(mix||m!=='all')}">${t}</button>`;
  return`<div class="oah"><i></i>FIELD CAMS · กล้องสนาม <span class="mono">${on.filter(c=>OAF.s.cams[c].in).length}</span></div>
    ${on.length?`<div class="fcg">${on.map(fcCard).join('')}</div>`:'<p class="small muted" style="margin:0">เปิดลิงก์มือถือของสนาม แล้วภาพจะขึ้นที่นี่</p>'}
    <div class="fcp"><b>จอโปรเจคเตอร์</b><button class="btn sm" data-act="fcmix" aria-pressed="${mix}" title="เลือกหลายจอมารวมกัน">${mix?'✓ ':''}รวมจอ</button>${p('main','หลัก')}${FIELDCAMS.filter(c=>on.includes(c)||m!=='all'&&sel.includes(c)).map(c=>p(c,c)).join('')}${p('all','ทุกสนาม')}${p('off','จอมืด')}<button class="btn sm pri" data-act="fcwin">เปิดหน้าจอ</button></div>`;
}
/* Walking cameras: how each phone is doing and its two buttons. A phone shows once it has reported, or while OBS has its
   picture; one that went quiet while sending stays listed for ten minutes, so the desk sees which one dropped out. */
const roOn=()=>Date.now()-OAROAM.t<75000,roLive=ch=>roOn()&&OAROAM.live.includes(ch);
function roWrong(ch){
  const r=fcFresh(ch);
  if(!r)return roLive(ch)?null:['bad','มือถือไม่ตอบ','ให้คนถือเช็กเน็ต แล้วเปิดหน้ากล้องค้างไว้'];
  if(r.st!=='on')return fcDown(r)||(roOn()?['bad','มือถือกำลังต่อเข้ามา','เกิน 15 วิ ให้กด ต่อใหม่']:['bad','OBS ยังไม่ได้เปิดกล้องเดิน','รีเฟรชแหล่งภาพกล้องเดินใน OBS']);
  return fcBat(r)||(!r.low&&r.out?.mbps>0&&(r.out.mbps<1.2||Math.min(r.out.w,r.out.h)<480)?['warn','ภาพไม่ชัด เน็ตมือถือช้า','ให้คนถือเข้าใกล้ Wi‑Fi']:null);
}
const roSeen=ch=>roLive(ch)||fcFresh(ch)||FC.r[ch]&&FC.r[ch].st!=='idle'&&nowS()-FC.r[ch].at<600000;
const roInner=()=>ROAMS.filter(roSeen).map(ch=>{
  const r=fcFresh(ch),w=FC.wait[ch],bad=roWrong(ch),b=(op,t,c='')=>`<button class="btn ${c}" data-act="fc" data-f="${ch}" data-op="${op}" ${w?'disabled':''}>${t}</button>`;
  return`<div class="ror" data-ro="${ch}"><b>${roamNo(ch)}</b><p class="fcm ${!w&&bad?bad[0]:''}">${w?FC_BUSY[w.op]:bad?`<b>${esc(bad[1])}</b> ${esc(bad[2])}`:esc(r?[r.low?'สำรอง':'',fcFacts(r)].filter(Boolean).join(' · ')||'ต่ออยู่':'ต่ออยู่ · ให้คนถือรีเฟรชหน้ากล้อง 1 ครั้ง ถึงจะสั่งจากที่นี่ได้')}</p>${r?`<div>${r.st==='idle'?b('start','เริ่มกล้อง','pri'):b('relink','ต่อใหม่')}${b('reload','รีเฟรช')}</div>`:''}</div>`}).join('');
function roDraw(){const el=$('#oaro');if(!el)return;const h=roInner();if(h!==OAROAM.html){OAROAM.html=h;el.innerHTML=h}}
const fcPanel=()=>OAF.s?`<div class="panel" id="fcpanel">${FC.html=fcInner()}</div>`:'';
// redraws only this panel, and never under a finger on a slider
function fcDraw(){roDraw();const el=$('#fcpanel');if(!el||el.contains(document.activeElement)&&/^(INPUT|SELECT)$/.test(document.activeElement.tagName))return;const h=fcInner();if(h===FC.html)return;FC.html=h;el.innerHTML=h;fcVideos()}
// the pictures outlive each redraw: the same video goes back into its place within the same turn, so it never blinks
function fcVideos(){
  FIELDCAMS.forEach(ch=>{const slot=$(`[data-fcv="${ch}"]`),want=slot&&OAF.s?.cams[ch]?.in;let v=FC.v[ch];
    if(!want){if(v){v.stop();v.el.remove();delete FC.v[ch]}return}
    if(!v){const el=document.createElement('video');el.muted=true;el.playsInline=true;el.autoplay=true;v=FC.v[ch]={el,stop:ptWhep(OA_WHEP+'/cam-'+oafCh(ch)+'/whep',el,s=>el.classList.toggle('on',s==='on'))}}
    v.el.classList.toggle('turn',!!OAF.s.cams[ch].turn);if(v.el.parentNode!==slot){slot.append(v.el);v.el.play().catch(()=>{})}});
}
function fcAlerts(add){
  (OAW.chs||[]).forEach(c=>{if(!c.on||!OAF.s?.cams[c.id])return;const w=fcWrong(c.id);
    if(!w){delete FC.bad[c.id];return}
    // a phone that links again takes a few seconds: that is not worth a warning
    FC.bad[c.id]=FC.bad[c.id]||Date.now();if(Date.now()-FC.bad[c.id]>7000)add('field'+c.id,w[0],c.id+' · '+w[1],w[2])});
}
function oaWatchPanel(){
  oawWatch();const link=new URL('watch.html'+(CLOUD?'':'?local'),location.href).href,n=(OAW.chs||[]).filter(c=>c.on).length;
  return`<div class="panel oawatch"><div class="oah"><i></i>VIEWERS · ช่องคนดู <span class="mono">${n}</span><button class="btn sm oawl" data-act="copylink" data-u="${esc(link)}">ก๊อปลิงก์คนดู</button></div>
    ${!OAF.s?'<p class="small muted oafno">ไลฟ์สนามจากมือถือ: ยังไม่ได้เปิดตัวส่งในเครื่องนี้ (open_Studio.cmd เปิดให้)</p>':OAF.s.receiver?'':'<p class="small oafno bad">ตัวรับภาพ MediaMTX ยังไม่เปิด (open_Studio.cmd เปิดให้)</p>'}
    ${OAW.chs?OAW.chs.map(c=>`<div class="oawr ${c.on?'on':''}" data-w="${c.id}"><b>${c.id==='main'?'หลัก':c.id}</b><label><span>${esc(c.name)} <small>${esc(c.sub)}</small></span><input type="url" data-oaw="${c.id}" value="${esc(c.url)}" placeholder="วางลิงก์ไลฟ์ YouTube" autocomplete="off" spellcheck="false"><em class="small" ${oawBad(c)?'':'hidden'}>ลิงก์นี้ใช้ไม่ได้ ใช้ลิงก์จากปุ่มแชร์ของไลฟ์</em></label><button class="btn" data-act="oawon" data-v="${c.id}" aria-pressed="${c.on}" ${watchYt(c.url)?'':'disabled'}>${c.on?'● เปิดอยู่':'เปิดช่อง'}</button>${oafRow(c)}</div>`).join(''):'<p class="small muted" style="margin:0">กำลังโหลด…</p>'}
    ${OAW.past.length?`<details class="oawp"><summary>ย้อนหลังที่เก็บไว้ <span class="mono">${OAW.past.length}</span></summary>${[...OAW.past].reverse().map(p=>`<div><span>${esc(p.day)} ${esc(p.at||'')} · ${p.ch==='main'?'หลัก':esc(p.ch)}</span><a href="https://youtu.be/${esc(p.yt)}" target="_blank" rel="noopener">เปิดดู</a><button class="btn sm" data-act="oawdrop" data-v="${esc(p.yt)}">เอาออก</button></div>`).join('')}</details>`:''}</div>`;
}
// typing only touches its own row: drawing the desk again here would swallow the click that ends the typing
const oawType=el=>{const c=OAW.chs.find(x=>x.id===el.dataset.oaw),r=el.closest('.oawr');c.url=el.value.trim();r.querySelector('em').hidden=!oawBad(c);r.querySelector('button').disabled=!watchYt(c.url)};
const oawDone=el=>{oawType(el);const c=OAW.chs.find(x=>x.id===el.dataset.oaw);if(c.on&&!watchYt(c.url)){c.on=false;const b=el.closest('.oawr');b.classList.remove('on');b.querySelector('button').textContent='เปิดช่อง'}oawSave()};
const oaDraw=()=>{if(S.ui.view==='onair'&&!document.activeElement?.closest?.('.oa input,.oa select'))render()};
// where things are on this computer: what the helper says, unless a path was typed in the settings
const oaSrc=()=>OA.H?.src||'',oaAds=()=>OA.ads||OA.H?.ads||'',oaAdvid=()=>OA.advid||OA.H?.advid||'',oaSnd=()=>OA.snd||OA.H?.music||'';

// obs-websocket 5, spoken directly: hello → identify (password hashed with the salt and challenge OBS gives) → requests and events
const obsSha=async s=>btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))));
const OBS={ws:null,ok:false,n:0,wait:new Map(),
  drop(why){this.ok=false;for(const w of this.wait.values())w.no(new Error(why));this.wait.clear()},
  connect(){
    const old=this.ws;this.ws=null;this.drop('ต่อใหม่');if(old)try{old.close()}catch(e){}
    OA.obsState='connecting';OA.obsErr='';let ws;
    try{ws=new WebSocket(OA.ws,'obswebsocket.json')}catch(e){OA.obsState='off';OA.obsErr='ที่อยู่ OBS ไม่ถูก';return}
    this.ws=ws;
    ws.onmessage=async e=>{if(this.ws!==ws)return;const m=JSON.parse(e.data);
      // events wanted: general (our own messages), scenes, outputs (live and recording), media inputs (the clip ended)
      if(m.op===0){const a=m.d.authentication,d={rpcVersion:1,eventSubscriptions:1|4|64|256};if(a)d.authentication=await obsSha(await obsSha(OA.pw+a.salt)+a.challenge);ws.send(JSON.stringify({op:1,d}))}
      else if(m.op===2){this.ok=true;OA.obsState='on';obsReady()}
      else if(m.op===7){const w=this.wait.get(m.d.requestId);if(w){this.wait.delete(m.d.requestId);m.d.requestStatus.result?w.ok(m.d.responseData||{}):w.no(Object.assign(new Error(m.d.requestStatus.comment||'OBS ตอบว่าไม่ได้'),{code:m.d.requestStatus.code}))}}
      else if(m.op===5)obsEvent(m.d.eventType,m.d.eventData||{})};
    ws.onclose=e=>{if(this.ws!==ws)return;const was=this.ok;this.ws=null;this.drop('หลุดจาก OBS');
      OA.obsState='off';OA.obsErr=e.code===4009?'รหัสผ่านไม่ถูก':was?'หลุดจาก OBS กำลังต่อใหม่':'ต่อ OBS ไม่ได้';
      if(e.code!==4009&&OA.obsWant)setTimeout(()=>{if(OA.obsWant&&!OBS.ws)OBS.connect()},3000);
      oaDraw()};
  },
  req(type,data){return new Promise((ok,no)=>{if(!this.ok||!this.ws)return no(new Error('ยังไม่ได้ต่อ OBS'));const id='r'+(++this.n);this.wait.set(id,{ok,no});
    this.ws.send(JSON.stringify({op:6,d:{requestType:type,requestId:id,requestData:data||{}}}));
    setTimeout(()=>{if(this.wait.has(id)){this.wait.delete(id);no(new Error('OBS ไม่ตอบ'))}},5000)})},
  // what the graphics show: a message every PT Arena graphics page connected to the same OBS hears
  say(k,data){if(OA.brk&&k!=='break'&&k!=='theme'&&k!=='board')return Promise.resolve();return this.req('BroadcastCustomEvent',{eventData:{pt:1,k,...data}}).catch(()=>{})}
};
async function obsReady(){
  try{OA.scene=(await OBS.req('GetSceneList')).currentProgramSceneName}catch(e){}
  // a scene change missed while the link was down still releases the queue
  if(OA.scene===OA_SCENE)oaBackOnAir();
  OBS.req('GetVirtualCamStatus').then(v=>fcMonSet({main:!!v.outputActive})).catch(()=>{});
  oaSay();oaFieldPick();obsStat();oaFmtBack();oaDraw()}
// straight to the field page, not through OBS.say: a pick during a break still has to land
const oaFieldPick=()=>OBS.req('BroadcastCustomEvent',{eventData:{pt:'field',k:'pick',...OA.field}}).catch(()=>{});
function obsEvent(t,d){
  // the graphics follow the scene: the corner mark on the walking camera, the replay's own state when it comes back
  // leaving the break scene any other way (start queue, a scene key, OBS itself) ends the break, so its countdown cannot stop a clip later
  if(t==='CurrentProgramSceneChanged'){if(OA.brk&&d.sceneName!==OA_BREAK){OA.brk=null;oaBoardOff()}OA.scene=d.sceneName;OA.scene===OA_SCENE?oaBackOnAir():oaOffAir();oaSay();oaDraw()}
  else if(t==='MediaInputPlaybackEnded'&&d.inputName===OA_CLIP&&OA.phase==='play'&&Date.now()-OA.t0>1500)oaDone();
  else if(t==='CustomEvent'&&d.pt===1&&d.k==='hello')oaSay();
  // the field page reports what it shows; a page that came up without the desk's pick (OBS restarted) gets it again
  else if(t==='CustomEvent'&&d.pt==='field'&&d.k==='list'){OA.fl=d;const f=OA.field;
    if(f.layout!==d.layout||f.main&&f.main!==d.main&&(d.stations||[]).some(x=>x.id===f.main))oaFieldPick();oaDraw()}
  else if(t==='VirtualcamStateChanged')fcMonSet({main:!!d.outputActive});
  else if(t==='StreamStateChanged'||t==='RecordStateChanged')obsStat();
}
// the walking camera goes on air: a clip that is running waits where it is, and nothing new starts
function oaOffAir(){if(OA.phase==='play'&&!OA.paused&&!OA.offAir){OA.offAir=true;oaMedia('PAUSE')}}
function oaBackOnAir(){
  if(OA.offAir){OA.offAir=false;if(OA.phase==='play')oaMedia('PLAY')}
  if(OA.hold){OA.hold=false;if(OA.wantRun&&OA.phase==='idle')oaNext()}}
const oaSeries=(m,after)=>{const s=m.series;if(!s)return '';const w=s.wins.map((n,i)=>after||!m.teams[i].winner?n:Math.max(0,n-1));
  return `เกม ${s.game}/${s.bestOf} · ซีรีส์ ${w.join('–')}`+(after&&s.winner?` · ${s.winner} ชนะซีรีส์`:'')};
const oaSub=(m,after)=>[VENUES.find(v=>v[0]===S.venue)[1],m.stageName,oaSeries(m,after)].filter(Boolean).join(' · ');
const oaInfo=m=>({team:m.team,teamId:m.teamId,school:m.school,field:m.field,round:m.round,prog:m.prog,matchNo:m.matchNo||'',sub:oaSub(m,false),...(m.h2h?{teams:m.teams.map(t=>({name:t.name,school:t.school||''}))}:{})});
function oaRes(m){
  // two teams: who won, each team's score and time when the result file gives them
  if(m.h2h)return{...oaInfo(m),sub:oaSub(m,true),h2h:true,teams:m.teams.map(t=>({name:t.name,school:t.school||'',score:t.score,time:t.timeMs==null?'':fmtMs(t.timeMs),winner:t.winner})),next:oaNextName(m),frame:OA.frame||''};
  const lab=id=>S.comps[m.comp]?.missions?.find(x=>x.id===id)?.label||m.missions.find(x=>x.id===id)?.label||id;
  return{...oaInfo(m),total:m.total,max:m.missions.reduce((a,x)=>a+x.pts*x.max,0),time:fmtMs(m.ms),retry:m.retry,
    missions:m.missions.map(x=>({label:lab(x.id),n:+m.items[x.id]||0,max:x.max,pts:x.pts})),...oaStand(m),frame:OA.frame||''}}
// where this run stands in its programme, field and round, counting only runs already shown on air (no spoilers):
// more points first, then less time, then fewer retries (the order the rule sheets give for a tie)
function oaStand(m){
  const runs=OA.list.filter(x=>x.ok&&!x.h2h&&!x.noResult&&(OA.played.has(x.id)||x.id===m.id)&&oaGroup(x)===oaGroup(m)&&x.round===m.round)
    .sort((a,b)=>b.total-a.total||a.ms-b.ms||a.retry-b.retry);
  const rank=runs.findIndex(x=>x.id===m.id)+1,row=(x,i)=>({rank:i+1,team:x.team,total:x.total,time:fmtMs(x.ms),me:x.id===m.id});
  const top=runs.slice(0,3).map(row);
  // a run below the top three still sees itself, in place of the third
  if(rank>3)top[2]=row(m,rank-1);
  return{rank,top,next:oaNextName(m)};
}
const oaNextName=m=>{const n=OA.auto&&oaQueue().find(x=>oaReady(x)&&x.id!==m.id);return n?n.team:''};
const oaIdleMsg=()=>({sub:VENUES.find(v=>v[0]===S.venue)[1],bug:OA.bug});
// a graphics page that has just loaded asks what is on; this answers with the present state
function oaSay(){const m=OA.cur;
  OBS.say('theme',{name:OA.theme});if(OA.brk&&OA.brkShow!=='ads')oaBoardSay(true);else oaBoardOff();
  if(OA.brk)OBS.say('break',oaBrkMsg());
  else if(OA.scene===OA_CAM||OA.scene===OA_FIELD)OBS.say('cam',oaIdleMsg());
  else if(OA.phase==='play'&&m)OBS.say(OA.cover?'intro':'play',oaInfo(m));
  else if(OA.phase==='result'&&m&&!m.bare&&!m.noResult)OBS.say('result',oaRes(m));
  else if(OA.phase==='next'&&OA.nextM)OBS.say('next',oaInfo(OA.nextM));
  else if(OA.phase==='adv'&&OA.adv)OBS.say('title',OA.adv);
  else if(OA.phase==='blk'&&OA.blk)OBS.say('title',OA.blk);
  else if(OA.phase==='bcard'&&OA.bcard)OBS.say(OA.bcard.k,OA.bcard.m);
  else OBS.say('idle',oaIdleMsg())}

const oaPath=(dir,f)=>dir.replace(/[\\/]+$/,'')+'\\'+f;
// one click makes what the stream needs in OBS; scenes and sources already there are reused, never removed
async function obsSetup(){
  try{
    // a new address each time, so OBS's built-in browser cannot keep an old copy of the graphics
    const url=new URL('overlay.html',location.href);url.search='?v='+Date.now();url.hash=new URLSearchParams({ws:OA.ws,pw:OA.pw,theme:OA.theme,v:String(Date.now())}).toString();
    const vs=await OBS.req('GetVideoSettings'),W=vs.baseWidth,k=W/1920;
    const scenes=new Set((await OBS.req('GetSceneList')).scenes.map(x=>x.sceneName));
    for(const sc of[OA_SCENE,OA_CAM,OA_BREAK,OA_FIELD])if(!scenes.has(sc))await OBS.req('CreateScene',{sceneName:sc});
    const inputs=new Set((await OBS.req('GetInputList')).inputs.map(x=>x.inputName));
    // a source in a scene: made when missing, settings brought up to date, added to the scene when it is not there yet
    const place=async(scene,name,kind,set)=>{
      if(!inputs.has(name)){await OBS.req('CreateInput',{sceneName:scene,inputName:name,inputKind:kind,inputSettings:set});inputs.add(name);return}
      await OBS.req('SetInputSettings',{inputName:name,inputSettings:set});
      const there=(await OBS.req('GetSceneItemList',{sceneName:scene})).sceneItems.some(x=>x.sourceName===name);
      if(!there)await OBS.req('CreateSceneItem',{sceneName:scene,sourceName:name})};
    const fit=async(scene,name,box,top)=>{const{sceneItemId}=await OBS.req('GetSceneItemId',{sceneName:scene,sourceName:name});
      await OBS.req('SetSceneItemTransform',{sceneName:scene,sceneItemId,sceneItemTransform:{positionX:box.x*k,positionY:box.y*k,alignment:5,boundsType:'OBS_BOUNDS_SCALE_INNER',boundsAlignment:0,boundsWidth:box.w*k,boundsHeight:box.h*k}});
      if(top){const n=(await OBS.req('GetSceneItemList',{sceneName:scene})).sceneItems.length;await OBS.req('SetSceneItemIndex',{sceneName:scene,sceneItemId,sceneItemIndex:n-1})}};
    const full={x:0,y:0,w:1920,h:1080},snd=f=>oaSnd()?oaPath(oaSnd(),f):'';
    // replay: the clip, a sting for the cards, the graphics on top
    await place(OA_SCENE,OA_CLIP,'ffmpeg_source',{is_local_file:true,looping:false,restart_on_activate:false,close_when_inactive:false,hw_decode:true,clear_on_media_end:false});
    await place(OA_SCENE,OA_STING,'ffmpeg_source',{is_local_file:true,local_file:snd(OA_SND.sting),looping:false,restart_on_activate:false,close_when_inactive:false});
    await place(OA_SCENE,OA_GFX,'browser_source',{url:url.href,width:1920,height:1080,css:'',shutdown:false,restart_when_active:false});
    await fit(OA_SCENE,OA_CLIP,full);await fit(OA_SCENE,OA_GFX,full,true);
    // break: the shop's ads in their window, the music bed (starts with the scene, loops), the same graphics on top
    await place(OA_BREAK,OA_ADS,'slideshow_v2',{files:oaAds()?[{value:oaAds(),hidden:false,selected:false}]:[],slide_time:6000,transition:'fade',transition_speed:700,playback_behavior:'always_play',playback_mode:'loop',slide_mode:'mode_auto',use_custom_size:'1600x900'});
    await place(OA_BREAK,OA_MUSIC,'ffmpeg_source',{is_local_file:true,local_file:OA.bgm?snd(OA.bgm):'',looping:true,restart_on_activate:true,close_when_inactive:true});
    await OBS.req('SetInputMute',{inputName:OA_MUSIC,inputMuted:!OA.bgm}).catch(()=>{});
    await place(OA_BREAK,OA_GFX,'browser_source',{url:url.href,width:1920,height:1080,css:'',shutdown:false,restart_when_active:false});
    // a video ad, when one is set, plays in the same window over the slideshow (the slideshow cannot play video)
    await place(OA_BREAK,OA_ADVID,'ffmpeg_source',{is_local_file:true,local_file:oaAdvid(),looping:true,restart_on_activate:true,close_when_inactive:true,hw_decode:true});
    const burl=new URL('board.html',location.href);burl.search='?v='+Date.now();burl.hash=new URLSearchParams({ws:OA.ws,pw:OA.pw,v:String(Date.now())}).toString();
    await place(OA_BREAK,OA_BOARD,'browser_source',{url:burl.href,width:OA_ADBOX.w,height:OA_ADBOX.h,css:'',shutdown:false,restart_when_active:false,reroute_audio:true});
    await fit(OA_BREAK,OA_ADS,OA_ADBOX);await fit(OA_BREAK,OA_ADVID,OA_ADBOX,true);await fit(OA_BREAK,OA_BOARD,OA_ADBOX,true);await fit(OA_BREAK,OA_GFX,full,true);
    await oaBrkShowApply();
    // walking camera: picks the picture up again by itself when the camera reconnects
    await place(OA_CAM,OA_OSMO,'ffmpeg_source',{is_local_file:false,input:OA_OSMO_URL,input_format:'',reconnect_delay_sec:2,buffering_mb:1,restart_on_activate:false,close_when_inactive:false,hw_decode:true,rtsp_transport:'tcp'});
    await fit(OA_CAM,OA_OSMO,full);
    // on top of the Osmo: see-through while no phone sends, so the Osmo shows; its sound goes through OBS
    await place(OA_CAM,OA_PHONE,'browser_source',{url:oaSite()+'#rx-'+ROAM,width:1920,height:1080,css:'',shutdown:false,restart_when_active:false,reroute_audio:true});
    await fit(OA_CAM,OA_PHONE,full,true);
    // our mark on the walking camera: the same graphics page, which shows only the corner mark there
    await place(OA_CAM,OA_GFX,'browser_source',{url:url.href,width:1920,height:1080,css:'',shutdown:false,restart_when_active:false});
    await fit(OA_CAM,OA_GFX,full,true);
    // the fields: the receiver page under the corner mark (one receiver only: the hub refuses a second)
    const furl=new URL('fields.html',location.href);furl.search='?v='+Date.now();furl.hash=new URLSearchParams({ws:OA.ws,pw:OA.pw,v:String(Date.now())}).toString();
    await place(OA_FIELD,OA_FIELDS,'browser_source',{url:furl.href,width:1920,height:1080,css:'',shutdown:false,restart_when_active:false});
    await fit(OA_FIELD,OA_FIELDS,full);
    await place(OA_FIELD,OA_GFX,'browser_source',{url:url.href,width:1920,height:1080,css:'',shutdown:false,restart_when_active:false});
    await fit(OA_FIELD,OA_GFX,full,true);
    await OBS.req('PressInputPropertiesButton',{inputName:OA_GFX,propertyName:'refreshnocache'}).catch(()=>{});
    toast('ตั้งฉากใน OBS แล้ว: '+[OA_SCENE,OA_BREAK,OA_CAM,OA_FIELD].join(' · '));
  }catch(e){toast('ตั้งฉากไม่สำเร็จ: '+e.message)}
  oaDraw();
}
// FIELD: is their hub up, is our page receiving, which field is big. The buttons show what the page shows
function oaFieldPanel(H,on){
  const fl=OA.fl,st=fl?.stations||[],ok=fl?.hub==='ok';
  const why=H.fieldhub===false?['เปิดโปรแกรม RoboArena Live Hub ในเครื่องนี้','รอสักครู่ ปุ่มสนามจะขึ้นเอง']
    :!on?['ต่อ OBS ก่อน (ปุ่ม 🔌 ต่อ OBS)']
    :!fl?['กด "ตั้งฉากให้ใน OBS" 1 ครั้ง เพื่อสร้างฉาก PT สนามสด']
    :fl.hub==='busy'?['มีอีกจอรับภาพจาก Live Hub อยู่ (hub ให้รับได้จอเดียว)','ปิดหน้าดูภาพของ RoboArena หรือหน้า fields.html ที่เปิดค้างไว้']
    :fl.hub==='key'?['รหัสห้องไม่ตรง ระบบจะลองใหม่เองทุก 3 วินาที','ถ้ายังขึ้นอยู่ ให้ปิดแล้วเปิด Live Hub ใหม่']
    :!ok?['กำลังต่อ Live Hub']
    :!st.length?['ยังไม่มีสนามส่งภาพเข้ามา','ให้ทีม RoboArena เปิดตัวส่งภาพที่สนาม ใช้รหัสห้องเดียวกัน']:[];
  return `<div class="panel oafld"><div class="oah"><i></i>FIELD · สนามสด</div>
    <div class="row"><span class="tagx ${ok?'good':'bad'}">${ok?'HUB ONLINE · '+st.length+' สนาม':'HUB OFFLINE'}</span>
      ${[['big','ใหญ่ + เล็ก'],['one','เต็มจอ']].map(([v,t])=>`<button class="btn sm" data-act="oaflay" data-v="${v}" aria-pressed="${(fl?.layout||OA.field.layout)===v}" ${on?'':'disabled'}>${t}</button>`).join('')}</div>
    ${why.length?`<ol class="small muted oafwhy">${why.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
    ${st.length?`<div class="oafb">${st.map(x=>`<button class="btn" data-act="oafield" data-v="${esc(x.id)}" aria-pressed="${fl.main===x.id}" ${on?'':'disabled'}><i class="${x.live?'on':''}"></i>${esc(x.label)}</button>`).join('')}</div>`:''}
  </div>`}
// a short sound when a card comes up, and the opener when a countdown to the start runs out
function oaSound(f){if(!OA.sfx||!oaSnd()||!OBS.ok)return;OBS.req('SetInputSettings',{inputName:OA_STING,inputSettings:{local_file:oaPath(oaSnd(),f)}}).then(()=>oaMedia('RESTART',OA_STING)).catch(()=>{})}

// break: the break scene with the ads and music, and a countdown; when it runs out the replay comes back by itself
const oaBrkMsg=()=>({mode:OA.brk.mode,endsAt:OA.brk.endsAt,credit:OA.credit,sub:VENUES.find(v=>v[0]===S.venue)[1]});
async function oaBoardFetch(){
  OA.boardAt=Date.now();
  try{const d=await(await fetch(OA_HELPER+'/board?region='+(OA_REGION[S.venue]||'central'))).json();
    if(d.ok)OA.board=d;OA.boardErr=d.ok?'':'ดึงสายการแข่งจาก RoboArena ไม่ได้ ('+(d.error||'')+')'}
  catch(e){OA.boardErr='ตัวช่วยห้องส่งไม่ตอบ: เปิด open_Studio.cmd ใหม่'}
}
async function oaBoard(){await oaBoardFetch();oaBoardSay()}
function oaBracket(){
  const b=OA.board;if(!b)return[];
  const aired=new Set(OA.list.filter(m=>m.matchId&&OA.played.has(m.id)).map(m=>m.matchId));
  // one programme whose data does not read (RoboArena changed its format, a half-made draw) is skipped, never the desk
  return Object.entries(b.brackets||{}).map(([comp,br])=>{try{
    const team=Object.fromEntries((br.teams||[]).map(t=>[t.teamId,t])),all={},next={};
    const fin=br.finals||[],last=fin[fin.length-1],games=last?.matches||[],gameIds=new Set(games.map(m=>m.id));
    [...(br.groups||[]).flatMap(g=>g.rounds||[]),...fin].forEach(r=>(r.matches||[]).forEach(m=>{all[m.id]=m;
      (m.slots||[]).forEach(s=>{if(s.fromMatchId&&s.outcome!=='loser')next[s.fromMatchId]=gameIds.has(m.id)?'final':m.id})}));
    // a winner counts only once its clip has been on air; until then the next round shows where the team will come from
    const shown=m=>m&&m.winnerTeamId&&aired.has(m.id)?m.winnerTeamId:null;
    // the match that decides a group: its winner is "แชมป์สาย X"
    const roundOf={};fin.forEach(r=>(r.matches||[]).forEach(m=>{roundOf[m.id]=r.label||''}));
    const groupTop=new Set((br.groups||[]).flatMap(g=>{const rs=g.rounds||[];return(rs[rs.length-1]?.matches||[]).map(m=>m.id)}));
    // a round-robin group: its table is RoboArena's own, shown once every decided match of the group has been on air
    const G=br.groups||[],rr=G.some(g=>Array.isArray(g.standings)),gm=g=>(g.rounds||[]).flatMap(r=>r.matches||[]);
    const gOpen=g=>gm(g).every(m=>!m.winnerTeamId||aired.has(m.id));
    const slot=s=>{if(s.fromGroup){const g=G.find(x=>x.id===s.fromGroup),hit=g&&g.complete?(g.standings||[]).filter(x=>x.rank===s.rank):[];
        const id=g&&gOpen(g)?(s.teamId||(hit.length===1?hit[0].teamId:null)):null;return id?{id}:{id:null,from:`ที่ ${s.rank} สาย ${s.fromGroup}`}}
      // RoboArena fills in teamId once the earlier match is decided: it shows only after that match has been on air
      if(s.teamId&&!s.fromMatchId)return{id:s.teamId};if(s.bye)return{id:null,bye:true};const src=all[s.fromMatchId],w=shown(src);
      return w?{id:w}:{id:null,from:!src?'':groupTop.has(src.id)?`แชมป์สาย ${src.group}`:src.group?`ผู้ชนะคู่ ${src.number} สาย ${src.group}`:`ผู้ชนะ${(roundOf[src.id]||'').replace(/^รอบ(?![\s\d])/,'')} คู่ ${src.number}`}};
    const side=(s,w)=>({name:s.id?(team[s.id]?.team||s.id):'',from:s.bye?'BYE':(s.from||''),win:w&&s.id?w===s.id:null});
    const match=m=>{const sl=(m.slots||[]).map(slot),bye=sl.find(x=>x.bye),walk=bye&&sl.find(x=>x.id);
      // a bye is no match: the team goes through, which gives nothing away
      const w=walk?walk.id:shown(m);
      return{id:m.id,next:next[m.id]||'',done:!!w,wait:!walk&&!!m.winnerTeamId&&!w,a:side(sl[0]||{},w),b:side(sl[1]||{},w)}};
    // the bracket in two halves facing each other, the final between them: each half is columns from the outside in
    const half=Math.ceil(G.length/2),depth=Math.max(0,...G.map(g=>(g.rounds||[]).length));
    const cols=gs=>Array.from({length:depth},(_,i)=>{const rs=gs.map(g=>(g.rounds||[])[i]).filter(Boolean);
      return{label:rs.length===1?rs[0].label||'':gs.map(g=>g.label).join(' · '),matches:rs.flatMap(r=>(r.matches||[]).map(match))}}).filter(c=>c.matches.length);
    const left=rr?[]:cols(G.slice(0,half)),right=rr?[]:cols(G.slice(half));
    // the third-place match hangs off the tree (the losers of the semi-finals): it is not drawn
    fin.slice(0,-1).filter(r=>!(r.matches||[]).every(m=>m.stageType==='bronze'||(m.slots||[]).some(s=>s.outcome==='loser'))).forEach(r=>{const ms=(r.matches||[]).map(match),h=Math.ceil(ms.length/2);
      left.push({label:r.label||'',matches:ms.slice(0,h)});if(ms.length>h)right.push({label:r.label||'',matches:ms.slice(h)})});
    // the final: one box; a best-of series counts each side's wins from the games already on air
    let final=null;
    if(games.length){const g0=games[0],sl=(g0.slots||[]).map(slot),best=g0.series?.bestOf||1;
      const wins=sl.map(x=>games.filter(g=>x.id&&shown(g)===x.id).length),need=Math.floor(best/2)+1,champ=sl.find((x,i)=>x.id&&wins[i]>=need);
      const cnt=i=>best>1&&sl[i]?.id?wins[i]:null;
      final={label:last.label||'รอบชิงชนะเลิศ',bestOf:best,champion:champ?(team[champ.id]?.team||champ.id):'',
        wait:games.some(g=>g.winnerTeamId&&!aired.has(g.id)),a:{...side(sl[0]||{},champ?.id),wins:cnt(0)},b:{...side(sl[1]||{},champ?.id),wins:cnt(1)}}}
    const title=(b.competitions||{})[comp]||comp.toUpperCase(),tree={comp,title,left,right,final};
    if(!rr)return tree;
    // played, wins, score and rank are RoboArena's numbers as they are. While a decided match of the group is still to go
    // on air, only the matches already shown are counted (played, wins) and the score and rank stay blank
    const tabs=G.map(g=>{const open=gOpen(g),seen=gm(g).filter(m=>m.winnerTeamId&&aired.has(m.id)),st=g.standings||[],tid=s=>s.teamId||s.seedTeamId;
      const q=new Set((g.qualifiers||[]).map(x=>x&&x.teamId||x));
      const rows=open&&st.length?st.map(x=>({team:x.team||team[x.teamId]?.team||x.teamId,school:x.school||'',played:x.played??0,wins:x.wins??0,score:x.score??'',rank:x.rank??'',q:q.has(x.teamId)}))
        :(g.teamIds||[]).map(id=>{const x=st.find(y=>y.teamId===id)||team[id]||{};
          return{team:x.team||id,school:x.school||'',played:seen.filter(m=>(m.slots||[]).some(s=>tid(s)===id)).length,wins:seen.filter(m=>m.winnerTeamId===id).length,score:'',rank:'',q:false}});
      return{label:g.label||('สาย '+g.id),rows}}).filter(t=>t.rows.length);
    const pages=[];for(let i=0;i<tabs.length;i+=4)pages.push({comp,title,groups:tabs.slice(i,i+4),left:[],right:[],final:null});
    return[...pages,tree]}catch(e){console.warn('bracket',comp,e);return null}}).flat().filter(Boolean);
}
// the solo programmes (rescue, delivery): each team's two rounds and its best, from the runs already on air only
function oaRank(){
  const runs=OA.list.filter(m=>!m.h2h&&m.ok&&!m.noResult&&!m.bare&&OA.played.has(m.id)&&m.total!=='');
  const progs=[...new Set(runs.map(m=>m.prog))];
  return progs.map(prog=>({title:prog,rows:oaRankRows(runs.filter(m=>m.prog===prog))})).filter(x=>x.rows.length);
}
// one programme's runs: each team's best (more points, then less time, then fewer retries), the top 8
function oaRankRows(runs){const teams={};
  runs.forEach(m=>{const k=m.teamId||m.team,t=teams[k]=teams[k]||{team:m.team,school:m.school,r:{},best:null};
    t.r[m.round]=m;if(!t.best||m.total>t.best.total||(m.total===t.best.total&&(m.ms<t.best.ms||(m.ms===t.best.ms&&m.retry<t.best.retry))))t.best=m});
  return Object.values(teams).sort((a,b)=>b.best.total-a.best.total||a.best.ms-b.best.ms||a.best.retry-b.best.retry).slice(0,8)
    .map((t,i)=>({rank:i+1,team:t.team,school:t.school||'',r1:t.r[1]?t.r[1].total:'',r2:t.r[2]?t.r[2].total:'',best:t.best.total,time:fmtMs(t.best.ms)}));
}
// the fields right now, from RoboArena: who is on, the clock and the score; a field that is offline and idle is left out
function oaLive(){
  const b=OA.board;if(!b)return[];
  const names=Object.fromEntries((b.fields||[]).map(f=>[f.fieldId,f.name])),comp=b.competitions||{},now=b.serverTime||0;
  const run=x=>/run|start|live|play/i.test(String(x.state||'')),clock=x=>{const ms=+x.ms||0;return run(x)&&now&&x.sampledAt?Math.min(+x.durationMs||Infinity,ms+Math.max(0,now-x.sampledAt)):ms};
  const state=x=>run(x)?'run':/idle|ready|wait/i.test(String(x.state||''))?'idle':'stop';
  const one=x=>({field:names[x.field]||'',prog:comp[x.competition]||String(x.competition||'').toUpperCase(),state:state(x),ms:clock(x),dur:+x.durationMs||0});
  try{
    return[...(b.pairedLive||[]).map(x=>({...one(x),teams:(x.participants||[]).map(p=>({name:p.team||p.teamId||'',school:p.school||'',score:p.score??0}))})),
      ...(b.live||[]).map(x=>({...one(x),teams:[{name:x.team||x.teamId||'',school:x.school||'',score:x.total??0,max:x.maxScore||''}],round:x.round||''}))]
      .filter(x=>x.state!=='idle'||(b.live||[]).concat(b.pairedLive||[]).some(y=>y.online&&names[y.field]===x.field)).sort((a,b)=>a.field.localeCompare(b.field));
  }catch(e){console.warn('live',e);return[]}
}
function oaBoardSay(force){
  // nothing is fixed here: the programmes, groups and rounds are whatever RoboArena's board holds right now (a venue may
  // run no KidsBiT, a draw may change on the day); a programme without a single match is left out
  const mode=OA.brkShow==='ads'?'bracket':OA.brkShow;
  // atmosphere: the newest clips of the broll folder (at most 20), played by the window itself from the helper
  const list=mode==='rank'?oaRank():mode==='live'?oaLive():mode==='broll'?(OA.H?.broll||[]).slice(0,40).map(f=>OA_HELPER+'/broll/'+encodeURIComponent(f))
    :oaBracket().filter(b=>b.groups||b.left.length||b.right.length||b.final),has=list.length>0;
  const m={theme:OA.theme,mode,brackets:mode==='bracket'?list:[],rank:mode==='rank'?list:[],live:mode==='live'?list:[],broll:mode==='broll'?list:[],shown:has,vol:OA.brollVol,error:mode==='rank'||mode==='broll'?'':OA.boardErr,sub:VENUES.find(v=>v[0]===S.venue)[1],t:Date.now()},
    sig=JSON.stringify({...m,t:0});
  if(force||sig!==OA.boardSig){OA.boardSig=sig;OBS.say('board',m)}
  if(has!==OA.boardHas){OA.boardHas=has;oaBrkVis();oaDraw()}
}
// the window beside the countdown: the ads, or the board in their place
// with no bracket to show (none at this venue, or RoboArena not reached yet) the ads stay up: the window is never empty
async function oaBrkVis(){
  if(!OBS.ok)return;const ads=OA.brkShow==='ads'||!OA.boardHas;
  const en=async(n,on)=>{try{const{sceneItemId}=await OBS.req('GetSceneItemId',{sceneName:OA_BREAK,sourceName:n});await OBS.req('SetSceneItemEnabled',{sceneName:OA_BREAK,sceneItemId,sceneItemEnabled:on})}
    catch(e){if(n===OA_BOARD)toast('ซ่อน/โชว์ช่อง "PT ตาราง" ไม่ได้: กด "ตั้งฉากให้ใน OBS" อีกครั้ง')}};
  await en(OA_ADS,ads);await en(OA_ADVID,ads&&!!oaAdvid());await en(OA_BOARD,!ads);
}
async function oaBrkShowApply(){OA.boardHas=false;OA.boardSig='';await oaBrkVis();if(OA.brkShow==='ads'||!OA.brk)oaBoardOff();else if(OA.brkShow==='rank'||OA.brkShow==='broll')oaBoardSay(true);else oaBoard()}
const oaBoardOff=()=>{OA.boardSig='off';OBS.say('board',{theme:OA.theme,mode:'off',t:Date.now()})};
async function oaBreak(){
  if(!OBS.ok)return toast('ยังไม่ได้ต่อ OBS');
  OA.brk={mode:OA.brkMode,endsAt:Date.now()+OA.brkMin*60000};
  // the chosen music is set before the scene comes up, which starts it from the top
  if(oaSnd()&&OA.bgm)await OBS.req('SetInputSettings',{inputName:OA_MUSIC,inputSettings:{local_file:oaPath(oaSnd(),OA.bgm)}}).catch(()=>{});
  await OBS.req('SetInputMute',{inputName:OA_MUSIC,inputMuted:!OA.bgm}).catch(()=>{});
  OBS.say('break',oaBrkMsg());await oaBrkShowApply();
  try{await OBS.req('SetCurrentProgramScene',{sceneName:OA_BREAK})}catch(e){toast('สลับไปฉากพักเบรกไม่ได้: '+e.message+' · กด "ตั้งฉากให้ใน OBS" ก่อน');OA.brk=null;oaSay()}
  oaDraw();
}
function oaBrkMore(min){if(!OA.brk)return;OA.brk.endsAt=Math.max(Date.now(),Math.max(Date.now(),OA.brk.endsAt)+min*60000);OBS.say('break',oaBrkMsg());oaDraw()}
// the button goes straight back to the replay; a countdown that runs out lands on the stand-by card instead,
// so no clip starts before the host is ready ("▶ เริ่มเล่นคิว" starts it)
async function oaBrkEnd(timeUp){
  if(!OA.brk)return;const mode=OA.brk.mode;OA.brk=null;oaBoardOff();
  if(timeUp)oaIdle();else oaSay();if(mode!=='break')oaSound(OA_SND.open);
  try{await OBS.req('SetCurrentProgramScene',{sceneName:OA_SCENE})}catch(e){toast('สลับกลับฉากรีเพลย์ไม่ได้: '+e.message)}
  if(timeUp&&OA.brkHl&&oaRecapItems().some(x=>x.m||x.kind==='broll'))oaRecap();
  oaDraw();
}
async function obsStat(){
  if(!OBS.ok)return;
  try{const[s,r,g]=await Promise.all([OBS.req('GetStreamStatus'),OBS.req('GetRecordStatus'),OBS.req('GetStats')]);OA.stat={s,r,g}}catch(e){}
  // the live outputs: OBS's own stream and any other RTMP output (the "Multiple output" plugin's targets)
  try{const outs=(await OBS.req('GetOutputList')).outputs||[],net=outs.filter(o=>/rtmp|stream/i.test(o.outputKind||'')&&!/record|virtual|replay/i.test(o.outputName||''));
    const st=await Promise.all(net.filter(o=>o.outputActive).map(o=>OBS.req('GetOutputStatus',{outputName:o.outputName}).then(x=>({name:o.outputName,...x})).catch(()=>null)));
    OA.outs=st.filter(Boolean);
    if(OA.outs.length&&Date.now()-(OA.liveOff||0)>5000){OA.wasLive=true;OA.liveAt=Date.now()}}catch(e){}
  if(!OA.fps){try{const v=await OBS.req('GetVideoSettings');OA.fps=v.fpsNumerator/(v.fpsDenominator||1)}catch(e){}}
  oaAlerts();
  const el=document.getElementById('oastat');if(el)el.innerHTML=oaStatHtml();
}
// warnings at the top of the desk, worst first, each with what to do; a warning can be put away for 10 minutes
const OA_MUTE={};
// the live went out and then stopped while the desk did not stop it: the audience sees nothing
const oaDead=()=>!!(OBS.ok&&OA.wasLive&&!OA.outs?.length&&!OA.stat?.s?.outputActive);
function oaAlerts(){
  const a=[],now=Date.now(),H=OA.H||{},dr=H.drive||null,x=OA.stat;
  const add=(key,lvl,text,todo,act)=>{if(!(OA_MUTE[key]>now))a.push({key,lvl,text,todo,act})};
  try{
    // a desk that has never been connected: every on-air button is grey, so say why and offer the way out right here
    if(!OA.obsWant&&!OBS.ok)add('obsfirst','warn','ยังไม่ได้ต่อ OBS','ปุ่มออกอากาศจะกดได้หลังต่อ OBS','oaconnect');
    if(OA.obsWant&&!OBS.ok)add('obs','bad','OBS ไม่ได้ต่ออยู่','เปิด OBS ก่อน แล้วกดต่อใหม่','oareconnect');
    if(!OA.helperOk)add('helper','bad','ตัวช่วยห้องส่งไม่ตอบ: คลิปใหม่จะไม่เข้า','ดับเบิลคลิก open_Studio.cmd (ไม่ต้องปิด OBS)');
    if(oaDead())add('live','bad','ไลฟ์หยุดส่งภาพแล้ว (ทุกช่อง)','ถ้าไม่ได้ตั้งใจหยุด: เช็กเน็ต แล้วกดเริ่มไลฟ์ หรือ Start all ในกล่อง Multiple output','oastream');
    const drops=[...(OA.outs||[]),...(x?.s?.outputActive?[{name:'stream',...x.s}]:[])].map(o=>o.outputTotalFrames>300?o.outputSkippedFrames/o.outputTotalFrames*100:0);
    if(drops.some(d=>d>2))add('drop','warn',`ภาพไลฟ์กระตุก: เฟรมหลุด ${Math.max(...drops).toFixed(1)}%`,'เน็ตส่งไม่ทัน: ลด Bitrate ใน OBS (Settings → Output) เช่น 9000 → 6000');
    if(x?.g&&x.g.cpuUsage>85)add('cpu','warn',`เครื่องทำงานหนัก CPU ${Math.round(x.g.cpuUsage)}%`,'ปิดโปรแกรมอื่นที่ไม่ใช้ (เบราว์เซอร์แท็บเยอะ, เกม)');
    if(x?.g&&OA.fps&&x.g.activeFps<OA.fps*0.9)add('fps','warn',`OBS วาดภาพไม่ทัน ${Math.round(x.g.activeFps)}/${Math.round(OA.fps)} FPS`,'ลดความหนักใน OBS หรือเปลี่ยน FPS เป็น 30 (Settings → Video)');
    if(dr&&dr.lastError&&(!dr.lastListAt||now-Date.parse(String(dr.lastListAt).replace(' ','T'))>60000))add('drive','warn','ดึงไฟล์จาก Google Drive ไม่ได้','เช็กเน็ต ถ้ายังไม่หาย ดูข้อความในหน้าต่างดำ "PT Arena · ห้องส่ง"');
    if(OA.wantRun&&OA.newAt&&now-OA.newAt>20*60000&&!oaQueue().some(oaReady))add('quiet','warn','ไม่มีคลิปใหม่จาก RoboArena มา 20 นาทีแล้ว','ถามทีม RoboArena ว่าอัปคลิปปกติไหม ระหว่างรอ: พักเบรกโชว์ตารางสาย/อันดับ');
    fcAlerts(add);
    if(H.mediamtx===false)add('osmo','warn','ตัวรับภาพกล้อง Osmo (MediaMTX) ไม่ได้เปิด','ดับเบิลคลิก open_Studio.cmd ใหม่ จะเปิดให้เอง');
    if(H.diskFree!=null&&H.diskFree<10e9)add('disk','warn',`ที่ว่างในเครื่องเหลือ ${(H.diskFree/1e9).toFixed(1)} GB`,'ลบคลิปเก่าใน C:\\work\\stream-tools\\cache หรือไฟล์อัดเก่าใน Videos');
  }catch(e){console.warn('alerts',e)}
  const sig=a.map(x=>x.key+x.text).join('|'),dead=oaDead();OA.alerts=a;
  if(dead!==!!OA.dead){OA.dead=dead;if(S.ui.view==='onair')render()}
  if(sig!==OA.alertSig){OA.alertSig=sig;const el=document.getElementById('oaalerts');if(el)el.innerHTML=oaAlertHtml()}
}
const oaAlertHtml=()=>(OA.alerts||[]).map(x=>`<div class="oaal ${x.lvl}"><b>${x.lvl==='bad'?'●':'▲'} ${esc(x.text)}</b><span>${esc(x.todo)}</span>${x.act?`<button class="btn sm pri" data-act="${x.act==='oastream'?'oastream':'oaconnect'}">${x.act==='oastream'?'● เริ่มไลฟ์':x.act==='oareconnect'?'↻ ต่อใหม่':'🔌 ต่อ OBS'}</button>`:''}<button class="btn sm" data-act="oamute" data-v="${x.key}">รับทราบ 10 นาที</button></div>`).join('');
function oaStatHtml(){
  const x=OA.stat;if(!OBS.ok||!x)return'';
  const drop=x.s.outputTotalFrames?x.s.outputSkippedFrames/x.s.outputTotalFrames*100:0,tc=t=>esc((t||'00:00:00').split('.')[0]);
  return`<span class="oas ${x.s.outputActive?'live':''}">${x.s.outputActive?'● LIVE '+tc(x.s.outputTimecode):'○ OFF AIR'}</span>
    <span class="oas ${x.r.outputActive?'rec':''}">${x.r.outputActive?'⏺ REC '+tc(x.r.outputTimecode):'○ REC'}</span>
    <span class="oas ${drop>1?'bad':''}">DROP ${drop.toFixed(1)}%</span>
    <span class="oas ${x.g.cpuUsage>80?'bad':''}">CPU ${Math.round(x.g.cpuUsage||0)}%</span>
    <span class="oas ${x.g.activeFps<28?'bad':''}">${Math.round(x.g.activeFps||0)} FPS</span>`;
}

// the desk's own clock runs in a worker: a page in the background has its timers slowed, a worker does not
let OA_TICKS=null;
function oaClock(){
  if(OA_TICKS)return;
  const tick=()=>{oaTick();if(OA.phase==='hl')oaHlTick();if(OA.waitAt&&Date.now()>=OA.waitAt){const f=OA.waitFn;OA.waitAt=0;OA.waitFn=null;f?.()}
    if(OA.brk){const left=OA.brk.endsAt-Date.now(),el=document.getElementById('oabrk');if(el)el.textContent=fmtMs(Math.max(0,left)).split('.')[0];if(left<=0&&OA.brkAuto)oaBrkEnd(true)}
    if(Date.now()-(OA.statAt||0)>2000){OA.statAt=Date.now();obsStat()}
    if(Date.now()-(OA.helpAt||0)>3000){OA.helpAt=Date.now();oaHelper().then(()=>{if(!OBS.ok)oaAlerts()});oafLook()}
    if(OA.brk&&((OA.brkShow==='bracket'&&Date.now()-OA.boardAt>10000)||(OA.brkShow==='live'&&Date.now()-OA.boardAt>3000)))oaBoard();
    if(OA.brk&&(OA.brkShow==='rank'||OA.brkShow==='broll')&&Date.now()-OA.boardAt>5000){OA.boardAt=Date.now();oaBoardSay()}
    if(OA.brkShow!=='bracket'&&OA.brkShow!=='live'&&Date.now()-(OA.advAt||0)>30000&&OA.list.some(x=>x.h2h&&x.matchId)){OA.advAt=Date.now();oaBoardFetch()}};
  try{OA_TICKS=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),250)'],{type:'text/javascript'})));OA_TICKS.onmessage=tick}
  catch(e){OA_TICKS=setInterval(tick,250)}
}
async function oaHelper(){
  const look=()=>[OA.helperOk,Object.keys(OA.cache).length,OA.H?.mediamtx,OA.H?.busy,OA.H?.error,(OA.H?.ips||[]).join()].join('|'),was=look();
  try{const r=await fetch(OA_HELPER+'/state?sig='+encodeURIComponent(OA.hsig),{cache:'no-store'});const d=await r.json();
    OA.H=d;OA.cache=d.clips||{};OA.helperOk=true;
    if(d.matches){OA.hsig=d.sig;OA.files=d.matches;OA.webm=d.webm||[];OA.stable=new Set(d.stable||[])}
    if(!OA.ipSeen&&d.ips?.[0]){OA.ipSeen=d.ips[0];oaKeep()}
    oaScan()}
  // the last answer is kept: the queue and the paths stay while the helper is restarted
  catch(e){OA.helperOk=false;OA.hsig=''}
  if(was!==look())oaDraw();
}
// the clip as the match folder names it, and the copy OBS can jump in when the helper has made one
const oaRel=m=>[...m.rel,m.file].join('/');
const oaCopy=m=>OA.cache[oaRel(m)]||'';
const oaWait=(ms,fn)=>{OA.waitAt=Date.now()+ms;OA.waitFn=fn};
const oaStopWait=()=>{OA.waitAt=0;OA.waitFn=null};
const oaMedia=(a,input=OA_CLIP)=>OBS.req('TriggerMediaInputAction',{inputName:input,mediaAction:'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_'+a}).catch(()=>{});

// a clip that cannot be played is set aside (shown in the waiting list) and the queue moves on
function oaFail(m,why){
  if(m)OA.bad.set(m.id,why);toast((m?m.team+': ':'')+why);
  OA.cur=null;OA.phase='idle';
  if(OA.auto&&OA.wantRun&&OBS.ok)oaWait(1500,oaNext);else oaToIdle();
  oaDraw();
}
async function oaPlay(m){
  if(!m)return oaToIdle();
  if(m.prog){OA.block=m.prog;OA.blockShown=m.prog}
  if(!OBS.ok){toast('ยังไม่ได้ต่อ OBS');return oaToIdle()}
  if(!oaSrc()){toast('ยังไม่ได้เปิดตัวช่วยห้องส่ง: ดับเบิลคลิก open_Studio.cmd');return oaToIdle()}
  // the walking camera is on air: the clip waits until the replay scene is back
  if(OA.scene&&OA.scene!==OA_SCENE){OA.hold=true;OA.wantRun=true;return oaToIdle()}
  oaStopWait();
  const copy=oaCopy(m),gen=++OA.gen,path=copy||[oaSrc().replace(/[\\/]+$/,''),...m.rel,m.file].join('\\');
  OA.cur=m;OA.nextM=null;OA.phase='load';OA.wantRun=true;OA.offAir=false;OA.paused=false;oaBatchMark(m);
  try{await OBS.req('SetInputSettings',{inputName:OA_CLIP,inputSettings:{is_local_file:true,local_file:path}});await oaMedia('RESTART')}
  catch(e){if(gen===OA.gen)oaFail(m,'OBS เปิดคลิปไม่ได้ '+e.message+(e.code===600?' · กด "ตั้งฉากให้ใน OBS" ก่อน':''));return}
  if(gen!==OA.gen)return;
  OA.phase='play';OA.shown=0;OA.cursor=0;OA.dur=0;OA.t0=Date.now();OA.seen=false;OA.seekable=!!copy;OA.jumped=false;
  // RoboArena's clips carry no length or index, so OBS cannot jump inside them (tested: a jump ends the clip).
  // With the helper's copy the set-up is skipped (the jump happens once the clip plays); without it the set-up is
  // covered by the get-ready card, lifted 3 s before the run starts.
  OA.cover=OA.skipSetup&&m.start>4000;
  OBS.say(OA.cover?'intro':'play',oaInfo(m));
  oaDraw();
}
async function oaTick(){
  if(OA.phase!=='play'||!OBS.ok||OA.ticking)return;
  OA.ticking=true;const gen=OA.gen,m=OA.cur;
  try{
    const r=await OBS.req('GetMediaInputStatus',{inputName:OA_CLIP});
    if(gen!==OA.gen||OA.cur!==m||OA.phase!=='play')return;
    const st=r.mediaState,t=r.mediaCursor??0;OA.cursor=t;OA.dur=r.mediaDuration>0?r.mediaDuration:0;
    if(!OA.offAir)OA.paused=st==='OBS_MEDIA_STATE_PAUSED';
    if(st==='OBS_MEDIA_STATE_PLAYING')OA.seen=true;
    // the file would not open, or never started: set it aside instead of sitting on a black picture
    const age=Date.now()-OA.t0;
    if(!OA.seen&&(age>10000||(age>3000&&/ERROR|NONE|STOPPED/.test(st))))return oaFail(m,'เปิดคลิปไม่ได้ ตรวจว่าไฟล์อยู่ในเครื่องครบ และที่อยู่โฟลเดอร์ถูก');
    if(OA.seekable&&!OA.jumped&&st==='OBS_MEDIA_STATE_PLAYING'){OA.jumped=true;if(OA.cover&&t<m.start-3000){await OBS.req('SetMediaInputCursor',{inputName:OA_CLIP,mediaCursor:Math.round(m.start-3000)});return}}
    if(OA.cover&&t>=m.start-3000){OA.cover=false;OBS.say('play',oaInfo(m))}
    let sc=0;for(const s of m.steps){if(s.v<=t)sc=s.total;else break}
    OA.shown=sc;
    // a little after the run ends there is nothing more to see
    if(OA.seen&&age>1500&&(st==='OBS_MEDIA_STATE_ENDED'||(m.end!=null&&t>m.end+2500)))return oaDone();
    const span=m.end!=null?m.end+2500:OA.dur,p=document.getElementById('oaprog');if(p&&span>0)p.style.width=Math.min(100,t/span*100)+'%';
    const c=document.getElementById('oaclock');if(c)c.textContent=fmtMs(Math.max(0,t-(m.start||0)));
    const b=document.getElementById('oascore');if(b)b.textContent=sc;
  }catch(e){}finally{OA.ticking=false}
}
// the run is over: the confirmed result, then who is next, then the next clip
function oaDone(){
  const m=OA.cur;if(!m||OA.phase!=='play')return;
  oaMedia('PAUSE');OA.played.add(m.id);oaKeep();OA.phase='result';OA.frame='';
  // the clip's last picture goes along, for the result card to shrink into its window
  const shown=OA.gen;
  const quiet=m.bare||m.noResult;
  if(!quiet)OBS.req('GetSourceScreenshot',{sourceName:OA_CLIP,imageFormat:'jpg',imageWidth:1920,imageHeight:1080,imageCompressionQuality:82})
    .then(r=>{OA.frame=r.imageData||''},()=>{}).then(()=>{if(OA.gen===shown&&OA.phase==='result'&&OA.cur===m)OBS.say('result',oaRes(m))});
  if(!OA.brk&&!quiet)oaSound(OA_SND.sting);oaDraw();
  oaWait(quiet?1500:10000,()=>{
    // a knockout match: where the winner goes now, or the title, on a short card of its own before what comes next
    const adv=!quiet&&oaAdvance(m);
    if(adv&&OA.gen===shown&&OA.phase==='result'){OA.phase='adv';OA.adv=adv;OBS.say('title',adv);oaDraw();return oaWait(3500,()=>oaAfter(m))}
    oaAfter(m)});
}
function oaAfter(m){{
    const n=OA.auto&&oaQueue().find(oaReady);
    if(!n)return oaBatchCut()||oaToIdle();
    if(OA.scene&&OA.scene!==OA_SCENE){OA.hold=true;return oaToIdle()}
    oaBlockOpen(n,()=>{
      OA.phase='next';OA.nextM=n;OBS.say('next',oaInfo(n));if(!OA.brk)oaSound(OA_SND.sting);oaDraw();
      // dropped or played while its card was up: take whatever is next now
      oaWait(5000,()=>oaPlay(OA.played.has(n.id)||OA.bad.has(n.id)?oaQueue().find(oaReady):n))})}
}
// from RoboArena's bracket: the round the winner of this match plays next and against whom (a name only when that
// result has been on air too), or the title when this game wins the final series. Nothing when the board is not there.
function oaAdvance(m){
  try{
    if(!m.h2h||!m.matchId||!OA.board)return null;
    const w=m.teams.find(t=>t.winner);if(!w)return null;
    const aired=new Set(OA.list.filter(x=>x.matchId&&OA.played.has(x.id)).map(x=>x.matchId));
    for(const[comp,br]of Object.entries(OA.board.brackets||{})){
      const rounds=[...(br.groups||[]).flatMap(g=>g.rounds||[]),...(br.finals||[])],all={},roundOf={};
      rounds.forEach(r=>(r.matches||[]).forEach(x=>{all[x.id]=x;roundOf[x.id]=r.label||''}));
      const me=all[m.matchId];if(!me)continue;
      const prog=(OA.board.competitions||{})[comp]||m.prog;
      // the final: a series; the card comes only with the game that wins it
      if(me.series){const s=m.series;return s&&s.winner?{eyebrow:'แชมป์',tag:'CHAMPION',title:s.winner,sub:`คว้าแชมป์ ${prog} · ซีรีส์ ${s.wins.join('–')}`}:null}
      const nx=rounds.flatMap(r=>r.matches||[]).find(x=>(x.slots||[]).some(sl=>sl.fromMatchId===me.id&&sl.outcome!=='loser'));if(!nx)return null;
      const other=(nx.slots||[]).find(sl=>sl.fromMatchId!==me.id)||{},team=id=>(br.teams||[]).find(t=>t.teamId===id)?.team||id;
      const src=other.fromMatchId&&all[other.fromMatchId],ow=src&&src.winnerTeamId&&aired.has(src.id)?src.winnerTeamId:null;
      const top=new Set((br.groups||[]).flatMap(g=>{const rs=g.rounds||[];return(rs[rs.length-1]?.matches||[]).map(x=>x.id)}));
      // the other side comes from a group table: its name is not given here, its place in the group is
      const vs=other.fromGroup?`ที่ ${other.rank} สาย ${other.fromGroup}`:other.teamId&&!other.fromMatchId?team(other.teamId):ow?team(ow):src?(top.has(src.id)?`แชมป์สาย ${src.group}`:src.group?`ผู้ชนะคู่ ${src.number} สาย ${src.group}`:`ผู้ชนะ${(roundOf[src.id]||'').replace(/^รอบ(?![\s\d])/,'')} คู่ ${src.number}`):'';
      return{eyebrow:'เข้ารอบ',tag:'ADVANCES',title:w.name,sub:['→ '+(roundOf[nx.id]||'รอบต่อไป'),vs?'พบ '+vs:''].filter(Boolean).join(' · ')};
    }
  }catch(e){console.warn('advance',e)}
  return null;
}
// highlights: the best runs of one programme and round, only the moments that matter (the last scoring moves to
// the finish, at most 15 s each), each after a card with its rank. Needs the helper's copies, since it jumps.
// the highlight reel: "*" = the latest matches of every programme (for viewers who join late, or after lunch), otherwise
// one programme and round. Only matches already shown on air: a highlight never gives away a result viewers have not seen.
const OA_HL_ALL='*',OA_HL_MAX=8;
const oaHlCard=m=>{if(!m.h2h)return{title:m.team,sub:`${m.total} คะแนน · เวลา ${fmtMs(m.ms)}`};
  const w=m.teams.find(t=>t.winner),l=m.teams.find(t=>!t.winner),sc=w&&l&&w.score!=null&&l.score!=null?` · ${w.score}–${l.score}`:'';
  // the winner alone is the big line (one team name, as long as the result card's), the rest goes underneath
  const ser=m.series?`ซีรีส์ ${m.series.wins.join('–')}`+(m.series.winner===w.name?' · คว้าแชมป์':''):'';
  return{title:w.name,sub:[l?'ชนะ '+l.name:'',sc.slice(3),ser].filter(Boolean).join(' · ')}};
function oaHlPick(group,round){
  const aired=OA.list.filter(m=>m.ok&&!m.noResult&&!m.bare&&OA.played.has(m.id)&&oaCopy(m)&&(m.h2h||m.total>0));
  // a pair match: its last 12 seconds, where it is decided; a solo run: its last scoring moments
  const seg=x=>{const m=x.m;if(m.h2h){const to=(m.end??m.start+12000)+1500;return{...x,from:Math.max(to-13500,m.start,0),to}}
    const last=m.steps.length?m.steps[Math.max(0,m.steps.length-3)].v:m.start,to=(m.end??(m.steps.at(-1)?.v||m.start)+3000)+1500;
    return{...x,from:Math.max(to-15000,last-3000,0),to}};
  if(group===OA_HL_ALL)return aired.slice(-OA_HL_MAX).map(m=>seg({m,label:m.prog,...oaHlCard(m)}));
  const pool=aired.filter(m=>oaGroup(m)===group&&String(m.round)===String(round));
  const pairs=pool.filter(m=>m.h2h).slice(-OA_HL_MAX).map(m=>({m,label:'ไฮไลต์',...oaHlCard(m)}));
  const solo=pool.filter(m=>!m.h2h);
  const best=[...solo].sort((a,b)=>b.total-a.total||a.ms-b.ms).slice(0,3).map((m,i)=>({m,label:`อันดับ ${i+1}`,...oaHlCard(m)}));
  const fast=[...solo].sort((a,b)=>a.ms-b.ms)[0];
  if(fast&&!best.some(x=>x.m===fast))best.push({m:fast,label:'ทำเวลาเร็วที่สุด',...oaHlCard(fast)});
  return[...pairs,...best].map(seg);
}
const OA_SHOT=4000,OA_RECAP_MAX=8;
function oaRecapItems(){
  const since=OA.recapAt||0,aired=OA.list.filter(m=>m.ok&&!m.noResult&&!m.bare&&OA.played.has(m.id)&&oaCopy(m)&&(m.h2h||m.total>0));
  let ms=aired.filter(m=>(m.at||0)>since);if(!ms.length)ms=aired;
  const picks=oaHlPick(OA_HL_ALL).filter(x=>ms.includes(x.m)).slice(-OA_RECAP_MAX);
  const files=(OA.H?.broll||[]).filter(f=>!/\.(jpe?g|png|webp)$/i.test(f)).slice(0,12),dir=OA.H?.brollDir||'';let b=0;
  const shot=()=>files.length&&dir?{kind:'broll',file:oaPath(dir,files[b%files.length]),k:(b++*0.61+(OA.recapN||0)*0.37)%1}:null;
  const h=new Date().getHours(),period=h<12?'ช่วงเช้า':h<17?'ช่วงบ่าย':'วันนี้';
  const out=[{kind:'card',eyebrow:'เก็บตก · RECAP',tag:'RECAP',title:`เก็บตก${period}`,sub:picks.length?`${picks.length} แมตช์ที่ผ่านมา`:'',ms:3500},shot(),shot()];
  picks.forEach((x,i)=>{out.push(x);if(i%2===1&&i<picks.length-1)out.push(shot())});
  out.push(shot(),{kind:'card',eyebrow:'เก็บตก · RECAP',tag:'RECAP',title:'ติดตามการแข่งขันต่อ',sub:VENUES.find(v=>v[0]===S.venue)[1],ms:3000});
  return out.filter(Boolean);
}
function oaRecap(){
  if(OA.phase==='play'||OA.phase==='load')return toast('รอคลิปนี้จบก่อน หรือกด "จบคลิปนี้"');
  if(!OBS.ok)return toast('ยังไม่ได้ต่อ OBS');
  const items=oaRecapItems();if(!items.some(x=>x.m||x.kind==='broll'))return toast('ยังไม่มีแมตช์ที่ออกอากาศแล้ว หรือคลิปบรรยากาศ ให้ทำเก็บตก');
  oaStopWait();OA.gen++;OA.cur=null;OA.nextM=null;OA.phase='hl';OA.hl={items,i:-1,recap:true};
  OA.recapAt=Date.now();OA.recapN=(OA.recapN||0)+1;oaSound(OA_SND.sting);oaHlNext();
}
function oaHlStart(group=OA.hlGroup,round=OA.hlRound){
  if(OA.phase==='play'||OA.phase==='load')return toast('รอคลิปนี้จบก่อน หรือกด "จบคลิปนี้"');
  if(!OBS.ok)return toast('ยังไม่ได้ต่อ OBS');
  const items=oaHlPick(group,round);if(!items.length)return toast('ยังไม่มีแมตช์ที่ทำไฮไลต์ได้');
  oaStopWait();OA.gen++;OA.cur=null;OA.nextM=null;OA.phase='hl';OA.hl={items,i:-1};
  OBS.say('title',group===OA_HL_ALL?{eyebrow:'HIGHLIGHT · ไฮไลต์',tag:'HIGHLIGHT',title:'สรุปแมตช์ที่ผ่านมา',sub:`${items.length} แมตช์ล่าสุด`}
    :{eyebrow:'HIGHLIGHT · ไฮไลต์',tag:'HIGHLIGHT',title:group,sub:round===''?(items[0].m.stageName||''):'รอบ '+round});oaSound(OA_SND.sting);oaDraw();
  oaWait(4000,oaHlNext);
}
function oaHlNext(){
  const h=OA.hl;if(!h||OA.phase!=='hl')return;
  h.i++;const x=h.items[h.i];
  if(!x){OA.hl=null;oaToIdle();if(OA.auto&&OA.wantRun)oaWait(1500,oaNext);return}
  if(x.kind==='card'){oaMedia('PAUSE');OA.cur=null;OBS.say('title',{eyebrow:x.eyebrow||'',tag:x.tag||'RECAP',title:x.title,sub:x.sub||''});oaDraw();return oaWait(x.ms||3000,oaHlNext)}
  // an atmosphere shot goes straight in, no card before it; a match gets its card first
  const load=async()=>{
    if(OA.hl!==h)return;
    try{await OBS.req('SetInputSettings',{inputName:OA_CLIP,inputSettings:{is_local_file:true,local_file:x.file||oaCopy(x.m)}});await oaMedia('RESTART')}catch(e){return oaHlNext()}
    h.seg=x;h.jumped=false;h.t0=Date.now();OA.cur=x.m||null;oaDraw()};
  if(x.kind==='broll')return load();
  oaMedia('PAUSE');OBS.say('title',{eyebrow:x.label,tag:'HIGHLIGHT',title:x.title,sub:x.sub});oaDraw();
  oaWait(3000,load);
}
async function oaHlTick(){
  const h=OA.hl,x=h?.seg;if(!x||OA.ticking)return;
  OA.ticking=true;
  try{const r=await OBS.req('GetMediaInputStatus',{inputName:OA_CLIP});if(OA.hl!==h||h.seg!==x)return;
    const st=r.mediaState,t=r.mediaCursor??0;
    if(!h.jumped){if(st==='OBS_MEDIA_STATE_PLAYING'){h.jumped=true;
        // an atmosphere shot picks its stretch once the file's length is known: past the first second, a different
        // place each time, OA_SHOT long; only the corner mark is on screen over it
        if(x.from==null){const d=+r.mediaDuration||0,span=Math.max(0,d-1000-OA_SHOT);x.from=d>OA_SHOT+2000?1000+span*((x.k||0)%1):0;x.to=x.from+OA_SHOT}
        await OBS.req('SetMediaInputCursor',{inputName:OA_CLIP,mediaCursor:Math.round(x.from)});
        if(x.m)OBS.say('play',oaInfo(x.m));else OBS.say('cam',oaIdleMsg())}
      else if(Date.now()-h.t0>10000){h.seg=null;oaHlNext()}return}
    if(t>=x.to||st==='OBS_MEDIA_STATE_ENDED'){h.seg=null;oaHlNext()}
  }catch(e){}finally{OA.ticking=false}
}
function oaToIdle(){OA.gen++;OA.phase='idle';OA.cur=null;OA.nextM=null;OA.cover=false;OBS.say('idle',oaIdleMsg());oaDraw()}
function oaNext(){const n=oaQueue().find(oaReady);if(n)return oaBlockOpen(n,()=>oaPlay(n));oaBatchCut()||oaToIdle()}
// before the first clip of a new block: "ช่วงต่อไป · <programme> · N แมตช์" for 4 s; the same block again needs no card
function oaBlockOpen(n,go){
  if(OA.batch)return oaBatchPart(n,go);
  try{
    if(!OA.blocks||!n.prog||n.prog===OA.blockShown){OA.block=n.prog||OA.block;return go()}
    const cnt=oaQueue().filter(m=>m.prog===n.prog&&oaReady(m)).length;
    OA.block=OA.blockShown=n.prog;OA.gen++;OA.phase='blk';
    OA.blk={eyebrow:'ช่วงต่อไป',tag:'NEXT UP',title:n.prog,sub:cnt>1?`${cnt} แมตช์`:''};
    OBS.say('title',OA.blk);if(!OA.brk)oaSound(OA_SND.sting);oaDraw();
    oaWait(4000,go);
  }catch(e){console.warn('block card',e);go()}
}
function oaIdle(){oaStopWait();OA.hl=null;oaMedia('STOP');OA.wantRun=false;OA.hold=false;OA.offAir=false;oaToIdle()}

// Record as batches: the ready queue goes into OBS recordings, never live. One file per programme; inside a file the
// clips run part by part in RoboArena's own round order (round, or stage for a bracket), with the normal graphics.
// Each file is named by setting OBS's Filename Formatting; the owner's own value comes back at the end.
// The file boundary: one file for everything would be oaBatchFileOf=()=>''
const oaBatchFileOf=m=>m.prog;
const oaPartShort=m=>m.round!==''&&m.round!=null?'รอบ '+m.round:m.stageName||(m.stage?'STAGE '+m.stage:'ไม่มีชื่อรอบ');
const oaPartName=m=>[m.prog,oaPartShort(m)].filter(Boolean).join(' · ');
const oaPartRank=m=>m.round!==''&&m.round!=null?+m.round:m.stage!==''&&isFinite(+m.stage)?+m.stage:Infinity;
function oaBatchGroups(){
  const q=oaQueue().filter(oaReady),progAt=new Map(),parts=new Map();
  q.forEach((m,i)=>{if(!progAt.has(m.prog))progAt.set(m.prog,i);const k=[m.prog,m.round,m.stage||''].join('|');
    if(!parts.has(k))parts.set(k,{m,at:i,ids:[]});parts.get(k).ids.push(m.id)});
  const files=new Map();
  for(const x of[...parts.values()].sort((a,b)=>progAt.get(a.m.prog)-progAt.get(b.m.prog)||oaPartRank(a.m)-oaPartRank(b.m)||a.at-b.at)){
    const f=oaBatchFileOf(x.m);if(!files.has(f))files.set(f,{label:f||'ทุกรายการ',parts:[],ids:[]});const F=files.get(f);
    F.parts.push({label:f?oaPartShort(x.m):oaPartName(x.m),ids:x.ids,at:null});F.ids.push(...x.ids)}
  return[...files.values()];
}
const oaBatchFile=(i,g)=>`PT ${String(i+1).padStart(2,'0')} ${g.label.replace(/ · /g,' - ').replace(/[\\/:*?"<>|%]/g,'').trim()} %CCYY-%MM-%DD %hh-%mm-%ss`;
const oaChapAt=ms=>{const t=Math.floor(ms/1000),h=Math.floor(t/3600),mm=String(Math.floor(t/60)%60).padStart(2,'0'),ss=String(t%60).padStart(2,'0');return h?`${h}:${mm}:${ss}`:`${mm}:${ss}`};
// chapters for the video: where each part begins in its file; the first part is 00:00, as video sites ask
const oaChapters=b=>b.groups.filter(g=>g.parts.some(p=>p.at!=null)).map((g,i)=>[g.file||g.label,...g.parts.filter(p=>p.at!=null).map((p,j)=>`${j?oaChapAt(p.at):'00:00'} ${p.label}`)].join('\n')).join('\n\n');
// a clip starts: the first clip of a part notes how far into the recording the part begins (OBS's own record duration,
// or the desk's clock from the moment OBS said it was recording, when OBS gives no duration)
async function oaBatchMark(m){
  const b=OA.batch,g=b?.state==='rec'&&b.groups[b.i],p=g&&g.parts.find(x=>x.ids.includes(m.id));if(!p||p.at!=null)return;
  p.at=Date.now()-b.t0;p.src='desk';
  try{const r=await OBS.req('GetRecordStatus');if(r.outputActive&&isFinite(r.outputDuration)&&r.outputDuration>=0){p.at=+r.outputDuration;p.src='obs'}}catch(e){}
  oaDraw();
}
// a recorded file runs like a programme: an opening card while the recording starts, a card at each part, and a closing
// card with the programme's standings before the recording stops. Only inside a batch; the live show never sees them.
const OA_BCARD_MS={open:7000,part:3000,close:9000};
const OA_BCARD={open:'OPENING · ป้ายเปิดไฟล์',part:'PART · ป้ายขึ้นรอบ',close:'CLOSING · ป้ายปิดไฟล์'};
function oaBatchCard(k,m,then){OA.gen++;OA.phase='bcard';OA.bcard={k,m};OBS.say(k,m);oaDraw();if(then)oaWait(OA_BCARD_MS[k],then)}
const oaBatchClips=g=>g.ids.map(id=>OA.list.find(m=>m.id===id)).filter(Boolean);
const oaBatchProg=g=>{const p=[...new Set(oaBatchClips(g).map(m=>m.prog).filter(Boolean))];return p.length===1?p[0]:''};
const oaBatchOpenMsg=g=>{const v=VENUES.find(v=>v[0]===S.venue)||[];return{prog:oaBatchProg(g),sub:v[1]||'',date:v[2]||''}};
// before the first clip of a part: its card, and the part's chapter mark where the card begins
function oaBatchPart(n,go){
  const b=OA.batch,g=b.state==='rec'&&b.groups[b.i],p=g&&g.parts.find(x=>x.ids.includes(n.id));
  if(!p||p.at!=null)return go();
  oaBatchMark(n);
  oaBatchCard('part',{prog:n.prog||'',title:oaPartShort(n),sub:p.ids.length>1?`${p.ids.length} แมตช์`:''},go);oaSound(OA_SND.sting);
}
// the closing standings. Solo: RoboArena's official ranking of the programme, top 8 in their order; without it, every
// confirmed current run of the programme, aired or not, ranked as oaRank does.
// Pair: once the deciding game has been on air, RoboArena's places 1, 2 and 3 as their board names them; nothing is worked out
async function oaBatchCloseMsg(g){
  const ms=oaBatchClips(g),prog=oaBatchProg(g),out={prog,sub:(VENUES.find(v=>v[0]===S.venue)||[])[1]||'',h2h:ms.some(m=>m.h2h),rows:[],places:[],champion:''};
  if(!prog)return out;
  await Promise.race([oaBoardFetch(),oaSleep(4000)]);
  const b=OA.board||{},comp=String((ms.find(m=>m.comp)||{}).comp||'').toLowerCase(),num=v=>typeof v==='number'&&isFinite(v);
  if(!out.h2h){
    const off=(Array.isArray(b.rankings)?b.rankings:[]).filter(r=>r&&comp&&String(r.competition).toLowerCase()===comp&&num(r.rank)).sort((x,y)=>x.rank-y.rank).slice(0,8);
    out.rows=off.length?off.map(r=>({rank:r.rank,team:r.team||r.teamId,school:r.school||'',r1:r.rounds?.[1]?.total??'',r2:r.rounds?.[2]?.total??'',best:r.total??'',time:num(r.ms)?fmtMs(r.ms):''}))
      :oaRankRows(OA.list.filter(m=>m.prog===prog&&!m.h2h&&m.ok&&!m.replaced&&!m.noResult&&!m.bare&&m.total!==''));
    return out}
  try{const t=oaBracket().find(x=>x.final&&(x.title===prog||(comp&&String(x.comp).toLowerCase()===comp)));
    out.champion=t?.final.champion||'';
    const br=t&&out.champion&&(b.brackets||{})[t.comp],top=br&&br.championTeamId;
    if(top){const team=id=>(br.teams||[]).find(x=>x.teamId===id)||{};
      const fin=br.finals||[],ids=[...Object.keys(br.finalSeries?.wins||{}),...((fin[fin.length-1]?.matches||[])[0]?.slots||[]).map(s=>s.teamId)];
      const other=[...new Set(ids.filter(id=>id&&id!==top))];
      out.places=[[1,top,'ชนะเลิศ'],[2,other.length===1?other[0]:'','รองชนะเลิศ'],[3,br.thirdTeamId,'อันดับ 3']].filter(p=>p[1])
        .map(([rank,id,label])=>({rank,team:team(id).team||id,school:team(id).school||'',label}))}
  }catch(e){console.warn('close card',e)}
  return out;
}
const OA_FMT={parameterCategory:'Output',parameterName:'FilenameFormatting'},OA_FMT_KEY='ptarena:oafmt';
const oaSleep=ms=>new Promise(f=>setTimeout(f,ms));
async function oaRecWait(on,ms){
  for(const end=Date.now()+ms;Date.now()<end;await oaSleep(500))try{if(!!(await OBS.req('GetRecordStatus')).outputActive===on)return true}catch(e){}
  return false}
async function oaRecStop(){let p='';try{p=(await OBS.req('StopRecord')).outputPath||''}catch(e){}return await oaRecWait(false,30000)?p:null}
// the page closed in the middle of a batch: the owner's file name format is put back the next time OBS connects
async function oaFmtBack(){
  let v;try{v=localStorage.getItem(OA_FMT_KEY)}catch(e){}
  if(v==null||OA.batch)return;
  try{await OBS.req('SetProfileParameter',{...OA_FMT,parameterValue:JSON.parse(v)});localStorage.removeItem(OA_FMT_KEY)}catch(e){}
}
function oaBatchSay(lines){OA.batchMsg=lines;toast(lines[0]);oaDraw()}
async function oaBatchGo(){
  if(OA.batch)return;
  const again='แล้วกด "อัดเป็นชุด" อีกครั้ง';
  if(!OBS.ok)return oaBatchSay(['ยังไม่ได้ต่อ OBS','1. เปิดกล่อง OBS CONNECTION ด้านล่าง','2. กด "ต่อ OBS"']);
  let s,r;try{[s,r]=await Promise.all([OBS.req('GetStreamStatus'),OBS.req('GetRecordStatus')])}
  catch(e){return oaBatchSay(['ถาม OBS ไม่ได้: '+e.message,'1. เช็กว่า OBS ยังเปิดอยู่','2. กด "ต่อใหม่" '+again])}
  if(s.outputActive)return oaBatchSay(['ไลฟ์อยู่ อัดเป็นชุดไม่ได้','1. กด "หยุดไลฟ์" ก่อน','2. '+again]);
  if(r.outputActive)return oaBatchSay(['OBS อัดอยู่แล้ว','1. กด "หยุดอัด" ก่อน','2. '+again]);
  if(OA.phase!=='idle'||OA.brk)return oaBatchSay(['ห้องส่งยังเล่นอยู่','1. กด "หน้าพัก" ก่อน','2. '+again]);
  if(OA.scene!==OA_SCENE)return oaBatchSay(['OBS ไม่ได้อยู่ฉากรีเพลย์','1. กดปุ่ม "🎞 รีเพลย์"','2. '+again]);
  const groups=oaBatchGroups();if(!groups.length)return oaBatchSay(['ยังไม่มีคลิปที่พร้อมอัด']);
  let named=false,fmt=null;
  try{fmt=(await OBS.req('GetProfileParameter',OA_FMT)).parameterValue??null;named=true;try{localStorage.setItem(OA_FMT_KEY,JSON.stringify(fmt))}catch(e){}}catch(e){}
  OA.batchMsg=null;OA.batch={groups,i:-1,list:[],state:'',named,fmt,auto:OA.auto,t0:0};OA.auto=true;
  oaBatchStep();
}
async function oaBatchStep(){
  const b=OA.batch;if(!b)return;b.i++;
  if(b.i>=b.groups.length)return oaBatchEnd(Object.assign(['อัดครบ '+b.groups.length+' ไฟล์แล้ว'],{ok:true}));
  const g=b.groups[b.i];b.state='start';
  // the opening card is up before the recording starts, so the file begins on it
  oaBatchCard('open',oaBatchOpenMsg(g));
  try{
    if(b.named)await OBS.req('SetProfileParameter',{...OA_FMT,parameterValue:oaBatchFile(b.i,g)});
    await OBS.req('StartRecord');
    if(!await oaRecWait(true,10000))throw new Error('OBS ไม่เริ่มอัด');
  }catch(e){if(OA.batch===b)oaBatchEnd(['เริ่มอัดไฟล์ '+(b.i+1)+' ไม่ได้: '+e.message,'1. ดูใน OBS ว่าที่เก็บไฟล์อัดยังมีที่ว่าง','2. '+'แล้วกด "อัดเป็นชุด" อีกครั้ง (อันที่อัดแล้วไม่อัดซ้ำ)']);return}
  if(OA.batch!==b||b.state!=='start')return;
  b.t0=Date.now();b.list=g.ids;b.state='rec';oaSound(OA_SND.open);
  oaWait(OA_BCARD_MS.open,()=>{if(OA.batch===b&&b.state==='rec'){OA.wantRun=true;oaNext()}});
}
// the queue of this batch is empty: the recording stops on the last result card, then the next batch begins
function oaBatchCut(){
  const b=OA.batch;if(b?.state!=='rec')return false;
  b.state='close';b.list=[];oaDraw();
  (async()=>{const msg=await oaBatchCloseMsg(b.groups[b.i]);if(OA.batch!==b||b.state!=='close')return;
    await new Promise(f=>oaBatchCard('close',msg,f));if(OA.batch!==b||b.state!=='close')return;
    b.state='cut';oaDraw();
    const p=await oaRecStop();if(OA.batch!==b||b.state!=='cut')return;
    if(p===null)return oaBatchEnd(['OBS ยังอัดไม่จบ','1. ดูใน OBS ว่ายังอัดอยู่ไหม','2. ถ้ายังอัด กด Stop Recording ใน OBS เอง']);
    b.groups[b.i].file=p.split(/[\\/]/).pop();oaToIdle();oaBatchStep()})();
  return true;
}
async function oaBatchEnd(lines){
  const b=OA.batch;if(!b||b.state==='end')return;
  const cutting=b.state==='rec'||b.state==='start'||b.state==='close';b.state='end';b.list=[];oaIdle();
  if(cutting){const p=await oaRecStop();if(p===null)lines=[...lines,'OBS ยังอัดไม่จบ: กด Stop Recording ใน OBS เอง'];else if(b.groups[b.i])b.groups[b.i].file=p.split(/[\\/]/).pop()}
  if(b.named)try{await OBS.req('SetProfileParameter',{...OA_FMT,parameterValue:b.fmt});localStorage.removeItem(OA_FMT_KEY)}
    catch(e){lines=[...lines,'คืนชื่อไฟล์เดิมใน OBS ไม่ได้: ห้องส่งจะลองให้อีกตอนต่อ OBS ครั้งหน้า']}
  OA.auto=b.auto;oaKeep();OA.batch=null;OA.batchLast=b;oaBatchSay(lines);
}
function oaMove(id,d){const i=OA.order.indexOf(id),j=i+d;if(i<0||j<0||j>=OA.order.length)return;[OA.order[i],OA.order[j]]=[OA.order[j],OA.order[i]];oaKeep()}

function vOnair(){
  if(ROLE==='staff'&&!OA.loaded){OA.loaded=true;oaClock();oaHelper();if(OA.obsWant&&!OBS.ws)OBS.connect()}
  const on=OBS.ok,q=oaQueue(),ready=q.filter(oaReady),wait=q.filter(m=>!oaReady(m)),done=OA.order.map(id=>OA.list.find(m=>m.id===id)).filter(m=>m&&OA.played.has(m.id)&&m.id!==OA.undo);
  const groups=[...new Set(OA.list.map(oaGroup))],cur=OA.cur,H=OA.H||{},ip=(H.ips||[])[0]||'';
  const why=m=>OA.bad.has(m.id)?'⚠ '+OA.bad.get(m.id):!m.ok?'รอยืนยันผล':!m.vok?(m.rec?'รอคลิปจากไดรฟ์':'คลิปยังไม่บันทึก'):!m.synced?'กำลังซิงก์คลิปจากไดรฟ์':'ปล่อยได้อีก '+Math.max(1,Math.ceil((OA.delay*60000-(Date.now()-m.at))/60000))+' นาที';
  const row=(m,i,kind)=>OA.undo===m.id&&kind!=='done'?`<div class="oaq oagone"><span class="oan mono"></span><div class="who"><small>เอาออกจากคิวแล้ว</small><b>${esc(m.team)}</b></div><button class="btn sm pri" data-act="oaagain" data-v="${esc(m.id)}">↩ เอากลับ</button></div>`:`<div class="oaq ${cur?.id===m.id?'now':''}">${kind==='done'?'':`<span class="oamv"><button class="btn sm" data-act="oaup" data-v="${esc(m.id)}" title="เลื่อนขึ้น" aria-label="เลื่อนขึ้น">▲</button><button class="btn sm" data-act="oadown" data-v="${esc(m.id)}" title="เลื่อนลง" aria-label="เลื่อนลง">▼</button></span>`}<span class="oan mono">${kind==='ready'?String(i+1).padStart(2,'0'):''}</span>
    <div class="who"><b>${esc(m.team)}</b><small>${kind==='wait'?esc(why(m))+' · ':''}${m.h2h?`<i class="oawin">${m.bare||m.noResult?'ไม่มีผลแพ้ชนะ':esc((m.teams.find(t=>t.winner)||{}).name?'🏆 '+m.teams.find(t=>t.winner).name:'')}</i> · `:''}${/^สนาม/.test(m.field)?'':'สนาม '}${esc(m.field)}${oaRoundTag(m)} · ${esc(m.prog)}</small></div>
    ${m.h2h?'':`<b class="mono oasc">${esc(m.total)}</b>`}
    <span class="oabtn">${kind==='done'?`<button class="btn sm" data-act="oaagain" data-v="${esc(m.id)}" title="เอากลับเข้าคิว" aria-label="เอากลับเข้าคิว">↺</button>`
      :`${OA.bad.has(m.id)?`<button class="btn sm" data-act="oaretry" data-v="${esc(m.id)}" title="ลองใหม่" aria-label="ลองใหม่">↻</button>`:''}<button class="btn sm" data-act="oadrop" data-v="${esc(m.id)}" data-k="${kind}" title="ไม่เล่น" aria-label="ไม่เล่น">✕</button>`}</span>${kind==='ready'?`<button class="btn oaplay1" data-act="oaplay" data-v="${esc(m.id)}" title="เล่นอันนี้เลย" aria-label="เล่นอันนี้เลย" ${on?'':'disabled'}>▶</button>`:''}</div>`;
  const live=OA.stat?.s?.outputActive,rec=OA.stat?.r?.outputActive;
  const state=OA.phase==='play'?(OA.offAir?'รอกลับฉากรีเพลย์':OA.paused?'PAUSED · หยุดชั่วคราว':OA.cover?'GET READY · บังช่วงเตรียมหุ่น':'ON AIR · กำลังเล่น'):OA.phase==='load'?'LOADING · กำลังเปิดคลิป':OA.phase==='hl'?'HIGHLIGHT · กำลังเล่นไฮไลต์':OA.phase==='result'?'RESULT · ขึ้นผลการแข่ง':OA.phase==='next'?'NEXT · ขึ้นทีมถัดไป':OA.phase==='blk'?'TITLE · ขึ้นชื่อรายการ':OA.phase==='adv'?'ADVANCE · ขึ้นป้ายเข้ารอบ':OA.phase==='bcard'?OA_BCARD[OA.bcard?.k]||'':OA.hold?'HOLD · รอกลับฉากรีเพลย์':'STAND BY · หน้าพัก';
  // the colour of the desk follows what goes out: red while a match plays, amber while it is held or on a break
  // OBS gone while the desk was in use comes first: nothing below can be trusted to be going out
  const run=['play','load','hl','result','next','blk','adv','bcard'].includes(OA.phase),lost=OA.obsWant&&!on,dead=oaDead(),
    air=lost||dead?'off':OA.brk?'hold':run?(OA.phase==='play'&&(OA.offAir||OA.paused||OA.cover)?'hold':'on'):(OA.hold?'hold':''),
    pill=lost?'OBS หลุด · ยังไม่ได้ต่อ':dead?'ไลฟ์หลุด · คนดูไม่เห็นภาพ':OA.brk?'BREAK · พักเบรก':state;
  // a match just taken out keeps its place in its list for a few seconds, as a row that offers to take it back
  const gone=OA.undo&&OA.played.has(OA.undo)?OA.list.find(m=>m.id===OA.undo):null,pos=id=>OA.order.indexOf(id),
    keep=(l,k)=>{if(!gone||OA.undoK!==k)return l;const i=l.filter(m=>pos(m.id)<pos(gone.id)).length;return[...l.slice(0,i),gone,...l.slice(i)]};
  const setup=`<details class="panel oaobs" ${on?'':'open'}><summary><span class="oah"><i></i>OBS CONNECTION · ตั้งค่า OBS</span> <span class="tagx ${on?'good':OA.obsState==='connecting'?'':'bad'}">${on?'CONNECTED':OA.obsState==='connecting'?'CONNECTING…':'OFFLINE'}</span></summary>
      ${OA.obsErr&&!on?`<div class="callout bad small">${esc(OA.obsErr)}<br>1. เปิด OBS<br>2. OBS เมนู Tools → WebSocket Server Settings → ติ๊ก Enable WebSocket server<br>3. กด Show Connect Info แล้วก๊อปรหัสมาวางด้านล่าง</div>`:''}
      <div class="oaform">
        <label class="cc"><span>ที่อยู่ OBS</span><input type="text" id="oaws" value="${esc(OA.ws)}" autocomplete="off"></label>
        <label class="cc"><span>รหัส WebSocket</span><span class="pwbox"><input type="password" id="oapw" value="${esc(OA.pw)}" autocomplete="off"><button type="button" class="eye" data-act="oaeye" aria-label="ดูรหัส">👁</button></span></label>
        <label class="cc wide2"><span>รูปและ GIF โฆษณา (โฟลเดอร์ เล่นวนในฉากพักเบรก)</span><input type="text" id="oaads" value="${esc(OA.ads)}" placeholder="${esc(H.ads||'')}" autocomplete="off"></label>
        <label class="cc wide2"><span>วิดีโอโฆษณา (ไฟล์ เล่นวนแทนรูป)</span><input type="text" id="oaadvid" value="${esc(OA.advid)}" placeholder="${esc(H.advid||'ไม่มี · ใช้รูป')}" autocomplete="off"></label>
        <label class="cc wide2"><span>เพลงและเสียงคั่น (โฟลเดอร์)</span><input type="text" id="oasnd" value="${esc(OA.snd)}" placeholder="${esc(H.music||'')}" autocomplete="off"></label>
        <label class="cc"><span>เครดิตเพลง (มุมจอตอนพักเบรก)</span><input type="text" id="oacredit" value="${esc(OA.credit)}" autocomplete="off"></label>
        <label class="cc"><span>รหัสเจ้าหน้าที่ (ห้องส่งและกล้องเดิน)</span><span class="pwbox"><input type="password" value="${esc(S.staffPin)}" data-bind="staff" autocomplete="off"><button type="button" class="eye" data-act="oaeye" aria-label="ดูรหัส">👁</button></span></label>
      </div>
      <p class="small muted" style="margin:0">ช่องที่เว้นว่าง ใช้ที่อยู่จากตัวช่วยห้องส่ง (สีจาง) · เปลี่ยนแล้วกด "ตั้งฉากให้ใน OBS" อีกครั้ง</p>
      <div class="row"><button class="btn ${on?'':'pri'}" data-act="oaconnect">${on?'↻ ต่อใหม่':'🔌 ต่อ OBS'}</button><button class="btn" data-act="oasetup" ${on?'':'disabled'}>🎬 ตั้งฉากให้ใน OBS</button></div>
    </details>`;
  return`<div class="oa">
    <div class="oatop"><header class="oahead">
      <div class="oabrand"><div class="oabm"><img src="logo-mark.png" alt="PT"></div><div>ROBOARENA<small>BROADCAST DESK · ห้องส่ง</small></div></div>
      <div class="oapin ${air}"><b class="oapill">${esc(pill)}</b>${cur?`<span>${esc(cur.team)}</span>`:''}</div>
      <div class="oastat" id="oastat">${oaStatHtml()}</div>
    </header>
    <div class="oaalerts" id="oaalerts">${oaAlertHtml()}</div></div>
    <div class="oahero ${air}">
      <div class="oahero-l">
        <div class="eyebrow2">${esc(pill)}</div>
        ${cur?`<h1>${esc(cur.team)}</h1><div class="oahb"><span>FIELD<b>${esc(cur.field)}</b></span>${cur.round?`<span>ROUND<b>${esc(cur.round)}</b></span>`:''}<span>EVENT<b>${esc(cur.prog)}</b></span><span>TIME<b class="mono" id="oaclock">00:00.00</b></span></div>`
          :`<h1 class="muted">${ready.length?`พร้อมเล่น ${ready.length} แมตช์`:'ยังไม่มีแมตช์ที่พร้อม'}</h1>`}
      </div>
      ${cur?`<div class="oascore"><span>SCORE</span><b class="mono" id="oascore">${esc(OA.shown)}</b></div>`:''}
      <div class="oaline"><i id="oaprog" style="width:0"></i></div>
    </div>
    ${OA.helperOk?'':`<div class="callout bad small"><b>ตัวช่วยห้องส่งยังไม่ทำงาน</b> ไม่มีรายชื่อแมตช์และคลิป<br>1. ดับเบิลคลิก <b>open_Studio.cmd</b> ในโฟลเดอร์ pt-arena<br>2. หน้าต่างดำที่ขึ้นมาห้ามปิดระหว่างไลฟ์</div>`}
    ${H.error?`<div class="callout bad small">${esc(H.error)}<br>แก้บรรทัด MATCHES ใน open_Studio.cmd แล้วเปิดใหม่</div>`:''}
    <div class="oagrid">
      <div class="oacol">
        <div class="panel"><div class="oah"><i></i>PLAYOUT · คุมการเล่น <span class="oakeys">Space เริ่ม/หยุด · B พักเบรก · 1–4 ฉาก</span></div>
          <div class="row oactl">
            ${OA.phase==='play'?`<button class="btn" data-act="oapause" ${OA.offAir?'disabled':''}>${OA.paused?'▶ เล่นต่อ':'⏸ หยุดชั่วคราว'}</button><button class="btn" data-act="oaskip">⏭ จบคลิปนี้</button>`
              :`<button class="btn pri" data-act="oago" ${ready.length&&on&&!OA.batch?'':'disabled'}>▶ เริ่มเล่นคิว</button>`}
            <button class="btn" data-act="oaidle" ${OA.phase==='idle'&&!OA.wantRun?'disabled':''}>☕ หน้าพัก</button>
          </div></div>
        ${(()=>{const b=OA.batch,gs=b?b.groups:oaBatchGroups(),last=!b&&OA.batchLast,nn=i=>String(i+1).padStart(2,'0'),g0=b&&gs[b.i],p0=g0&&OA.cur&&g0.parts.find(p=>p.ids.includes(OA.cur.id));
          const chap=last?oaChapters(last):'',desk=last&&last.groups.some(g=>g.parts.some(p=>p.src==='desk'));
          return`<div class="panel oabatch ${b?'on':''}"><div class="oah"><i></i>BATCH REC · อัดเป็นชุด</div>
          ${b?`<div class="oabatcht"><span>${b.state==='cut'?'กำลังปิดไฟล์':'กำลังอัดไฟล์'}${g0?' · '+esc(g0.label):''}${p0?' · <b class="oabp">'+esc(p0.label)+'</b>':''}</span><b class="mono">${Math.min(b.i+1,gs.length)}/${gs.length}</b></div>${b.named?'':'<p class="small muted" style="margin:0">OBS ตั้งชื่อไฟล์เอง · ดูลำดับไฟล์จากรายการนี้</p>'}`
            :`<p class="small muted" style="margin:0">อัดอย่างเดียว ไม่ไลฟ์ · 1 ไฟล์ต่อ 1 รายการ แบ่งตามรอบ</p>`}
          ${OA.batchMsg?`<div class="callout ${OA.batchMsg.ok?'ok':OA.batchMsg.length>1?'bad':'warn'} small">${OA.batchMsg.map(esc).join('<br>')}</div>`:''}
          ${chap?`<label class="cc oachap"><span>สารบัญวิดีโอ${desk?' · เวลาจากนาฬิกาห้องส่ง':''}</span><textarea id="oachap" readonly rows="5">${esc(chap)}</textarea></label><div class="row"><button class="btn sm" data-act="oachapcopy">📋 ก๊อปสารบัญ</button></div>`:''}
          ${gs.length?`<ol class="oabl">${gs.map((g,i)=>`<li class="${b?(i<b.i?'done':i===b.i?'now':''):''}"><div class="oablf"><span class="mono">${nn(i)}</span><b>${esc(g.label)}</b><small>${esc(g.file||g.ids.length+' คลิป')}</small></div>
            <div class="oablp">${g.parts.map(p=>`<span class="${p===p0?'now':''}">${esc(p.label)} · ${p.ids.length} คลิป${p.at!=null?' · '+oaChapAt(p.at):''}</span>`).join('')}</div></li>`).join('')}</ol>`:'<p class="small muted" style="margin:0">ยังไม่มีคลิปที่พร้อมอัด</p>'}
          <div class="row">${b?`<button class="btn bad" data-act="oabatchstop" ${b.state==='end'?'disabled':''}>■ หยุดอัดชุด</button>`
            :`<button class="btn pri" data-act="oabatch" ${on&&!live&&!rec&&gs.length?'':'disabled'}>⏺ อัดเป็นชุด · ${gs.length} ไฟล์</button>${live?'<span class="small bad">ไลฟ์อยู่ · หยุดไลฟ์ก่อน</span>':rec?'<span class="small bad">OBS อัดอยู่ · หยุดอัดก่อน</span>':''}`}</div>
        </div>`})()}
        <div class="panel"><div class="oah"><i></i>PROGRAM · ฉากที่ออกอากาศ <button class="btn sm oasfx" data-act="oasfx" aria-pressed="${OA.sfx}">${OA.sfx?'🔊':'🔇'} เสียง SFX</button><label class="cc oatheme"><span>ภาค</span><select id="oavenue">${VENUES.map(v=>`<option value="${v[0]}" ${v[0]===S.venue?'selected':''}>${v[1]}</option>`).join('')}</select></label><label class="cc oatheme"><span>ธีมกราฟิก</span><select id="oatheme">${Object.entries(OA_THEMES).map(([k,t])=>`<option value="${k}" ${OA.theme===k?'selected':''}>${t}</option>`).join('')}</select></label></div>
          <div class="row">${[[OA_SCENE,'🎞 รีเพลย์'],[OA_BREAK,'☕ พักเบรก'],[OA_CAM,'🎥 กล้องเดิน'],[OA_FIELD,'📡 สนามสด']].map(([s,t])=>`<button class="btn oascb" data-act="oascene" data-v="${esc(s)}" aria-pressed="${OA.scene===s}" ${on?'':'disabled'}>${t}</button>`).join('')}</div>
          ${OA.theme==='cinema'?`<div class="row"><label class="cc"><span>มุมจอกล้อง</span><select id="oabug">${Object.entries(OA_BUGS).map(([k,t])=>`<option value="${k}" ${OA.bug===k?'selected':''}>${t}</option>`).join('')}</select></label></div>`:''}
          ${on&&OA.scene&&OA.scene!==OA_SCENE&&OA.scene!==OA_CAM&&OA.scene!==OA_BREAK&&OA.scene!==OA_FIELD?`<p class="small muted" style="margin:0">ตอนนี้ OBS อยู่ฉาก "${esc(OA.scene)}"</p>`:''}
          ${on?`<div class="row"><button class="btn ${live?'bad':''}" data-act="oastream">${live?'■ หยุดไลฟ์':'● เริ่มไลฟ์'}</button><button class="btn" data-act="oarec" ${OA.batch?'disabled':''}>${rec?'■ หยุดอัด':'⏺ เริ่มอัด'}</button></div>`:''}</div>
        <div class="panel oabrkp ${OA.brk?'on':''}"><div class="oah"><i></i>BREAK · พักเบรก / นับถอยหลัง</div>
          ${OA.brk?`<div class="oabrkt"><span>${esc(OA_BRK[OA.brk.mode])}</span><b class="mono" id="oabrk">${fmtMs(Math.max(0,OA.brk.endsAt-Date.now())).split('.')[0]}</b></div>
            <div class="row"><label class="cc"><span>ช่องข้างนับถอยหลัง</span><select id="oabrkshow">${Object.entries(OA_SHOW).map(([k,t])=>`<option value="${k}" ${OA.brkShow===k?'selected':''}>${t}</option>`).join('')}</select></label></div>${OA.brkShow==='broll'?`<div class="row" style="align-items:center"><button class="btn sm" data-act="oabrollmute" aria-pressed="${OA.brollVol>0}">${OA.brollVol>0?'🔊':'🔇'} เสียงคลิปบรรยากาศ</button><input type="range" id="oabrollvol" min="0" max="100" step="5" value="${OA.brollVol}" style="flex:1;max-width:220px"><span class="mono small">${OA.brollVol}%</span></div>`:''}
            ${OA.brkShow!=='ads'&&((OA.brkShow!=='rank'&&OA.brkShow!=='broll'&&OA.boardErr)||!OA.boardHas)?`<p class="small ${OA.brkShow!=='rank'&&OA.brkShow!=='broll'&&OA.boardErr?'bad':'muted'}" style="margin:0">${esc((OA.brkShow!=='rank'&&OA.brkShow!=='broll'&&OA.boardErr)||({bracket:'ยังไม่มีสายการแข่งที่นี่',rank:'ยังไม่มีอันดับ (ยังไม่ได้ออกอากาศแข่งเดี่ยว)',live:'ตอนนี้ไม่มีสนามไหนแข่งอยู่',broll:'ยังไม่มีคลิปหรือภาพในโฟลเดอร์ stream\\broll'}[OA.brkShow]||'')+' ช่องข้างจึงโชว์โฆษณาแทน')}</p>`:''}
            <div class="row"><button class="btn sm" data-act="oabrkmore" data-v="-5">−5 นาที</button><button class="btn sm" data-act="oabrkmore" data-v="-1">−1 นาที</button><button class="btn sm" data-act="oabrkmore" data-v="1">+1 นาที</button><button class="btn sm" data-act="oabrkmore" data-v="5">+5 นาที</button><button class="btn pri" data-act="oabrkend">⏭ จบช่วงนี้ กลับรีเพลย์</button></div>`
          :`<div class="row"><label class="cc"><span>ช่วง</span><select id="oabrkmode">${Object.entries(OA_BRK).map(([k,t])=>`<option value="${k}" ${OA.brkMode===k?'selected':''}>${t}</option>`).join('')}</select></label>
            <label class="cc"><span>ช่องข้างนับถอยหลัง</span><select id="oabrkshow">${Object.entries(OA_SHOW).map(([k,t])=>`<option value="${k}" ${OA.brkShow===k?'selected':''}>${t}</option>`).join('')}</select></label>
            <label class="cc"><span>เพลง</span><select id="oabgm">${Object.entries(OA_BGM).map(([f,t])=>`<option value="${f}" ${OA.bgm===f?'selected':''}>${t}</option>`).join('')}</select></label>
            <label class="cc"><span>นาน</span><select id="oabrkmin">${[1,2,3,5,10,15,20,30].map(n=>`<option value="${n}" ${OA.brkMin===n?'selected':''}>${n} นาที</option>`).join('')}</select></label>
            <button class="btn sm" data-act="oabrkauto" aria-pressed="${OA.brkAuto}">${OA.brkAuto?'✓':'✕'} ครบเวลาไปหน้าพักเอง</button>
            <button class="btn sm" data-act="oabrkhl" aria-pressed="${OA.brkHl}" ${OA.brkAuto?'':'disabled'}>${OA.brkHl?'✓':'✕'} ครบเวลาเล่นเก็บตกก่อน</button></div>
            <button class="btn pri" data-act="oabrk" ${on&&!OA.batch?'':'disabled'}>☕ เริ่ม${esc(OA_BRK[OA.brkMode])}</button>`}
        </div>
        <div class="panel oahl"><div class="oah"><i></i>HIGHLIGHT · ไฮไลต์</div>
          ${OA.helperOk?(()=>{if(OA.hlGroup!==OA_HL_ALL&&!groups.includes(OA.hlGroup))OA.hlGroup=OA_HL_ALL;const all=OA.hlGroup===OA_HL_ALL;
            const rounds=[...new Set(OA.list.filter(m=>oaGroup(m)===OA.hlGroup).map(m=>String(m.round)))].sort((a,b)=>(+a||99)-(+b||99));if(!all&&!rounds.includes(String(OA.hlRound)))OA.hlRound=rounds[0]===''?'':+(rounds[0]||1);const n=oaHlPick(OA.hlGroup,OA.hlRound).length;
            return`<div class="row"><label class="cc"><span>รายการ</span><select id="oahlg"><option value="${OA_HL_ALL}" ${all?'selected':''}>สรุปล่าสุด (ทุกรายการ)</option>${groups.map(g=>`<option ${OA.hlGroup===g?'selected':''}>${esc(g)}</option>`).join('')}</select></label>
            ${all?'':`<label class="cc"><span>รอบ</span><select id="oahlr">${rounds.map(r=>`<option value="${esc(r)}" ${String(OA.hlRound)===r?'selected':''}>${r===''?esc(OA.list.find(m=>oaGroup(m)===OA.hlGroup&&m.round===''&&m.stageName)?.stageName||'รอบพิเศษ'):'รอบ '+esc(r)}</option>`).join('')}</select></label>`}</div>
            ${OA.phase==='hl'?`<button class="btn" data-act="oaidle">■ หยุด${OA.hl?.recap?'เก็บตก':'ไฮไลต์'}</button>`:`<div class="row"><button class="btn pri" data-act="oahl" ${n&&on&&!OA.batch?'':'disabled'}>▶ เล่นไฮไลต์ · ${n} แมตช์</button><button class="btn" data-act="oarecap" ${on&&!OA.batch?'':'disabled'} title="การ์ดเปิด → บรรยากาศ → แมตช์ที่ออกอากาศแล้ว สลับบรรยากาศ → การ์ดปิด">▶ เก็บตก (สำหรับพักเที่ยง)</button></div>`}`})()
          :`<p class="small muted" style="margin:0">ต้องเปิดตัวช่วยห้องส่งก่อน</p>`}
        </div>
        <div class="panel oaset"><div class="oah" style="width:100%"><i></i>RUNDOWN · ตั้งคิว</div>
          <label class="cc"><span>รายการ</span><select id="oaprogsel"><option value="all">ทุกรายการ</option>${groups.map(g=>`<option ${OA.prog===g?'selected':''}>${esc(g)}</option>`).join('')}</select></label>
          <label class="cc"><span>หน่วงก่อนปล่อย</span><select id="oadelay">${[0,5,10,15,30,60].map(n=>`<option value="${n}" ${OA.delay===n?'selected':''}>${n?n+' นาทีหลังยืนยันผล':'ไม่หน่วง'}</option>`).join('')}</select></label>
          <button class="btn sm" data-act="oaauto" aria-pressed="${OA.auto}">${OA.auto?'✓':'✕'} เล่นต่ออัตโนมัติ</button>
          <button class="btn sm" data-act="oablocks" aria-pressed="${OA.blocks}">${OA.blocks?'✓':'✕'} เล่นเป็นช่วง ทีละรายการ</button>
          ${OA.blocks?(()=>{const ps=oaProgs(),q=oaQueueRaw();if(!ps.length)return'';
            return`<div class="oaprogs" style="width:100%"><span class="small muted">ลำดับรายการ (เล่นทีละช่วงตามนี้ วนกลับเมื่อครบ)</span>${ps.map((p,i)=>{const n=q.filter(m=>m.prog===p&&oaReady(m)).length;
              return`<div class="row oaprow ${p===OA.block?'on':''}"><span class="mono">${i+1}</span><span class="grow">${esc(p)}${p===OA.block?' · กำลังเล่น':''}</span><span class="tagx">${n} พร้อม</span><button class="btn sm" data-act="oaprogup" data-v="${i}" title="เลื่อนขึ้น" ${i?'':'disabled'}>↑</button><button class="btn sm" data-act="oaprogdown" data-v="${i}" title="เลื่อนลง" ${i<ps.length-1?'':'disabled'}>↓</button></div>`}).join('')}</div>`})():''}
          <button class="btn sm" data-act="oaskipset" aria-pressed="${OA.skipSetup}">${OA.skipSetup?'✓':'✕'} บังช่วงเตรียมหุ่น</button>
          <button class="btn sm" data-act="oatests" aria-pressed="${OA.tests}">${OA.tests?'✓':'✕'} รวมคลิปทดสอบ (ซ้อม)</button>
        </div>
        <div class="panel oasrc"><div class="oah"><i></i>SOURCE · แมตช์จาก RoboArena</div>
          <div class="row"><span class="tagx ${OA.helperOk?'good':'bad'}">${OA.helperOk?'HELPER ONLINE':'HELPER OFFLINE'}</span><span class="tagx">📂 ${esc(oaSrc().split(/[\\/]/).pop()||'-')} · ${OA.list.length} MATCHES · พร้อมกรอ ${Object.keys(OA.cache).length}</span></div>
          ${H.busy?`<p class="small muted" style="margin:0">กำลังทำสำเนาคลิป ${esc(H.busy.split('/').pop())}</p>`:''}</div>
        <div class="panel oacam"><div class="oah"><i></i>CAMERA · กล้องเดิน</div>
          ${ip&&OA.ipSeen&&ip!==OA.ipSeen?`<div class="callout warn small">เลขเครื่องเปลี่ยนจาก ${esc(OA.ipSeen)} เป็น ${esc(ip)} ตั้งลิงก์ใน Mimo ใหม่ <button class="btn sm" data-act="oaipok">ตั้งแล้ว</button></div>`:''}
          <div class="oacamr"><span class="tagx ${H.mediamtx?'good':'bad'}">OSMO</span><div>${(H.ips||[]).map((x,i)=>`<b class="mono">rtmp://${esc(x)}:1935/live/osmo</b>${i?'':' <small class="muted">ใช้อันนี้ก่อน</small>'}`).join('<br>')||'<span class="muted">ยังไม่ได้ต่อเน็ต</span>'}
            ${H.mediamtx===false?'<br><small class="muted">ตัวรับภาพ MediaMTX ยังไม่เปิด (open_Studio.cmd เปิดให้)</small>':''}</div></div>
          ${(()=>{oaRoamWatch();const up=Date.now()-OAROAM.t<75000,live=up?OAROAM.live:[],sel=up&&OAROAM.shown?OAROAM.shown:(OAROAM.pick||ROAM);
            return`<div class="oacamr"><span class="tagx ${live.length?'good':''}">PHONE</span><div>
              <div class="oaphs">${ROAMS.map((c,i)=>`<span class="oaphc"><button class="btn oaph ${live.includes(c)?'oaphon':''}" data-act="oaphone" data-v="${c}" aria-pressed="${sel===c}" title="${live.includes(c)?'ต่ออยู่ · กดเพื่อขึ้นจอ':'ยังไม่ได้ต่อ'}">📱 ${i+1}</button><button class="btn sm" data-act="copylink" data-u="${esc(oaSite()+'#cam-'+c)}">ก๊อปลิงก์</button></span>`).join('')}</div>
              <div id="oaro">${OAROAM.html=roInner()}</div>
              <small class="muted">มือถือเครื่องละลิงก์ · ขอบเขียว = ต่ออยู่ · กดเลขเพื่อเลือกเครื่องขึ้นจอ · ลิงก์เครื่อง 1: <b class="mono">${esc(oaSite()+'#cam-'+ROAM)}</b></small></div></div>`})()}
        </div>
        ${fcPanel()}
        ${oaWatchPanel()}
        ${oaFieldPanel(H,on)}
        ${setup}
      </div>
      <div class="oacol">
        <div class="panel"><div class="oah"><i></i>QUEUE · คิว <span class="mono">${ready.length}</span></div>${(()=>{
          // a programme lock is never silent: what it hides, and one click to show everything again
          if(OA.prog==='all')return'';const hid=OA.list.filter(m=>!OA.played.has(m.id)&&oaGroup(m)!==OA.prog).length;
          return`<div class="oaal warn"><b>▲ ล็อกคิวไว้เฉพาะ ${esc(OA.prog)}</b><span>${hid?`ซ่อนอยู่ ${hid} แมตช์จากรายการอื่น`:'ไม่มีแมตช์รายการอื่นรออยู่'}</span><button class="btn sm" data-act="oaprogall">แสดงทุกรายการ</button></div>`})()}${keep(ready,'ready').length?keep(ready,'ready').map((m,i,l)=>(i&&oaPartName(l[i-1])===oaPartName(m)?'':`<div class="oaqh">${esc(oaPartName(m))}</div>`)+row(m,i,'ready')).join(''):'<p class="small muted" style="margin:0">ว่าง · แมตช์ที่ยืนยันผลแล้วจะเข้ามาเอง</p>'}</div>
        ${keep(wait,'wait').length?`<div class="panel"><div class="oah"><i></i>WAITING · รอ <span class="mono">${wait.length}</span></div>${keep(wait,'wait').map((m,i)=>row(m,i,'wait')).join('')}</div>`:''}
        ${done.length?`<details class="panel"><summary class="oah"><i></i>PLAYED · เล่นแล้ว <span class="mono">${done.length}</span></summary>${done.map((m,i)=>row(m,i,'done')).join('')}</details>`:''}
      </div>
    </div>
  </div>`;
}

/* ---------- team phone ---------- */
// the team this phone picked; viewers pick once and the phone remembers
const myTeam=()=>{const q=S.ui.teamQuery.trim().toLowerCase();return q&&S.teams.find(x=>x.id.toLowerCase()===q)||null};
function teamList(){
  const q=(S.ui.teamFind||'').trim().toLowerCase(),hit=t=>!q||(t.id+' '+t.name+' '+t.school).toLowerCase().includes(q);
  return fieldsSorted().map(c=>{const ts=S.teams.filter(t=>t.cls===c.id&&hit(t));
    return ts.length?`<div class="tgrp"><h3>${esc(clsName(c,true))}<span>สนาม ${c.field}</span></h3>${ts.map(t=>`<button class="trow" data-act="teampick" data-v="${t.id}"><span class="tid">${t.id}</span><span class="who"><b>${esc(t.name)}</b><small>${esc(t.school)}</small></span><i aria-hidden="true">›</i></button>`).join('')}</div>`:''}).join('')
    ||`<p class="muted" style="text-align:center;margin:24px 0">ไม่พบทีมนี้<br>ลองพิมพ์ชื่อทีม ชื่อโรงเรียน หรือรหัสทีม</p>`;
}
function vTeam(){
  if(ROLE!=='staff'&&!myTeam())return`<div class="tfinder"><div class="tfhead"><h2>ทีมของคุณคือทีมไหน</h2><input type="text" id="tfind" placeholder="ค้นหาทีม โรงเรียน หรือรหัสทีม" value="${esc(S.ui.teamFind||'')}" autocomplete="off" autocapitalize="none" enterkeyhint="search"></div><div id="tlist">${teamList()}</div></div>`;
  const q=S.ui.teamQuery.trim().toLowerCase();
  const t=q&&S.teams.find(x=>x.id.toLowerCase()===q)||(q&&S.teams.find(x=>(x.id+' '+x.name).toLowerCase().includes(q)));
  let card='';
  if(t){const c=cls(t.cls),qq=queue(c.id),idx=qq.findIndex(x=>x.id===t.id),r=curRound(c.id);
    // where the team stands right now: one line, one big sign
    let tq;
    if(!t.checkin)tq=['warn',icon('alert'),'ยังไม่ได้เช็กอิน','ไปจุดลงทะเบียน พร้อมหุ่นและสมาชิกทีม'];
    else if(!t.inspect)tq=['warn',icon('wait'),'รอตรวจหุ่น','นำหุ่นไปที่จุดตรวจ'];
    else if(t.inspect.result==='fail')tq=['bad',icon('alert'),'ตรวจหุ่นไม่ผ่าน',(t.inspect.note?esc(t.inspect.note)+' · ':'')+'แก้แล้วกลับไปตรวจซ้ำ'];
    else if(idx===0)tq=['now',icon('flag'),'ถึงคิวแล้ว!',`ไปสนาม ${c.field} ทันที · รอบ ${r}`];
    else if(idx>0)tq=['next',`<b class="mono">${idx}</b>`,`อีก ${idx} คิว`,`สนาม ${c.field} · รอบ ${r} · เตรียมหุ่นให้พร้อม`,Math.max(12,100-idx*18)];
    else{const all=Array.from({length:S.rounds},(_,i)=>runOf(t.id,i+1)).every(Boolean);tq=['done',icon('check'),all?'แข่งครบแล้ว':'แข่งรอบนี้แล้ว',all?'รอประกาศผล':'รอเรียกรอบถัดไป']}
    const st=standings(c.id),me=st.find(x=>x.t.id===t.id);
    const steps=[['เช็กอิน',!!t.checkin],['ตรวจหุ่น',t.inspect?.result==='pass'],...Array.from({length:S.rounds},(_,i)=>['รอบ '+(i+1),!!runOf(t.id,i+1)])];
    const top=st.filter(x=>x.rank&&x.rank<=3),lb=me&&!top.includes(me)?[...top,me]:top;
    card=`<div class="panel thero"><div class="th-top"><div class="tav">${t.id}</div><div class="th-who"><h2>${esc(t.name)}</h2><div class="small muted">${esc(t.school)}</div></div>${ROLE==='staff'?'':`<button class="tchg" data-act="teamclear">เปลี่ยนทีม</button>`}</div>
      <span class="tchip">${icon('flag')}${esc(clsName(c))} · สนาม ${c.field}</span>
      <div class="steps">${steps.map(s=>`<div class="${s[1]?'on':''}"><i></i>${s[0]}</div>`).join('')}</div></div>
      <div class="panel tq ${tq[0]}"><div class="tqi" ${tq[4]?`style="--p:${tq[4]}%"`:''}>${tq[1]}</div><div class="tqt"><b>${tq[2]}</b><span>${tq[3]}</span></div></div>
      ${ROLE==='staff'?'':noteOn()?`<div class="panel notep"><div class="row between"><b>${icon('bell')} แจ้งเตือนเปิดอยู่</b><button class="btn sm" data-act="noteoff">ปิด</button></div><div class="small muted">เตือนตอนอีก 1 คิว และตอนถึงคิว · ${esc(noteHint())}</div></div>`:`<button class="btn pri big notebtn" data-act="noteon">${icon('bell')} เตือนเมื่อใกล้ถึงคิว</button>`}
      <div class="rtiles">${Array.from({length:S.rounds},(_,i)=>{const x=runOf(t.id,i+1);return`<div class="rt ${x?'on':''}"><small>รอบ ${i+1}</small><b class="mono">${x?score(x):'–'}</b><small class="mono">${x?fmtMs(x.ms):'ยังไม่แข่ง'}</small>${x&&S.clips?.[x.id]?`<a class="clip" href="${clipLink(S.clips[x.id])}" target="_blank" rel="noopener">${icon('play')} ดูคลิป</a>`:''}</div>`}).join('')}</div>
      <div class="panel tlb"><div class="row between"><h3>${icon('board')} อันดับ${me?.rank?` <span class="muted">· ที่ ${me.rank} จาก ${st.length}</span>`:''}</h3><button class="lnk" data-act="viewboard" data-v="${c.id}">ทั้งหมด ›</button></div>
        ${lb.length?lb.map(x=>`<div class="lbr ${x===me?'me':''}"><i class="rk ${x.rank&&x.rank<=3?'r'+x.rank:''}">${x.rank||'–'}</i><span>${esc(x.t.name)}${x===me?' (เรา)':''}</span><b class="mono">${x.b?x.b.score:'–'}</b></div>`).join(''):'<p class="small muted" style="margin:0">ยังไม่มีคะแนน</p>'}</div>`}
  else if(q)card=`<p class="muted">ไม่พบทีม ลองพิมพ์ Team ID เช่น C004</p>`;
  if(ROLE!=='staff')return`<div class="grid tview">${card}</div>`;
  return`<div class="phone-wrap">
    <div class="phone"><div class="notch"></div>
      <div class="eyebrow">PT Robotics 2026 · ${esc(VENUES.find(v=>v[0]===S.venue)[1])}</div>
      <div class="row"><input type="text" id="tq" placeholder="Team ID เช่น C004" value="${esc(S.ui.teamQuery)}" style="flex:1"><button class="btn pri" data-act="teamgo">ดู</button></div>
      ${card}</div>
    <div class="explain panel">
      <h2>ใช้แทนจอใหญ่ได้</h2>
      <ol>
        <li>ติดป้าย QR ที่จุดลงทะเบียน ข้างสนาม และโซนพักทีม</li>
        <li>ครูหรือนักเรียนสแกน แล้วเลือกทีมจากรายชื่อ ไม่ต้องโหลดแอป ไม่ต้องล็อกอิน</li>
        <li>เห็นว่าอีกกี่ทีมถึงคิว ต้องไปสนามไหน และคะแนนกับอันดับของทีมตัวเอง</li>
        <li>ส่งลิงก์เดียวกันเข้ากลุ่ม LINE ครูผู้ควบคุมก่อนวันแข่งได้เลย</li>
      </ol>
      <p class="small muted" style="margin:0">ลองเปลี่ยน Team ID เป็น C005, C023 (ตรวจไม่ผ่าน), C006 (ยังไม่เช็กอิน) หรือไปส่งคะแนนในแท็บกรรมการ แล้วกลับมาดูคิวที่ลดลง</p>
    </div></div>`;
}

/* ---------- screen ---------- */
function liveBadge(field){
  const t=timerOf(field),sc=liveScore(field);if(t.state!=='run'&&!sc)return'';
  return` <span class="pill ok">สด <b class="mono">${sc??0}</b>${t.state==='run'?` · <span class="mono" data-tm="${field}">${fmtMs(tElapsed(t))}</span>`:''}</span>`}
function vScreen(){
  const list=fieldsSorted(),c=list[S.ui.screenIdx%list.length],rows=standings(c.id).slice(0,6);
  const v=VENUES.find(x=>x[0]===S.venue);
  return`<div class="row between" style="margin-bottom:10px"><span class="small muted">เปิดบนจอใหญ่หรือทีวี · สลับรุ่นทุก 8 วิ</span><button class="btn sm" data-act="full">เต็มจอ</button></div>
  <div class="stage" id="stage">
    <div class="stage-top"><div><div class="ev">THAILAND YOUTH ROBOTICS CHAMPIONSHIP 2026</div><div style="font-family:var(--f-display);font-size:18px;font-weight:600">${esc(v[1])}</div></div><div class="clk" id="clk">--:--</div></div>
    <div class="stage-grid">
      <div><div class="sub2">สนาม ${c.field} · อันดับปัจจุบัน</div><h2>${esc(S.comps[c.comp].name)} · ${esc(c.level)}</h2>
        <div>${rows.map(r=>`<div class="srow"><span class="rk ${r.rank&&r.rank<=3?'r'+r.rank:''}">${r.rank||'–'}</span><div style="min-width:0"><b>${esc(r.t.name)}</b><small>${r.t.id} · ${esc(r.t.school)}</small></div><span class="sc">${r.b?r.b.score:'–'}</span></div>`).join('')}</div></div>
      <div class="sq"><div class="sub2" style="margin-bottom:4px">คิวทุกสนาม</div>
        ${list.map(x=>{const q=queue(x.id);return`<div class="ql"><span class="L">${x.field}</span><div style="min-width:0">${q[0]?`<b>${q[0].id}</b> ${esc(q[0].name)}`:'<span>ไม่มีทีมในสนาม</span>'}${liveBadge(x.field)}<br><small>${esc(S.comps[x.comp].tag)} ${esc(x.level)}${q[1]?' · ถัดไป '+q[1].id:''}</small></div></div>`}).join('')}</div>
    </div>
    <div class="dots">${list.map((x,i)=>`<i class="${i===S.ui.screenIdx%list.length?'on':''}"></i>`).join('')}</div>
  </div>`;
}
setInterval(()=>{if(S.ui.view==='screen'){S.ui.screenIdx++;render()}},8000);
function clock(){const el=$('#clk');if(el){const d=new Date();el.textContent=d.toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}}
setInterval(clock,1000);

/* ---------- mc ---------- */
function vMc(){
  const cards=fieldsSorted().map(c=>{
    const q=queue(c.id),r=curRound(c.id);let body;
    if(q.length)body=`<div><div class="small muted">เรียกตอนนี้</div><div class="jteam"><span class="tid" style="font-size:18px">${q[0].id}</span> ${esc(q[0].name)}</div><div class="small muted">${esc(q[0].school)}</div></div>
      ${q.length>1?`<div><div class="small muted">เตรียมตัว</div>${q.slice(1,3).map(t=>`<div><span class="tid">${t.id}</span> ${esc(t.name)} <small class="muted">${esc(t.school)}</small></div>`).join('')}</div>`:''}`;
    else if(eligible(c.id).length)body=`<div class="small muted">แข่งครบแล้ว · ประกาศผล</div>`+standings(c.id).filter(x=>x.rank&&x.rank<=3).map(x=>`<div class="row" style="flex-wrap:nowrap"><span class="rk r${x.rank}">${x.rank}</span><span style="flex:1;min-width:0"><b>${esc(x.t.name)}</b><br><small class="muted">${esc(x.t.school)}</small></span><b class="mono">${x.b.score}</b></div>`).join('');
    else body=`<span class="muted">ยังไม่มีทีมพร้อม</span>`;
    return`<div class="panel"><div class="row between"><span class="fletter">สนาม ${c.field}</span>${q.length?`<span class="pill ok">รอบ ${r}</span>`:''}</div><div class="fclass">${esc(clsName(c))}</div>${body}</div>`}).join('');
  const feed=[...S.runs].sort((a,b)=>b.ts-a.ts).slice(0,5).map(x=>{const t=team(x.team);if(!t)return'';
    return`<div><span class="mono">${x.at}</span><span>สนาม ${cls(t.cls).field} · ${esc(t.name)} <span class="tid">${t.id}</span> รอบ ${x.round} · <b class="mono">${score(x)}</b> คะแนน</span></div>`}).join('');
  return`<div class="grid"><div class="fields">${cards}</div><div class="panel"><h3>คะแนนล่าสุด</h3><div class="feed">${feed||'<span class="muted">ยังไม่มีคะแนน</span>'}</div></div></div>`;
}

/* ---------- admin ---------- */
function vAdmin(){
  const letters='ABCDEFGH'.split('');
  const fieldRows=S.classes.map(c=>`<div class="row between"><span>${esc(clsName(c))}</span><select data-bind="field" data-c="${c.id}" aria-label="สนามของ ${esc(clsName(c))}">${letters.map(l=>`<option ${l===c.field?'selected':''}>${l}</option>`).join('')}</select></div>`).join('');
  const ref=r=>r?`<small class="muted"> · ${esc(r)}</small>`:'';
  const mmss=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  const comps=Object.entries(S.comps).map(([k,cp])=>{const R=cp.rules||{};return`<div class="ccard"><h3>${esc(cp.name)} <span class="muted small">${esc(S.classes.filter(c=>c.comp===k).map(c=>c.level).join(', '))}</span></h3>
    <div class="mtab"><span class="h">ภารกิจ</span><span class="h">คะแนน</span><span class="h">สูงสุด</span>
    ${cp.missions.map(m=>`<span>${esc(m.label)}${ref(m.ref)}</span><span class="mono">${m.pts}</span><span class="mono">${m.max}</span>`).join('')}
    <span><b>คะแนนเต็ม</b></span><b class="mono">${cp.missions.reduce((a,m)=>a+m.pts*m.max,0)}</b><span></span></div>
    <div class="small" style="display:flex;flex-direction:column;gap:2px">
      <span>เวลาแข่ง <b class="mono">${mmss(cp.timeLimit)}</b>${ref(R.time)}</span>
      ${cp.setup?`<span>ตั้งหุ่นก่อนแข่ง <b class="mono">${mmss(cp.setup)}</b>${ref(R.setup)}</span>`:''}
      ${cp.missions.filter(m=>m.closes).map(m=>`<span>${esc(m.label)}ต้องเป็นชิ้นสุดท้ายที่เก็บ${ref(m.closeRef)}</span>`).join('')}
      ${cp.missions.filter(m=>m.ends).map(m=>`<span>${esc(m.label)} = จบการแข่งขัน เวลาหยุด${ref(m.endRef)}</span>`).join('')}
      ${R.stop?`<span>ทีมขอหยุด บันทึกเวลาเต็ม${ref(R.stop)}</span>`:''}
      ${R.best?`<span>แข่ง 2 ครั้ง นับครั้งที่ดีที่สุด${ref(R.best)}</span>`:''}
      ${R.tie?`<span>เสมอ: เวลาน้อยกว่า แล้ว Retry น้อยกว่า แล้วแข่งใหม่${ref(R.tie)}</span>`:'<span class="muted">จำนวนรอบและการตัดสินเสมอ: กติกาไม่ได้เขียนไว้</span>'}
      ${R.order?`<span>ลำดับแข่งจากการจับสลาก${ref(R.order)}</span>`:''}
      ${R.checks?`<span>รายการตรวจหุ่น${ref(R.checks)}</span>`:''}
    </div></div>`}).join('');
  const oc=cls(S.ui.orderCls)||S.classes[0],oids=S.order[oc.id]||[];
  const orderRows=oids.map((id,n)=>{const t=team(id);return t?`<div class="qitem"><span class="qn">${n+1}</span><span class="tid">${t.id}</span><span style="flex:1;min-width:0">${esc(t.name)}</span><button class="btn sm" data-act="omove" data-id="${t.id}" data-d="-1" aria-label="เลื่อนขึ้น" ${n?'':'disabled'}>▲</button><button class="btn sm" data-act="omove" data-id="${t.id}" data-d="1" aria-label="เลื่อนลง" ${n<oids.length-1?'':'disabled'}>▼</button></div>`:''}).join('');
  const base=location.href.split('#')[0];
  const links=[['คนดู · ทีมและครู',''],['จอในงาน','#screen'],['พิธีกร','#mc'],['เจ้าหน้าที่','#staff'],['กรรมการ · เลือกสนามเอง','#judge'],...fieldsSorted().map(c=>['กรรมการสนาม '+c.field+' · '+S.comps[c.comp].tag+' '+c.level,'#judge-'+c.field]),...fieldsSorted().map(c=>['จับเวลา สนาม '+c.field,'#timer-'+c.field]),...fieldsSorted().map(c=>['กล้อง สนาม '+c.field,'#cam-'+c.field])];
  const linkRows=links.map(l=>`<div class="qitem"><span style="flex:1;min-width:0">${esc(l[0])}<br><small class="mono muted" style="word-break:break-all">${esc(base+l[1])}</small></span><button class="btn sm" data-act="copylink" data-u="${esc(base+l[1])}">คัดลอก</button></div>`).join('');
  return`<div class="adm">
    <div class="panel"><h2>สนามและรอบ</h2><p class="small muted" style="margin:0">จับคู่รุ่นกับสนาม</p>${fieldRows}
      <div class="row between" style="border-top:1px solid var(--line);padding-top:10px"><span>จำนวนรอบต่อทีม (นับรอบที่ดีที่สุด)</span><select data-bind="rounds" aria-label="จำนวนรอบ">${[1,2,3].map(n=>`<option ${n===S.rounds?'selected':''}>${n}</option>`).join('')}</select></div>
      <div class="row between"><span>PIN หัวหน้ากรรมการ</span><input type="text" value="${esc(S.pin)}" data-bind="pin" style="width:100px" aria-label="PIN"></div>
      <div class="row between"><span>รหัสเจ้าหน้าที่ (เข้าหน้ากรรมการ)</span><input type="text" value="${esc(S.staffPin)}" data-bind="staff" style="width:100px" aria-label="รหัสเจ้าหน้าที่"></div></div>
    <div class="panel"><h2>ลิงก์ของแต่ละคน</h2><p class="small muted" style="margin:0">แต่ละลิงก์เห็นเฉพาะหน้าของตัวเอง</p><div>${linkRows}</div></div>
    <div class="panel"><h2>เกณฑ์คะแนน</h2><p class="small muted" style="margin:0">ตามไฟล์กติกาบนเว็บสมัคร · แก้จากหน้านี้ไม่ได้ กันคะแนนเพี้ยนจากกติกา</p>${comps}</div>
    <div class="panel"><h2>นำเข้ารายชื่อทีม</h2><p class="small muted" style="margin:0">วางจาก Excel หรือ CSV ที่ได้จากผู้ดูแลเว็บสมัคร ใช้ 4 คอลัมน์: Team ID, ชื่อทีม, โรงเรียน, รหัสรุ่น</p>
      <p class="small muted" style="margin:0">รหัสรุ่น: ${S.classes.map(c=>`<span class="mono">${c.id}</span> ${esc(S.comps[c.comp].tag)} ${esc(c.level)}`).join(' · ')}</p>
      <textarea id="imp" rows="6">TeamID,ชื่อทีม,โรงเรียน,รุ่น
C101,ทีม Mango,โรงเรียนตัวอย่างวิทยา,kb-p
C102,ทีม Lotus,โรงเรียนตัวอย่างวิทยา,dl-h</textarea>
      <div class="row"><button class="btn pri" data-act="imp" data-mode="add">เพิ่มเข้ารายชื่อเดิม</button><button class="btn" data-act="imp" data-mode="replace">แทนที่ทั้งหมด</button></div>
      ${S.ui.adminMsg?`<div class="note">${S.ui.adminMsg}</div>`:''}</div>
    <div class="panel"><h2>ส่งคลิปขึ้น Google Drive</h2><p class="small muted" style="margin:0">คลิปยังเซฟในเครื่องจับเวลาเหมือนเดิม และอัปโหลดสำเนาขึ้นไดรฟ์ให้อัตโนมัติ วิธีตั้งค่าอยู่ใน README หัวข้อ "ส่งคลิปขึ้น Google Drive"</p>
      <label class="tset" style="color:var(--muted)"><span>ลิงก์สคริปต์อัปโหลด (ได้ตอน Deploy)</span><input type="text" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(S.drive?.url||'')}" data-bind="driveurl" style="width:100%"></label>
      <div class="row"><span class="pill ${S.drive?.key?'ok':'warn'}">${S.drive?.key?'มีกุญแจแล้ว':'ยังไม่มีกุญแจ'}</span><button class="btn sm" data-act="drivekey">${S.drive?.key?'สร้างกุญแจใหม่':'สร้างกุญแจ'}</button>${S.drive?.key?`<button class="btn sm" data-act="drivecopy">คัดลอกกุญแจ</button>`:''}<button class="btn sm" data-act="drivetest" ${S.drive?.url&&S.drive?.key?'':'disabled'}>ทดสอบ</button></div></div>
    <div class="panel"><h2>ลิงก์ไลฟ์</h2><p class="small muted" style="margin:0">ใช้ลิงก์ประจำช่องที่ไม่เปลี่ยนทุกครั้งที่ไลฟ์ ขึ้นเป็นปุ่มในแท็บ "สด" ช่องที่เว้นว่างจะไม่มีปุ่ม</p>
      ${LIVE_SITES.map(([k,n,ex])=>`<label class="tset" style="color:var(--muted)"><span>${n}</span><input type="text" inputmode="url" placeholder="https://${ex}" value="${esc((S.live||{})[k]||'')}" data-bind="live" data-c="${k}" style="width:100%"></label>`).join('')}</div>
    <div class="panel"><h2>ลำดับการแข่ง</h2><p class="small muted" style="margin:0">เรียงตามผลจับสลากของแต่ละรุ่น</p>
      <select id="osel" aria-label="เลือกรุ่น">${S.classes.map(c=>`<option value="${c.id}" ${c.id===oc.id?'selected':''}>${esc(S.comps[c.comp].tag)} ${esc(c.level)}</option>`).join('')}</select>
      <div>${orderRows||'<span class="muted small">ยังไม่มีทีมในรุ่นนี้</span>'}</div></div>
    <div class="panel"><h2>เริ่มใหม่</h2><p class="small muted" style="margin:0">ล้างข้อมูลที่ลองกดไว้ กลับเป็นข้อมูลตัวอย่างตั้งต้น</p>
      ${S.ui.resetAsk?`<div class="row"><span>ยืนยันล้างข้อมูล?</span><button class="btn badb" data-act="resetyes">ล้างข้อมูล</button><button class="btn" data-act="resetno">ยกเลิก</button></div>`:`<div><button class="btn" data-act="resetask">รีเซ็ตข้อมูลตัวอย่าง</button></div>`}</div>
  </div>`;
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,ui=S.ui,f=ui.form;
  switch(a){
    case'tab':{const was=ui.view;ui.view=b.dataset.v;ui.pinFor=null;if((was==='live')!==(ui.view==='live'))window.PT_BACKEND?.role?.();break}
    case'ch':ui.liveCh=b.dataset.v;break;
    case'ctrlcmd':ctrlCmd(b.dataset.f,b.dataset.t,b.dataset.op);toast(b.dataset.op==='reload'?'สั่งรีเฟรชแล้ว':b.dataset.op==='upnow'?'สั่งอัปโหลดแล้ว':'ขอภาพแล้ว รอสักครู่');return;
    case'ctrlopen':ui.crField=b.dataset.f;break;
    case'ctrlclose':ui.crField=null;break;
    case'crgo':{const f=b.dataset.f;ui.crHi=f;render();document.getElementById('crtile-'+f)?.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>{if(ui.crHi===f){ui.crHi=null;render()}},2500);return}
    case'oaphone':OAROAM.pick=b.dataset.v;rtcSend(ROAMCTL,{pick:b.dataset.v});if(!OAROAM.live.includes(b.dataset.v))toast('เครื่องนี้ยังไม่ได้ต่อ จะขึ้นจอเองเมื่อต่อแล้ว');render();return;
    case'oaipok':OA.ipSeen=(OA.H?.ips||[])[0]||'';oaKeep();render();return;
    // the boxes save when they lose focus; a click on connect right after pasting must still use what is typed
    case'oaconnect':{const w=$('#oaws'),k=$('#oapw');if(w)OA.ws=w.value.trim();if(k)OA.pw=k.value.trim();OA.obsWant=true;oaKeep();OBS.connect();break}
    case'oasetup':obsSetup();return;
    case'oaeye':{const i=b.closest('.pwbox')?.querySelector('input');if(i)i.type=i.type==='password'?'text':'password';return}
    case'oafield':OA.field.main=b.dataset.v;oaKeep();oaFieldPick();return;
    case'oaflay':OA.field.layout=b.dataset.v==='one'?'one':'big';oaKeep();oaFieldPick();oaDraw();return;
    case'oascene':OBS.req('SetCurrentProgramScene',{sceneName:b.dataset.v}).catch(e=>toast('สลับฉากไม่ได้: '+e.message));return;
    case'oastream':{const on=OA.stat?.s?.outputActive;if(on&&!confirm('หยุดไลฟ์ตอนนี้?'))return;if(on){OA.wasLive=false;OA.liveOff=Date.now()}OBS.req(on?'StopStream':'StartStream').then(()=>toast(on?'หยุดไลฟ์แล้ว':'เริ่มไลฟ์แล้ว')).catch(e=>toast('ไลฟ์ไม่ได้: '+e.message));return}
    case'oarec':{const on=OA.stat?.r?.outputActive;OBS.req(on?'StopRecord':'StartRecord').then(()=>toast(on?'หยุดอัดแล้ว':'เริ่มอัดแล้ว')).catch(e=>toast('อัดไม่ได้: '+e.message));return}
    // start means start: when OBS shows another scene, the replay scene comes up and the queue begins on it
    case'oago':OA.wantRun=true;if(OA.scene&&OA.scene!==OA_SCENE){OA.hold=true;OBS.req('SetCurrentProgramScene',{sceneName:OA_SCENE}).catch(e=>toast('สลับฉากไม่ได้: '+e.message))}else oaNext();return;
    case'oaplay':{const m=OA.list.find(x=>x.id===b.dataset.v);if((OA.phase==='play'||OA.phase==='load')&&OA.cur&&OA.cur!==m&&!confirm('ตัดคลิปที่กำลังเล่นอยู่ แล้วเล่นแมตช์นี้แทน?'))return;oaPlay(m);return}
    case'oapause':oaMedia(OA.paused?'PLAY':'PAUSE').then(()=>{OA.paused=!OA.paused;render()});return;
    case'oaskip':oaDone();return;
    case'oaidle':if(OA.batch)return oaBatchEnd(['หยุดอัดชุดแล้ว']);oaIdle();return;
    case'oabatch':oaBatchGo();return;
    case'oachapcopy':navigator.clipboard?.writeText($('#oachap')?.value||'').then(()=>toast('ก๊อปสารบัญแล้ว')).catch(()=>toast('ก๊อปไม่ได้ในหน้าต่างนี้ ลากคลุมแล้วก๊อปเอง'));return;
    case'oabatchstop':oaBatchEnd(['หยุดอัดชุดแล้ว']);return;
    case'oaup':oaMove(b.dataset.v,-1);break;
    case'oadown':oaMove(b.dataset.v,1);break;
    case'oadrop':OA.played.add(b.dataset.v);OA.undo=b.dataset.v;OA.undoK=b.dataset.k;clearTimeout(OA.undoT);OA.undoT=setTimeout(()=>{OA.undo=null;if(S.ui.view==='onair')render()},15000);oaKeep();break;
    case'oaagain':OA.played.delete(b.dataset.v);if(OA.undo===b.dataset.v)OA.undo=null;oaKeep();break;
    case'oaretry':OA.bad.delete(b.dataset.v);break;
    case'oabrk':oaBreak();return;
    case'oahl':oaHlStart(OA.hlGroup,OA.hlRound);return;
    case'oarecap':oaRecap();return;
    case'oaprogall':OA.prog='all';oaKeep();break;
    case'oabrkend':oaBrkEnd();return;
    case'oabrkmore':oaBrkMore(+b.dataset.v);return;
    case'oabrkauto':OA.brkAuto=!OA.brkAuto;oaKeep();break;
    case'oasfx':OA.sfx=!OA.sfx;oaKeep();break;
    case'oablocks':OA.blocks=!OA.blocks;oaKeep();break;
    case'oabrollmute':if(OA.brollVol){OA.brollLast=OA.brollVol;OA.brollVol=0}else OA.brollVol=OA.brollLast||60;oaKeep();oaBoardSay(true);break;
    case'oamute':OA_MUTE[b.dataset.v]=Date.now()+600000;if(b.dataset.v==='live')OA.wasLive=false;oaAlerts();return;
    case'oaprogup':case'oaprogdown':{const ps=oaProgs(),i=+b.dataset.v,j=i+(a==='oaprogup'?-1:1);if(j>=0&&j<ps.length){[ps[i],ps[j]]=[ps[j],ps[i]];OA.progOrder=ps;oaKeep()}break}
    case'oabrkhl':OA.brkHl=!OA.brkHl;oaKeep();break;
    case'oaauto':OA.auto=!OA.auto;oaKeep();break;
    case'oaskipset':OA.skipSetup=!OA.skipSetup;oaKeep();break;
    case'oatests':OA.tests=!OA.tests;oaKeep();oaScan();break;
    case'ctrlsnapall':fieldsSorted().forEach(c=>ctrlCmd(c.field,'timer','snap'));toast('ขอภาพทุกสนามแล้ว');return;
    case'ctrlauto':CTRLAUTO=!CTRLAUTO;if(CTRLAUTO)fieldsSorted().forEach(c=>ctrlCmd(c.field,'timer','snap'));break;
    case'ctrlsound':CTRLSOUND=!CTRLSOUND;if(CTRLSOUND){noteSoundReady();noteSound(1)}break;
    case'devclean':{const now=CLOUD?nowS():Date.now(),old=Object.keys(STATUS).filter(k=>!STATUS[k].t||now-STATUS[k].t>3600000);old.forEach(k=>delete STATUS[k]);if(CLOUD)window.PT_BACKEND?.dropStatus?.(old);break}
    case'noteon':noteEnable();return;
    case'noteoff':keep(NOTE_KEY,'off');render();return;
    case'lensreset':if(LENS){Object.keys(LENS.caps).forEach(k=>LENS.val[k]=k==='zoom'?LENS.caps[k].min:k==='focusDistance'?LENS.val[k]:(LENS.caps[k].min+LENS.caps[k].max)/2);LENS.focusAuto=true;lensApply().then(render)}return;
    case'camland':camLand();return;
    case'camfull':camFull(!CAMP.full);return;
    case'camlock':camLock();return;
    case'camgo':if(CAMP.stream)camStop();else{if(CAMP.shape==='land')camLand(true);camStart()}return;
    case'camauto':camAuto();return;
    case'camwide':camSetWide(!CAMP.wide);camSwap();return;
    case'camflip':CAMP.facing=CAMP.facing==='environment'?'user':'environment';CAMP.dev='';if(CAMP.stream)camSwap();else render();return;
    case'drivekey':S.drive={url:S.drive?.url||'',key:[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('')};toast('สร้างกุญแจแล้ว กดคัดลอกไปวางในสคริปต์ แล้ว Deploy ใหม่');break;
    case'drivecopy':navigator.clipboard?.writeText(S.drive.key).then(()=>toast('คัดลอกกุญแจแล้ว')).catch(()=>toast('คัดลอกไม่ได้ในหน้าต่างนี้'));return;
    case'drivetest':b.disabled=true;drivePost({op:'ping'}).then(r=>toast(r.ok?'เชื่อมต่อแล้ว · โฟลเดอร์ '+r.folder:'สคริปต์ตอบว่า: '+r.error)).catch(()=>toast('เชื่อมต่อไม่ได้ · เช็กลิงก์ · เช็กว่า Deploy แบบ Anyone')).then(()=>{b.disabled=false});return;
    case'gojudge':ui.view='judge';ui.field=b.dataset.f;break;
    case'field':ui.field=b.dataset.f;ui.pinFor=null;if(f&&f.editRunId)ui.form=null;rememberField();break;
    case'inc':case'dec':{const t=team(f.teamId),c=compOf(t.cls),m=c.missions.find(x=>x.id===b.dataset.m);if(a==='inc'&&!needsMet(c,f.items,m)){toast('ทำ'+needText(c,m)+'ให้ครบก่อน');return}
      if(a==='inc'&&closedBy(c,f.items,m)){toast(closedBy(c,f.items,m).label+' ต้องเป็นชิ้นสุดท้ายที่เก็บ');return}
      if(navigator.userActivation?.isActive)navigator.vibrate?.(12);const was=f.items[m.id]||0;f.items[m.id]=Math.max(0,Math.min(m.max,was+(a==='inc'?1:-1)));tidy(c,f.items);f.confirm=false;
      if(m.ends&&f.items[m.id]>was&&liveT(f)?.state==='run')tStop(f.field);
      if(f.items[m.id]!==was)liveSync(f,{id:m.id,label:m.label,pts:(f.items[m.id]-was)*m.pts});break}
    case'pinc':f.pen++;f.confirm=false;liveSync(f,{label:'Retry',pts:0,retry:f.pen});break;
    case'pdec':f.pen=Math.max(0,f.pen-1);f.confirm=false;liveSync(f);break;
    case'swstart':if(!tStart(f.field)){toast('กดรีเซ็ตก่อนเริ่มจับเวลาใหม่');return}f.manual=false;f.setupEnd=null;break;
    case'setup':f.setupEnd=f.setupEnd?null:Date.now()+compOf(team(f.teamId).cls).setup*1000;render();return;
    case'swstop':tStop(f.field);break;
    // a false start: the whole attempt goes back to zero, on this sheet and on the timer screen
    case'swreset':if(!f.editRunId){tReset(f.field);Object.keys(f.items).forEach(k=>f.items[k]=0);f.pen=0}f.ms=0;f.manual=false;f.confirm=false;break;
    // a team may stop early, but the rules record the full match time
    case'swgiveup':{const lim=limitOf(f.field);if(liveT(f)?.state==='run')tStop(f.field,lim);f.ms=lim;f.manual=true;toast('บันทึกเวลาเป็น '+fmtMs(lim));break}
    case'submit':{if(!f.confirm)return;if(liveT(f)?.state==='run'){tStop(f.field);f.ms=timerOf(f.field).ms}
      if(f.ms<=0){toast('ยังไม่มีเวลา · กดเริ่มจับเวลา หรือใส่เวลาเอง');return}
      const t=team(f.teamId);f.ms=Math.min(f.ms,compOf(t.cls).timeLimit*1000);
      let r;
      if(f.editRunId){r=S.runs.find(x=>x.id===f.editRunId);(r.history=r.history||[]).push({items:r.items,pen:r.pen,ms:r.ms,at:nowHM()});Object.assign(r,{items:{...f.items},pen:f.pen,ms:f.ms});r.edits++;toast('บันทึกการแก้แล้ว · '+t.id+' ได้ '+score(r)+' คะแนน')}
      else{r={id:t.id+'_'+f.round,team:t.id,round:f.round,items:{...f.items},pen:f.pen,ms:f.ms,at:nowHM(),ts:Date.now(),edits:0};S.runs.push(r);tReset(f.field);toast('ส่งคะแนนแล้ว · '+t.id+' ได้ '+score(r)+' คะแนน')}
      r.sign=f.nosign?'no':'yes';saveSign(r.id,{pts:f.nosign?'':f.sign,no:!!f.nosign,score:score(r),ms:r.ms,at:nowHM()});
      ui.form=null;break}
    case'signopen':SIG=[];ui.signing=true;break;
    case'signclear':SIG=[];sigAfter();return;
    case'signcancel':ui.signing=false;break;
    case'signok':if(!SIG.length)return;f.sign=SIG.map(s=>s.join(',')).join(';');f.nosign=false;f.confirm=true;ui.signing=false;break;
    case'signno':f.sign='';f.nosign=true;f.confirm=true;ui.signing=false;break;
    case'signview':{const id=b.dataset.id;getSign(id).then(d=>{ui.signView={id,d};render()});return}
    case'signclose':ui.signView=null;break;
    case'skip':{const t=team(f.teamId),o=S.order[t.cls];o.splice(o.indexOf(t.id),1);o.push(t.id);tReset(f.field);ui.form=null;toast(t.id+' ไปต่อท้ายคิว');break}
    case'editask':ui.pinFor=b.dataset.id;render();setTimeout(()=>$('#pin')?.focus(),0);return;
    case'pincancel':ui.pinFor=null;break;
    case'pinok':{const v=$('#pin').value;if(v!==S.pin){toast('PIN ไม่ถูกต้อง');return}
      const r=S.runs.find(x=>x.id===b.dataset.id),t=team(r.team);ui.field=cls(t.cls).field;
      ui.form={field:ui.field,teamId:t.id,round:r.round,items:{...r.items},pen:r.pen,ms:r.ms,startAt:null,confirm:false,editRunId:r.id};ui.pinFor=null;break}
    case'canceledit':ui.form=null;break;
    case'ckf':ui.ckFilter=b.dataset.v;break;
    case'checkin':{const t=team(b.dataset.id);t.checkin=nowHM();ui.openInspect=t.id;toast(t.id+' เช็กอินแล้ว · ตรวจหุ่นต่อได้เลย');break}
    case'insp':ui.openInspect=b.dataset.id;break;
    case'iclose':ui.openInspect=null;break;
    case'ipass':case'ifail':{const id=b.dataset.id,t=team(id),box=document.querySelector(`[data-insp="${id}"]`);
      const all=[...box.querySelectorAll('[data-chk]')].every(x=>x.checked),note=$('#n-'+id).value.trim();
      if(a==='ipass'&&!all){toast('ติ๊กให้ครบทุกข้อก่อนกดผ่าน');return}
      if(a==='ifail'&&!note){toast('ระบุเหตุผลที่ไม่ผ่านในช่องหมายเหตุ');return}
      t.inspect={result:a==='ipass'?'pass':'fail',at:nowHM(),by:'จุดตรวจ 1',note};ui.openInspect=null;
      toast(a==='ipass'?id+' ผ่านการตรวจ · ขึ้นคิวสนาม '+cls(t.cls).field+' แล้ว':id+' ไม่ผ่าน · แจ้งทีมให้แก้แล้วกลับมาตรวจซ้ำ');break}
    case'bcls':ui.boardCls=b.dataset.v;break;
    case'pcls':ui.fieldCls=b.dataset.v;break;
    case'viewboard':ui.boardCls=b.dataset.v;ui.view='board';break;
    case'copycsv':{const c=cls(ui.boardCls);const lines=['อันดับ,TeamID,ทีม,โรงเรียน,คะแนน,เวลา,Retry'].concat(standings(c.id).map(r=>[r.rank||'',r.t.id,r.t.name,r.t.school,r.b?r.b.score:'',r.b?fmtMs(r.b.run.ms):'',r.b?r.b.run.pen||0:''].join(',')));
      const txt=lines.join('\n');navigator.clipboard?.writeText(txt).then(()=>toast('คัดลอกผลแล้ว วางใน Excel ได้เลย')).catch(()=>toast('คัดลอกไม่ได้ในหน้าต่างนี้'));return}
    case'tpress':b.blur();tPress('คลิก');return;
    case'camon':CAMERR='';camOn();return;
    case'gfx':{if(!GFX_LIST[b.dataset.v])return;GFX=b.dataset.v;keep('ptarena:gfx',GFX);const top=$('#glist')?.scrollTop||0,box=$('.tbox')?.scrollTop||0;render();if($('#glist'))$('#glist').scrollTop=top;if($('.tbox'))$('.tbox').scrollTop=box;return}
    case'tfull':ptScreens.show(b,stageCanvas()).then(ok=>ok||toast('เบราว์เซอร์นี้เปิดเต็มจอไม่ได้'));return;
    case'cropreset':CROP={z:1,x:.5,y:.5};saveCrop();render();return;
    case'rotl':setRot(ROT-90);ctrlSelf({rot:String(ROT)});beat(true);render();return;
    case'rotr':setRot(ROT+90);ctrlSelf({rot:String(ROT)});beat(true);render();return;
    case'flip':setFlip(!FLIP);ctrlSelf({flip:FLIP?'on':'off'});beat(true);render();return;
    case'camrot':{const cur=+(CTRL[LOCK]?.turn?.rot??CAMP.rotSeen??0);const next=((cur+(b.dataset.d==='l'?-90:90))%360+360)%360;CAMP.rotSeen=next;ctrlSend(LOCK,'turn',{rot:String(next)});toast('หมุนภาพเป็น '+next+'°');render();return}
    case'camflipimg':{const cur=(CTRL[LOCK]?.turn?.flip??CAMP.flipSeen??'off')==='on';CAMP.flipSeen=cur?'off':'on';ctrlSend(LOCK,'turn',{flip:CAMP.flipSeen});toast(cur?'ภาพกลับเป็นปกติ':'กลับด้านภาพแล้ว');render();return}
    case'dirpick':dirPick(false);return;
    case'dirnew':dirPick(true);return;
    case'omove':{const t=team(b.dataset.id),o=S.order[t.cls],n=o.indexOf(t.id),k=n+ +b.dataset.d;if(k<0||k>=o.length)return;[o[n],o[k]]=[o[k],o[n]];break}
    case'teampick':{const t=team(b.dataset.v);if(!t)return;ui.teamQuery=t.id;ui.teamFind='';ui.boardCls=t.cls;rememberTeam(t.id);window.scrollTo(0,0);break}
    case'teamclear':ui.teamQuery='';rememberTeam('');break;
    case'tome':document.querySelector('.bwrap .me')?.scrollIntoView({block:'center',behavior:'smooth'});return;
    case'teamgo':ui.teamQuery=$('#tq').value;rememberTeam(ui.teamQuery.trim());break;
    case'eye':{const i=$('#sc'),shown=i.type==='password';i.type=shown?'text':'password';b.setAttribute('aria-pressed',shown);b.innerHTML=eyeIcon(shown);i.focus();return}
    case'gate':{const v=$('#sc').value.trim();if(!v)return;
      if(CLOUD){if(!window.PT_BACKEND){toast('ยังโหลดไม่เสร็จ รอสักครู่แล้วกดใหม่');return}b.disabled=true;
        window.PT_BACKEND.enter(v).then(ok=>{if(!ok)toast('รหัสไม่ถูกต้อง');render()}).catch(()=>{toast('เข้าไม่ได้ เช็กเน็ตแล้วกดใหม่');render()});return}
      if(v!==S.staffPin){toast('รหัสไม่ถูกต้อง');return}keepStaff();break}
    case'fc':{const ch=b.dataset.f,op=b.dataset.op,r=fcFresh(ch);if(!r)return;
      if(op==='reload'&&!confirm(fcName(ch)+': รีเฟรชหน้ากล้องที่มือถือ?\nภาพจะหายราว 10 วิ'+(r.dev==='iPhone'?' และ iPhone อาจให้คนถือกดอนุญาตกล้องอีกครั้ง':'')))return;
      if(op==='res'&&(+b.dataset.v===r.res||OAF.s?.cams[ch]?.out==='live'&&!confirm(fcName(ch)+': เปลี่ยนเป็น '+b.dataset.v+'p?\nภาพในไลฟ์จะหายครู่หนึ่ง')))return;
      fcOrder(ch,op,op==='lock'?{v:!r.lock}:op==='res'?{v:+b.dataset.v}:{});return}
    case'fcopen':FC.open[b.dataset.f]=!FC.open[b.dataset.f];fcDraw();return;
    case'fcturn':{const ch=b.dataset.f;FC.turn[ch]=!OAF.s?.cams[ch]?.turn;localStorage.setItem(FC_TURN,JSON.stringify(FC.turn));OAF.at=0;oafLook();return}
    case'fcmon':fcPick(b.dataset.v);return;
    case'fcmix':fcMonSet({mix:!fcMonAll().mix});return;
    case'fcwin':if(!ptScreens.open('monitor.html'))toast('เบราว์เซอร์กันหน้าต่างไว้ · อนุญาตป๊อปอัปให้เว็บนี้ แล้วกดใหม่');return;
    case'oawdrop':{const p=OAW.past.find(x=>x.yt===b.dataset.v);if(!p)return;
      if(OAW.chs.some(c=>c.on&&watchYt(c.url)===p.yt)){toast('ช่องนี้ยังเปิดอยู่ ปิดช่องก่อน');return}
      OAW.past=OAW.past.filter(x=>x!==p);oawSave();render();return}
    case'oawon':{const c=OAW.chs.find(x=>x.id===b.dataset.v);if(!watchYt(c.url))return;c.on=!c.on;OAF.at=0;oawSave();render();oafLook();return}
    case'copylink':navigator.clipboard?.writeText(b.dataset.u).then(()=>toast('คัดลอกลิงก์แล้ว')).catch(()=>toast('คัดลอกไม่ได้ในหน้าต่างนี้'));return;
    case'full':ptScreens.show(b,$('#stage')).then(ok=>ok||toast('เบราว์เซอร์นี้เปิดเต็มจอไม่ได้'));return;
    case'imp':{const mode=b.dataset.mode,lines=$('#imp').value.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);let ok=0,bad=[];const add=[];
      lines.forEach((l,i)=>{const p=l.split(/\t|,/).map(x=>x.trim());if(i===0&&/team\s*id/i.test(p[0]))return;
        if(p.length<4||!cls(p[3])){bad.push(i+1);return}
        if(mode==='add'&&S.teams.some(t=>t.id===p[0])){bad.push(i+1);return}
        add.push({id:p[0],name:p[1],school:p[2],cls:p[3],checkin:null,inspect:null});ok++});
      if(mode==='replace'&&ok){S.teams=[];S.runs=[];S.classes.forEach(c=>S.order[c.id]=[]);ui.form=null}
      add.forEach(t=>{S.teams.push(t);S.order[t.cls].push(t.id)});
      ui.adminMsg=`นำเข้าแล้ว <b>${ok}</b> ทีม${bad.length?` · ข้ามบรรทัดที่ ${bad.join(', ')} (รหัสรุ่นไม่ถูกหรือ Team ID ซ้ำ)`:''}`;break}
    case'resetask':ui.resetAsk=true;break;
    case'resetno':ui.resetAsk=false;break;
    case'resetyes':{const k={view:S.ui.view,venue:S.venue,pin:S.pin,staffPin:S.staffPin};S=seed();S.ui.view=k.view;S.venue=k.venue;S.pin=k.pin;S.staffPin=k.staffPin;toast('กลับเป็นข้อมูลตัวอย่างตั้งต้นแล้ว');break}
    default:return;
  }
  save();render();
});
document.addEventListener('change',e=>{
  if(e.target.dataset?.fcadj){const el=e.target;el.blur();fcOrder(el.dataset.f,'adj',{k:el.dataset.fcadj,v:+el.value});return}
  const el=e.target;
  if(el.dataset?.oaw){oawDone(el);return}
  if(el.dataset?.oafkey){oafKey(el);return}
  if(el.id==='venue'){S.venue=el.value;toast('เปลี่ยนเป็น'+VENUES.find(v=>v[0]===el.value)[1]+(CLOUD?'':' (โหมดตัวอย่างใช้ข้อมูลชุดเดียวกัน)'));save();render();return}
  if(el.dataset?.ctrl){const [f,part,key]=el.dataset.ctrl.split('|'),v=el.value;if(!v)return;
    (f==='*'?fieldsSorted().map(c=>c.field):[f]).forEach(x=>ctrlSend(x,part,{[key]:v}));toast(f==='*'?'ใช้กับทุกสนามแล้ว':'ส่งคำสั่งแล้ว');render();return}
  if(el.id==='oaprogsel'){OA.prog=el.value;oaKeep();render();return}
  // Explorer's "Copy as path" wraps the path in quotes
  if(['oaws','oapw','oaads','oaadvid','oasnd','oacredit'].includes(el.id)){OA[el.id.slice(2)]=/^oa(ads|advid|snd)$/.test(el.id)?el.value.trim().replace(/^"|"$/g,''):el.value.trim();oaKeep();return}
  if(el.id==='oahlg'){OA.hlGroup=el.value;render();return}
  if(el.id==='oahlr'){OA.hlRound=el.value===''?'':+el.value;render();return}
  if(el.id==='oabrkmode'){OA.brkMode=el.value;oaKeep();render();return}
  if(el.id==='oabgm'){OA.bgm=el.value;oaKeep();return}
  if(el.id==='oabrkshow'){OA.brkShow=el.value;oaKeep();oaBrkShowApply();render();return}
  if(el.id==='oabrollvol'){OA.brollVol=+el.value;if(OA.brollVol)OA.brollLast=OA.brollVol;oaKeep();oaBoardSay(true);render();return}
  // the venue is one setting for every device, so a slip of the hand on the desk must not move it
  if(el.id==='oavenue'){const v=VENUES.find(x=>x[0]===el.value);
    if(v&&v[0]!==S.venue&&confirm('สลับเป็น'+v[1]+'?\nทุกเครื่องจะเปลี่ยนตาม')){S.venue=v[0];save();OA.board=null;oaBoard();toast('เปลี่ยนเป็น'+v[1])}
    render();return}
  if(el.id==='oatheme'){OA.theme=el.value;oaKeep();OBS.say('theme',{name:OA.theme});render();return}
  if(el.id==='oabug'){OA.bug=el.value;oaKeep();if(!OA.brk&&(OA.scene===OA_CAM||OA.scene===OA_FIELD))OBS.say('cam',oaIdleMsg());return}
  if(el.id==='oabrkmin'){OA.brkMin=+el.value;oaKeep();return}
  if(el.id==='oadelay'){OA.delay=+el.value;oaKeep();render();return}
  if(el.id==='gsel'){GFX=GFX_LIST[el.value]?el.value:'strip';keep('ptarena:gfx',GFX);return}
  if(el.id==='camsel'){CAMID=el.value;keep('ptarena:cam',CAMID);camOn();return}
  if(el.id==='qsel'){QUAL=el.value;keep('ptarena:camq',QUAL);camOn();return}
  if(el.id==='camshape'){CAMP.shape=CAM_SHAPE[el.value]?el.value:'land';keep('ptarena:camshape',CAMP.shape);CAMWASP=camPortrait();camResize();return}
  if(el.id==='cammode'){CAMP.mode=el.value==='sharp'?'sharp':'smooth';keep('ptarena:camkeep',CAMP.mode);const snd=CAMP.pc?.getSenders().find(x=>x.track?.kind==='video');if(snd)camBitrate(snd);return}
  if(el.id==='camres'){CAMP.res=CAM_RES[el.value]?+el.value:1080;keep(isFieldCam(LOCK)?'ptarena:fieldres':'ptarena:camres',String(CAMP.res));camResize();return}
  if(el.id==='camfps'){CAMP.fps=+el.value||30;if(CAMP.stream)camSwap();return}
  if(el.dataset?.lensfocus!==undefined&&LENS){LENS.focusAuto=el.value==='auto';lensApply().then(render);return}
  if(el.id==='camlens'){CAMP.dev=el.value;if(CAMP.stream)camSwap();return}
  if(el.id==='audsel'){AUDIO=el.value!=='off';keep('ptarena:audio',AUDIO?'on':'off');if(AUDIO)micOn();else{LAPMIC?.getTracks().forEach(k=>k.stop());LAPMIC=null;render()}return}
  if(el.id==='fpsel'){FPS=FPS_LIST[el.value]?+el.value:30;keep('ptarena:fps',String(FPS));camOn();return}
  if(el.id==='osel'){S.ui.orderCls=el.value;render();return}
  if(el.id==='bsel'){S.ui.boardCls=el.value;render();return}
  if(el.id==='psel'){S.ui.fieldCls=el.value;render();return}
  if(el.id==='fsel'){S.ui.field=el.value;S.ui.pinFor=null;if(S.ui.form?.editRunId)S.ui.form=null;rememberField();render();return}
  if(el.id==='mt'){const f=S.ui.form;if(liveT(f)?.state==='run')tStop(f.field);f.ms=Math.max(0,Math.round((+el.value||0)*1000));f.manual=true;save();render();return}
  const bd=el.dataset.bind;if(!bd)return;
  if(bd==='field')cls(el.dataset.c).field=el.value;
  if(bd==='rounds')S.rounds=+el.value;
  if(bd==='driveurl')S.drive={key:S.drive?.key||'',url:el.value.trim()};
  if(bd==='live')S.live={...S.live,[el.dataset.c]:el.value.trim()};
  if(bd==='pin')S.pin=el.value.trim()||'1234';
  if(bd==='staff'){S.staffPin=el.value.trim()||'2026';keepStaff()}
  S.ui.form=null;toast('บันทึกการตั้งค่าแล้ว');save();render();
});
document.addEventListener('input',e=>{if(e.target.dataset?.oaw){oawType(e.target);return}if(e.target.dataset?.lens&&LENS){LENS.val[e.target.dataset.lens]=+e.target.value;lensApply()}if(e.target.dataset?.camadj&&CAMP.stream){const k=e.target.dataset.camadj,v=+e.target.value,zl=$(`[data-camadjv="${k}"]`);if(zl)zl.textContent=camAdjShow(v);camAdj(k,v).catch(()=>{})}if(e.target.id==='tfind'){S.ui.teamFind=e.target.value;$('#tlist').innerHTML=teamList()}if(e.target.id==='ckq'){S.ui.ckQuery=e.target.value;renderCkList()}if(e.target.id==='czoom'){CROP.z=+e.target.value;saveCrop()}});
document.addEventListener('keydown',e=>{
  if(ROLE==='timer'&&S.ui.view==='timer'&&READY&&!needGate()&&clsOfField(LOCK)&&CLICKER.includes(e.key)&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){e.preventDefault();if(!e.repeat)tPress(e.key===' '?'Space bar':e.key);return}
  if(ROLE==='staff'&&S.ui.view==='onair'&&!needGate()&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.repeat&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){
    const k=e.key.toLowerCase(),btn=q=>{const x=document.querySelector(q);if(x&&!x.disabled){x.click();return true}return false},scene={'1':OA_SCENE,'2':OA_BREAK,'3':OA_CAM,'4':OA_FIELD}[k];
    // a focused button would also take the space as its own click
    if(k===' '||k==='b'||scene){e.preventDefault();if(e.target.tagName==='BUTTON')e.target.blur()}
    if(k===' ')return btn('[data-act="oapause"]')||btn('[data-act="oago"]');
    if(k==='b')return document.querySelector('[data-act="oabrkend"]')?btn('[data-act="oabrkend"]'):btn('[data-act="oabrk"]');
    if(scene)return btn(`[data-act="oascene"][data-v="${scene}"]`);
  }
  if(e.key!=='Enter')return;
  if(e.target.id==='tq'){document.querySelector('[data-act="teamgo"]')?.click()}
  if(e.target.id==='sc'){document.querySelector('[data-act="gate"]')?.click()}
  if(e.target.id==='pin'){document.querySelector('[data-act="pinok"]')?.click()}
});
readHash();if(!CLOUD)camKeyLook();
render();
// keeps the page on this device, so it opens again when the hall's internet is down (see sw.js)
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// a timer laptop picks up clips that had not gone up to Drive when the page was last closed
if(ROLE==='timer')setTimeout(upLoad,3000);
