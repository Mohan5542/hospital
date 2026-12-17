"use strict";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => "₹" + Number(n||0).toLocaleString("en-IN");
const initials = name => String(name||"?").replace(/^Dr\.\s*/,"").split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
const avatarClass = i => ["teal","blue","violet","amber","rose"][i % 5];
const uid = p => p + "-" + Date.now().toString(36).toUpperCase() + Math.floor(Math.random()*90+10);
function dateOffset(days){ const d=new Date(); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10); }
function fmtDate(iso){ if(!iso) return "—"; const d=new Date(iso+"T00:00:00"); return d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); }

const MODULES = [
  {id:"dashboard",icon:"⌂",title:"Command Dashboard",desc:"Live hospital KPIs, patient flow, occupancy, revenue and alerts.",features:["Daily KPIs","Patient-flow chart","Department alerts","Revenue snapshot"]},
  {id:"patients",icon:"♡",title:"Patients & UHID",desc:"One searchable record for every patient across all visits.",features:["UHID registration","Visit history","Search & filters","Patient profile"]},
  {id:"appointments",icon:"▦",title:"Appointments & OPD",desc:"Doctor schedules, queues, tokens and follow-up tracking.",features:["Doctor-wise booking","Queue status","Follow-ups","No-show tracking"]},
  {id:"doctors",icon:"✚",title:"Doctors & Staff",desc:"Directory, departments, duty status and consultation load.",features:["Staff directory","Department view","Duty status","OPD load"]},
  {id:"beds",icon:"▤",title:"Beds & Wards",desc:"Live ward occupancy with admission and discharge control.",features:["Ward-wise beds","Assign patients","ICU tracking","Discharge flow"]},
  {id:"pharmacy",icon:"⬢",title:"Pharmacy & Inventory",desc:"Medicine stock, reorder alerts and stock valuation.",features:["Stock control","Low-stock alerts","Expiry tracking","Stock value"]},
  {id:"billing",icon:"₹",title:"Billing & Insurance",desc:"Invoices, collections, pending balances and payer tracking.",features:["Patient invoices","Payment status","Insurance claims","Daily collections"]},
  {id:"lab",icon:"⌬",title:"Laboratory",desc:"Test orders from sample collection to report readiness.",features:["Order tracking","Sample status","Report readiness","Department load"]},
  {id:"reports",icon:"↗",title:"Reports & Analytics",desc:"Management reports with CSV export and print support.",features:["Revenue reports","Occupancy reports","CSV export","Printable summaries"]},
  {id:"settings",icon:"⚙",title:"Settings & Access",desc:"Hospital profile, departments, roles and demo controls.",features:["Hospital profile","Departments","Role access","Data controls"]}
];

const FAQS = [
  ["Is this a complete hospital website or only a landing page?","It is both: a complete product website plus a working demo console with patients, appointments, doctors, beds, pharmacy, billing, laboratory and reports."],
  ["Does this demo use a database?","No. There is no server or database connected. Sample data is stored only in your browser so you can test add, edit and status workflows safely."],
  ["Can real hospital data be added later?","Yes. The interface is structured so a secure backend, login system and database can be connected during implementation without changing the user workflow."],
  ["Can departments have separate access?","Yes. The production setup can give reception, doctors, nurses, pharmacy, laboratory, billing and management separate role-based access."],
  ["Can reports be exported?","Yes. Patient and billing data can be downloaded as CSV from the demo, and management views can be printed."]
];

function seedData(){
  const patients = [
    {id:"P1001",uhid:"UHID-240101",name:"Suresh Kumar",age:58,gender:"Male",mobile:"9848012345",blood:"B+",department:"Cardiology",doctor:"Dr. Ananya Rao",status:"Admitted",visit:dateOffset(0),address:"MVP Colony, Visakhapatnam"},
    {id:"P1002",uhid:"UHID-240102",name:"Priya Menon",age:34,gender:"Female",mobile:"9703123456",blood:"O+",department:"Gynaecology",doctor:"Dr. Kavya Reddy",status:"OPD",visit:dateOffset(0),address:"Seethammadhara, Visakhapatnam"},
    {id:"P1003",uhid:"UHID-240103",name:"Ramesh Varma",age:66,gender:"Male",mobile:"9398011223",blood:"A+",department:"Orthopaedics",doctor:"Dr. Vikram Shah",status:"Admitted",visit:dateOffset(-2),address:"Gajuwaka, Visakhapatnam"},
    {id:"P1004",uhid:"UHID-240104",name:"Anitha Devi",age:45,gender:"Female",mobile:"9490123456",blood:"AB+",department:"General Medicine",doctor:"Dr. Rohit Nair",status:"OPD",visit:dateOffset(0),address:"Dwaraka Nagar, Visakhapatnam"},
    {id:"P1005",uhid:"UHID-240105",name:"Kiran Teja",age:27,gender:"Male",mobile:"6305012345",blood:"O-",department:"Emergency",doctor:"Dr. Meera Joshi",status:"Critical",visit:dateOffset(0),address:"Pendurthi, Visakhapatnam"},
    {id:"P1006",uhid:"UHID-240106",name:"Lakshmi Prasanna",age:52,gender:"Female",mobile:"9866012345",blood:"B-",department:"Neurology",doctor:"Dr. Arjun Malhotra",status:"Admitted",visit:dateOffset(-1),address:"Madhurawada, Visakhapatnam"},
    {id:"P1007",uhid:"UHID-240107",name:"Mohammed Imran",age:39,gender:"Male",mobile:"9010012345",blood:"A-",department:"Pulmonology",doctor:"Dr. Sana Khan",status:"OPD",visit:dateOffset(1),address:"Old Town, Visakhapatnam"},
    {id:"P1008",uhid:"UHID-240108",name:"Divya Sree",age:23,gender:"Female",mobile:"7995012345",blood:"O+",department:"Dermatology",doctor:"Dr. Nisha Verma",status:"Discharged",visit:dateOffset(-4),address:"Rushikonda, Visakhapatnam"},
    {id:"P1009",uhid:"UHID-240109",name:"Venkata Rao",age:71,gender:"Male",mobile:"9441012345",blood:"B+",department:"Nephrology",doctor:"Dr. Rohit Nair",status:"Admitted",visit:dateOffset(-3),address:"Anakapalle"},
    {id:"P1010",uhid:"UHID-240110",name:"Sravani Chowdary",age:31,gender:"Female",mobile:"9553012345",blood:"AB-",department:"ENT",doctor:"Dr. Meera Joshi",status:"Waiting",visit:dateOffset(0),address:"Tagarapuvalasa"}
  ];
  const appointments = [
    {id:"A5001",patientId:"P1002",doctor:"Dr. Kavya Reddy",department:"Gynaecology",date:dateOffset(0),time:"09:30",token:"G-04",status:"Checked-in",type:"Follow-up"},
    {id:"A5002",patientId:"P1004",doctor:"Dr. Rohit Nair",department:"General Medicine",date:dateOffset(0),time:"10:00",token:"M-11",status:"Waiting",type:"New visit"},
    {id:"A5003",patientId:"P1010",doctor:"Dr. Meera Joshi",department:"ENT",date:dateOffset(0),time:"10:20",token:"E-07",status:"Waiting",type:"New visit"},
    {id:"A5004",patientId:"P1007",doctor:"Dr. Sana Khan",department:"Pulmonology",date:dateOffset(1),time:"11:00",token:"P-03",status:"Booked",type:"Review"},
    {id:"A5005",patientId:"P1008",doctor:"Dr. Nisha Verma",department:"Dermatology",date:dateOffset(0),time:"08:45",token:"D-02",status:"Completed",type:"Follow-up"},
    {id:"A5006",patientId:"P1001",doctor:"Dr. Ananya Rao",department:"Cardiology",date:dateOffset(2),time:"09:00",token:"C-01",status:"Booked",type:"Review"},
    {id:"A5007",patientId:"P1006",doctor:"Dr. Arjun Malhotra",department:"Neurology",date:dateOffset(0),time:"12:15",token:"N-05",status:"Checked-in",type:"New visit"},
    {id:"A5008",patientId:"P1003",doctor:"Dr. Vikram Shah",department:"Orthopaedics",date:dateOffset(-1),time:"10:30",token:"O-09",status:"Completed",type:"Post-op review"}
  ];
  const doctors = [
    {id:"D01",name:"Dr. Ananya Rao",department:"Cardiology",qualification:"MD, DM Cardiology",room:"OPD 4",duty:"In clinic",patients:28,phone:"98490 11001"},
    {id:"D02",name:"Dr. Kavya Reddy",department:"Gynaecology",qualification:"MS OBG",room:"OPD 7",duty:"In clinic",patients:24,phone:"98490 11002"},
    {id:"D03",name:"Dr. Vikram Shah",department:"Orthopaedics",qualification:"MS Ortho",room:"OPD 2",duty:"In OT",patients:18,phone:"98490 11003"},
    {id:"D04",name:"Dr. Rohit Nair",department:"General Medicine",qualification:"MD Medicine",room:"OPD 1",duty:"In clinic",patients:36,phone:"98490 11004"},
    {id:"D05",name:"Dr. Meera Joshi",department:"ENT",qualification:"MS ENT",room:"OPD 9",duty:"In clinic",patients:21,phone:"98490 11005"},
    {id:"D06",name:"Dr. Arjun Malhotra",department:"Neurology",qualification:"MD, DM Neurology",room:"OPD 6",duty:"Ward rounds",patients:16,phone:"98490 11006"},
    {id:"D07",name:"Dr. Sana Khan",department:"Pulmonology",qualification:"MD Pulmonology",room:"OPD 5",duty:"On call",patients:14,phone:"98490 11007"},
    {id:"D08",name:"Dr. Nisha Verma",department:"Dermatology",qualification:"MD Dermatology",room:"OPD 8",duty:"Off duty",patients:0,phone:"98490 11008"},
    {id:"S01",name:"Sister Mary Thomas",department:"Nursing",qualification:"B.Sc Nursing",room:"Ward A",duty:"On duty",patients:32,phone:"98490 22001"},
    {id:"S02",name:"Ravi Prasad",department:"Pharmacy",qualification:"B.Pharm",room:"Pharmacy",duty:"On duty",patients:0,phone:"98490 22002"}
  ];
  const wardPlan = [["General Ward A","General",8],["General Ward B","General",8],["Semi-Private","Semi-private",6],["Private Rooms","Private",6],["ICU","ICU",6],["Emergency","Emergency",4]];
  const occupiedMap = {"General Ward A-2":"P1003","General Ward A-5":"P1009","Semi-Private-2":"P1006","ICU-3":"P1001","Emergency-1":"P1005"};
  const beds = [];
  wardPlan.forEach(([ward,type,count])=>{
    for(let i=1;i<=count;i++){
      const key = ward+"-"+i;
      const patientId = occupiedMap[key] || "";
      beds.push({id:"BED-"+beds.length+1,ward,type,number:(ward.includes("ICU")?"ICU":ward.includes("Emergency")?"ER":ward[0])+"-"+String(i).padStart(2,"0"),status:patientId?(ward==="ICU"||ward==="Emergency"?"Critical":"Occupied"):(ward==="Private Rooms"&&i===6?"Maintenance":"Available"),patientId});
    }
  });
  const inventory = [
    {id:"MED001",name:"Paracetamol 650mg",category:"Tablet",batch:"PCM-2481",expiry:dateOffset(420),stock:4200,reorder:1000,price:2},
    {id:"MED002",name:"Amoxicillin 500mg",category:"Capsule",batch:"AMX-1930",expiry:dateOffset(280),stock:860,reorder:1000,price:9},
    {id:"MED003",name:"Insulin Glargine 100IU",category:"Injection",batch:"INS-0772",expiry:dateOffset(160),stock:142,reorder:200,price:685},
    {id:"MED004",name:"Normal Saline 500ml",category:"IV Fluid",batch:"NS-5520",expiry:dateOffset(510),stock:640,reorder:300,price:65},
    {id:"MED005",name:"Atorvastatin 10mg",category:"Tablet",batch:"ATV-3318",expiry:dateOffset(390),stock:2150,reorder:800,price:6},
    {id:"MED006",name:"Pantoprazole 40mg",category:"Injection",batch:"PAN-9044",expiry:dateOffset(95),stock:96,reorder:250,price:58},
    {id:"MED007",name:"Surgical Gloves (Pair)",category:"Consumable",batch:"GLV-6110",expiry:dateOffset(720),stock:3200,reorder:1500,price:18},
    {id:"MED008",name:"Ceftriaxone 1g",category:"Injection",batch:"CEF-2207",expiry:dateOffset(210),stock:310,reorder:300,price:145},
    {id:"MED009",name:"Metformin 500mg",category:"Tablet",batch:"MET-4819",expiry:dateOffset(460),stock:5400,reorder:1500,price:3},
    {id:"MED010",name:"Oxygen Mask",category:"Consumable",batch:"OXY-1305",expiry:dateOffset(800),stock:74,reorder:100,price:120}
  ];
  const invoices = [
    {id:"INV-9001",patientId:"P1001",service:"ICU care + Cardiology",amount:68400,paid:40000,payer:"Insurance",status:"Partially paid",date:dateOffset(0)},
    {id:"INV-9002",patientId:"P1002",service:"OPD consultation + Scan",amount:2850,paid:2850,payer:"Self",status:"Paid",date:dateOffset(0)},
    {id:"INV-9003",patientId:"P1003",service:"Orthopaedic surgery package",amount:118000,paid:118000,payer:"Insurance",status:"Paid",date:dateOffset(-1)},
    {id:"INV-9004",patientId:"P1004",service:"OPD + Laboratory",amount:1950,paid:0,payer:"Self",status:"Pending",date:dateOffset(0)},
    {id:"INV-9005",patientId:"P1005",service:"Emergency care",amount:24600,paid:10000,payer:"Self",status:"Partially paid",date:dateOffset(0)},
    {id:"INV-9006",patientId:"P1006",service:"Neurology admission",amount:42750,paid:0,payer:"Insurance",status:"Claim submitted",date:dateOffset(-1)},
    {id:"INV-9007",patientId:"P1008",service:"Dermatology procedure",amount:8500,paid:8500,payer:"Self",status:"Paid",date:dateOffset(-4)},
    {id:"INV-9008",patientId:"P1009",service:"Dialysis session",amount:3200,paid:3200,payer:"Arogyasri",status:"Paid",date:dateOffset(0)}
  ];
  const labs = [
    {id:"LAB-7001",patientId:"P1001",test:"Troponin I",department:"Biochemistry",priority:"Urgent",status:"Processing",ordered:dateOffset(0)},
    {id:"LAB-7002",patientId:"P1002",test:"CBC + TSH",department:"Pathology",priority:"Routine",status:"Report ready",ordered:dateOffset(0)},
    {id:"LAB-7003",patientId:"P1004",test:"HbA1c + Lipid Profile",department:"Biochemistry",priority:"Routine",status:"Sample collected",ordered:dateOffset(0)},
    {id:"LAB-7004",patientId:"P1005",test:"ABG + Electrolytes",department:"Biochemistry",priority:"Critical",status:"Processing",ordered:dateOffset(0)},
    {id:"LAB-7005",patientId:"P1006",test:"MRI Brain",department:"Radiology",priority:"Urgent",status:"Report ready",ordered:dateOffset(-1)},
    {id:"LAB-7006",patientId:"P1009",test:"Renal Function Test",department:"Biochemistry",priority:"Routine",status:"Completed",ordered:dateOffset(-1)},
    {id:"LAB-7007",patientId:"P1010",test:"Pure Tone Audiometry",department:"ENT Diagnostics",priority:"Routine",status:"Ordered",ordered:dateOffset(0)},
    {id:"LAB-7008",patientId:"P1003",test:"X-Ray Knee AP/Lateral",department:"Radiology",priority:"Routine",status:"Completed",ordered:dateOffset(-2)}
  ];
  return {patients,appointments,doctors,beds,inventory,invoices,labs};
}

const STORAGE_KEY = "mediaxis-hospital-demo-v1";
let state;
try { state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || seedData(); }
catch(e){ state = seedData(); }
let activeModule = "dashboard";
let filters = {patients:"",patientStatus:"All",appointments:"",appointmentStatus:"All",pharmacy:"",billing:"",billingStatus:"All",lab:"",labStatus:"All",doctors:""};

function saveState(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){} }
function patientById(id){ return state.patients.find(p=>p.id===id); }
function patientName(id){ const p=patientById(id); return p ? p.name : "Unknown patient"; }
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(t._timer); t._timer=setTimeout(()=>t.classList.remove("show"),3200); }
function statusClass(s){
  s=String(s).toLowerCase();
  if(["paid","completed","report ready","available","in clinic","on duty","discharged"].includes(s)) return "green";
  if(["pending","waiting","partially paid","occupied","processing","sample collected","ward rounds","on call"].includes(s)) return "amber";
  if(["critical","urgent"].includes(s)) return "red";
  if(["admitted","checked-in","booked","claim submitted","in ot"].includes(s)) return "blue";
  if(["opd","ordered"].includes(s)) return "teal";
  return "grey";
}
function badge(s){ return `<span class="status ${statusClass(s)}">${esc(s)}</span>`; }
function avatar(name,i=0){ return `<span class="avatar ${avatarClass(i)}">${esc(initials(name))}</span>`; }

/* ===== Marketing render ===== */
function renderMarketing(){
  $("#homeModuleGrid").innerHTML = MODULES.map(m=>`
    <button class="module-card" data-open-console="${m.id}">
      <span class="module-icon">${m.icon}</span><h3>${m.title}</h3><p>${m.desc}</p><b>Open module →</b>
    </button>`).join("");
  $("#moduleDetailGrid").innerHTML = MODULES.map(m=>`
    <article class="module-detail"><span class="module-icon">${m.icon}</span><div>
      <h3>${m.title}</h3><p style="color:var(--muted)">${m.desc}</p>
      <ul>${m.features.map(f=>`<li>${f}</li>`).join("")}</ul>
      <button data-open-console="${m.id}">Try in live demo →</button>
    </div></article>`).join("");
  $("#homeFaq").innerHTML = FAQS.map(([q,a],i)=>`
    <div class="faq-item${i===0?" open":""}"><button class="faq-q">${q}<span>+</span></button><div class="faq-a">${a}</div></div>`).join("");
  $$(".faq-q").forEach(btn=>btn.addEventListener("click",()=>btn.parentElement.classList.toggle("open")));
}

function showView(view){
  $$(".view").forEach(v=>v.classList.toggle("active", v.id==="view-"+view));
  document.body.classList.toggle("console-mode", view==="console");
  $$(".main-nav a").forEach(a=>a.classList.toggle("active", a.dataset.viewLink===view));
  $("#mainNav").classList.remove("open");
  $("#menuBtn").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
  if(view==="console") renderConsole();
}
function openConsole(moduleId){
  activeModule = MODULES.some(m=>m.id===moduleId) ? moduleId : "dashboard";
  showView("console");
}

/* ===== Console shell ===== */
function lowStock(){ return state.inventory.filter(i=>i.stock<=i.reorder); }
function renderConsoleNav(){
  const badges = {pharmacy:lowStock().length, lab:state.labs.filter(l=>["Ordered","Processing"].includes(l.status)).length, billing:state.invoices.filter(i=>i.amount>i.paid).length};
  $("#consoleNav").innerHTML = MODULES.map(m=>`
    <button class="${activeModule===m.id?"active":""}" data-module="${m.id}"><span>${m.icon}</span>${m.title.split(" &")[0]}${badges[m.id]?`<em>${badges[m.id]}</em>`:""}</button>`).join("");
  $$("#consoleNav button").forEach(b=>b.addEventListener("click",()=>{ activeModule=b.dataset.module; renderConsole(); }));
  const mod = MODULES.find(m=>m.id===activeModule);
  $("#consoleTitle").textContent = mod ? mod.title : "Dashboard";
  $("#consoleDate").textContent = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"}) + " · City Care Hospital";
}
function renderConsole(){
  renderConsoleNav();
  const renders = {dashboard:renderDashboard,patients:renderPatients,appointments:renderAppointments,doctors:renderDoctors,beds:renderBeds,pharmacy:renderPharmacy,billing:renderBilling,lab:renderLab,reports:renderReports,settings:renderSettings};
  $("#consoleContent").innerHTML = (renders[activeModule]||renderDashboard)();
  bindConsoleEvents();
}
function kpi(label,value,note,cls=""){ return `<article class="kpi-card ${cls}"><small>${label}</small><strong>${value}</strong><span>${note}</span></article>`; }

function renderDashboard(){
  const today = dateOffset(0);
  const todayAppts = state.appointments.filter(a=>a.date===today);
  const occupied = state.beds.filter(b=>["Occupied","Critical"].includes(b.status)).length;
  const available = state.beds.filter(b=>b.status==="Available").length;
  const collected = state.invoices.reduce((s,i)=>s+Number(i.paid||0),0);
  const pending = state.invoices.reduce((s,i)=>s+Math.max(0,i.amount-i.paid),0);
  const week = [168,194,181,226,248,232,205];
  const max = Math.max(...week);
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Today"];
  const occPct = Math.round(occupied/state.beds.length*100);
  const circumference = 2*Math.PI*58;
  return `
  <div class="kpi-grid">
    ${kpi("Patients in system",state.patients.length,state.patients.filter(p=>p.status==="Admitted"||p.status==="Critical").length+" currently admitted")}
    ${kpi("Appointments today",todayAppts.length,todayAppts.filter(a=>a.status==="Waiting").length+" waiting in OPD","blue")}
    ${kpi("Beds occupied",occupied+" / "+state.beds.length,available+" beds available now","amber")}
    ${kpi("Collections recorded",money(collected),money(pending)+" still pending","violet")}
  </div>
  <div class="console-grid">
    <section class="panel"><div class="panel-head"><div><h3>Patient flow</h3><p>OPD + admissions, last 7 days</p></div><button data-module-jump="reports">Full report →</button></div>
      <div class="bar-chart">${week.map((v,i)=>`<div class="bar-col"><b>${v}</b><div class="bar" style="height:${Math.round(v/max*150)}px"></div><span>${days[i]}</span></div>`).join("")}</div>
    </section>
    <section class="panel"><div class="panel-head"><div><h3>Bed occupancy</h3><p>All wards, live status</p></div><button data-module-jump="beds">Manage beds →</button></div>
      <div class="donut-wrap">
        <svg class="donut" viewBox="0 0 140 140"><circle cx="70" cy="70" r="58" fill="none" stroke="#e2e8f0" stroke-width="16"/>
        <circle cx="70" cy="70" r="58" fill="none" stroke="#0d9488" stroke-width="16" stroke-linecap="round" stroke-dasharray="${circumference*occPct/100} ${circumference}" transform="rotate(-90 70 70)"/>
        <text x="70" y="68" text-anchor="middle" font-size="27" font-weight="800" fill="#071c2c">${occPct}%</text><text x="70" y="88" text-anchor="middle" font-size="11" fill="#5b7183">occupied</text></svg>
        <div class="legend" style="flex:1">
          <div><i style="background:#0d9488"></i>Occupied / critical<strong>${occupied}</strong></div>
          <div><i style="background:#22c55e"></i>Available<strong>${available}</strong></div>
          <div><i style="background:#94a3b8"></i>Maintenance<strong>${state.beds.filter(b=>b.status==="Maintenance").length}</strong></div>
          <div><i style="background:#d97706"></i>ICU + Emergency<strong>${state.beds.filter(b=>["ICU","Emergency"].includes(b.ward)&&b.patientId).length} patients</strong></div>
        </div>
      </div>
    </section>
  </div>
  <div class="console-grid">
    <section class="panel"><div class="panel-head"><div><h3>Today’s OPD queue</h3><p>${todayAppts.length} appointments scheduled</p></div><button data-module-jump="appointments">View all →</button></div>
      <div class="mini-list">${todayAppts.length?todayAppts.map((a,i)=>`
        <div class="mini-row">${avatar(patientName(a.patientId),i)}<p><strong>${esc(patientName(a.patientId))} · ${esc(a.token)}</strong><small>${esc(a.doctor)} · ${esc(a.department)} · ${esc(a.time)}</small></p>${badge(a.status)}</div>`).join(""):'<div class="empty-state"><strong>No appointments today</strong>Book the first appointment to start the queue.</div>'}</div>
    </section>
    <section class="panel"><div class="panel-head"><div><h3>Needs attention</h3><p>Operational alerts</p></div></div>
      <div class="alert-list">
        <div class="alert-row red"><b>!</b><p><strong>${state.patients.filter(p=>p.status==="Critical").length} critical patient(s)</strong><span>ICU / emergency review required.</span></p></div>
        <div class="alert-row"><b>⬢</b><p><strong>${lowStock().length} pharmacy items below reorder level</strong><span>${lowStock().slice(0,3).map(i=>esc(i.name)).join(", ")||"Stock levels are healthy."}</span></p></div>
        <div class="alert-row blue"><b>⌬</b><p><strong>${state.labs.filter(l=>l.status==="Report ready").length} lab reports ready</strong><span>Share reports with treating doctors.</span></p></div>
        <div class="alert-row"><b>₹</b><p><strong>${money(pending)} pending collections</strong><span>${state.invoices.filter(i=>i.amount>i.paid).length} invoices need follow-up.</span></p></div>
      </div>
    </section>
  </div>
  <section class="panel"><div class="panel-head"><div><h3>Recent patients</h3><p>Latest records in the system</p></div><button data-module-jump="patients">All patients →</button></div>
    <div class="table-card" style="border:0"><table class="data-table"><thead><tr><th>Patient</th><th>UHID</th><th>Department</th><th>Doctor</th><th>Status</th></tr></thead>
    <tbody>${state.patients.slice(0,5).map((p,i)=>`<tr><td><div class="person-cell">${avatar(p.name,i)}<div><strong>${esc(p.name)}</strong><small>${p.age} yrs · ${esc(p.gender)} · ${esc(p.blood)}</small></div></div></td><td>${esc(p.uhid)}</td><td>${esc(p.department)}</td><td>${esc(p.doctor)}</td><td>${badge(p.status)}</td></tr>`).join("")}</tbody></table></div>
  </section>`;
}

function toolbarHTML(searchKey, placeholder, addAction, addLabel, extra=""){
  return `<div class="toolbar">
    <label class="search-box"><span>⌕</span><input type="search" data-filter="${searchKey}" value="${esc(filters[searchKey])}" placeholder="${placeholder}"></label>
    ${extra}<span class="spacer"></span>
    ${addAction?`<button class="btn btn-primary" data-action="${addAction}">+ ${addLabel}</button>`:""}
  </div>`;
}
function statusSelect(key, options){
  return `<select class="filter-select" data-filter-select="${key}">${options.map(o=>`<option ${filters[key]===o?"selected":""}>${o}</option>`).join("")}</select>`;
}

function renderPatients(){
  const q = filters.patients.toLowerCase();
  const rows = state.patients.filter(p=>
    (filters.patientStatus==="All"||p.status===filters.patientStatus) &&
    (!q || [p.name,p.uhid,p.mobile,p.department,p.doctor].join(" ").toLowerCase().includes(q)));
  return `
  <div class="kpi-grid">
    ${kpi("Total patients",state.patients.length,"Registered UHID records")}
    ${kpi("Admitted",state.patients.filter(p=>p.status==="Admitted").length,"Ward patients","blue")}
    ${kpi("OPD / Waiting",state.patients.filter(p=>["OPD","Waiting"].includes(p.status)).length,"In today’s flow","amber")}
    ${kpi("Critical",state.patients.filter(p=>p.status==="Critical").length,"Needs close monitoring","violet")}
  </div>
  ${toolbarHTML("patients","Search name, UHID, mobile, department…","add-patient","Register patient",statusSelect("patientStatus",["All","OPD","Waiting","Admitted","Critical","Discharged"]))}
  <section class="panel" style="padding:6px"><div class="table-card" style="border:0"><table class="data-table">
    <thead><tr><th>Patient</th><th>Contact</th><th>Department / Doctor</th><th>Last visit</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${rows.length?rows.map((p,i)=>`<tr>
      <td><div class="person-cell">${avatar(p.name,i)}<div><strong>${esc(p.name)}</strong><small>${esc(p.uhid)} · ${p.age} yrs · ${esc(p.gender)} · ${esc(p.blood)}</small></div></div></td>
      <td>${esc(p.mobile)}<br><small style="color:var(--muted)">${esc(p.address)}</small></td>
      <td><strong>${esc(p.department)}</strong><br><small style="color:var(--muted)">${esc(p.doctor)}</small></td>
      <td>${fmtDate(p.visit)}</td><td>${badge(p.status)}</td>
      <td><div class="row-actions"><button data-action="view-patient" data-id="${p.id}">View</button><button data-action="edit-patient" data-id="${p.id}">Edit</button><button data-action="delete-patient" data-id="${p.id}">Delete</button></div></td>
    </tr>`).join(""):`<tr><td colspan="6"><div class="empty-state"><strong>No patients found</strong>Try another search or register a new patient.</div></td></tr>`}</tbody>
  </table></div></section>
  <div class="toolbar" style="margin-top:16px"><button class="btn btn-soft" data-action="export-patients">Download patients CSV</button></div>`;
}

function renderAppointments(){
  const q = filters.appointments.toLowerCase();
  const rows = state.appointments.filter(a=>{
    const p = patientById(a.patientId);
    return (filters.appointmentStatus==="All"||a.status===filters.appointmentStatus) &&
      (!q || [p?p.name:"",a.doctor,a.department,a.token].join(" ").toLowerCase().includes(q));
  }).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const today = state.appointments.filter(a=>a.date===dateOffset(0));
  return `
  <div class="kpi-grid">
    ${kpi("Today",today.length,"Scheduled appointments")}
    ${kpi("Waiting",state.appointments.filter(a=>a.status==="Waiting").length,"In OPD queue","amber")}
    ${kpi("Checked-in",state.appointments.filter(a=>a.status==="Checked-in").length,"With doctor / vitals","blue")}
    ${kpi("Completed",state.appointments.filter(a=>a.status==="Completed").length,"Consultations finished","violet")}
  </div>
  ${toolbarHTML("appointments","Search patient, doctor, token…","add-appointment","Book appointment",statusSelect("appointmentStatus",["All","Booked","Waiting","Checked-in","Completed","Cancelled"]))}
  <section class="panel" style="padding:6px"><div class="table-card" style="border:0"><table class="data-table">
    <thead><tr><th>Token / Patient</th><th>Doctor</th><th>Date & time</th><th>Type</th><th>Status</th><th>Update</th></tr></thead>
    <tbody>${rows.length?rows.map((a,i)=>`<tr>
      <td><div class="person-cell">${avatar(patientName(a.patientId),i)}<div><strong>${esc(patientName(a.patientId))}</strong><small>Token ${esc(a.token)} · ${esc(patientById(a.patientId)?.uhid||"")}</small></div></div></td>
      <td><strong>${esc(a.doctor)}</strong><br><small style="color:var(--muted)">${esc(a.department)}</small></td>
      <td>${fmtDate(a.date)}<br><small style="color:var(--muted)">${esc(a.time)}</small></td>
      <td>${esc(a.type)}</td><td>${badge(a.status)}</td>
      <td><select class="filter-select" style="min-width:140px" data-status-change="appointment" data-id="${a.id}">
        ${["Booked","Waiting","Checked-in","Completed","Cancelled"].map(s=>`<option ${a.status===s?"selected":""}>${s}</option>`).join("")}</select></td>
    </tr>`).join(""):`<tr><td colspan="6"><div class="empty-state"><strong>No appointments found</strong>Book an appointment to fill the OPD queue.</div></td></tr>`}</tbody>
  </table></div></section>`;
}

function renderDoctors(){
  const q = filters.doctors.toLowerCase();
  const rows = state.doctors.filter(d=>!q||[d.name,d.department,d.qualification].join(" ").toLowerCase().includes(q));
  return `
  ${toolbarHTML("doctors","Search doctor, department…","add-doctor","Add doctor / staff")}
  <div class="doctor-grid">${rows.map((d,i)=>`
    <article class="doctor-card">
      <div class="doctor-top">${avatar(d.name,i)}<div><h3>${esc(d.name)}</h3><p>${esc(d.department)} · ${esc(d.qualification)}</p></div><span style="margin-left:auto">${badge(d.duty)}</span></div>
      <div class="doctor-meta">
        <div><small>Room / Area</small><strong>${esc(d.room)}</strong></div>
        <div><small>Patients today</small><strong>${d.patients}</strong></div>
        <div><small>Contact</small><strong>${esc(d.phone)}</strong></div>
        <div><small>Load</small><div class="progress"><i style="width:${Math.min(100,d.patients*2.6)}%"></i></div></div>
      </div>
      <div class="row-actions"><button data-action="book-with-doctor" data-id="${d.id}">Book appointment</button><button data-action="toggle-duty" data-id="${d.id}">Change duty</button></div>
    </article>`).join("")||'<div class="empty-state"><strong>No staff found</strong>Try another search.</div>'}</div>`;
}

function renderBeds(){
  const wards = [...new Set(state.beds.map(b=>b.ward))];
  const occupied = state.beds.filter(b=>b.patientId).length;
  return `
  <div class="kpi-grid">
    ${kpi("Total beds",state.beds.length,wards.length+" wards / areas")}
    ${kpi("Available",state.beds.filter(b=>b.status==="Available").length,"Ready for admission","blue")}
    ${kpi("Occupied",occupied,Math.round(occupied/state.beds.length*100)+"% occupancy","amber")}
    ${kpi("Critical care",state.beds.filter(b=>b.status==="Critical").length,"ICU + Emergency","violet")}
  </div>
  <p style="color:var(--muted);margin-top:0">Click an <strong>available bed</strong> to admit a patient. Click an <strong>occupied bed</strong> to discharge and free it.</p>
  ${wards.map(ward=>{
    const beds = state.beds.filter(b=>b.ward===ward);
    return `<section class="panel ward-section"><div class="ward-head"><h3>${esc(ward)}</h3><span>${beds.filter(b=>b.patientId).length} / ${beds.length} occupied</span></div>
    <div class="bed-grid">${beds.map(b=>`
      <button class="bed-card ${b.status.toLowerCase()}" data-action="bed-click" data-id="${b.id}">
        <strong>Bed ${esc(b.number)}</strong><span>${esc(b.type)}</span>
        <span>${b.patientId?esc(patientName(b.patientId)):"No patient assigned"}</span>
        <small>${badge(b.status)}</small>
      </button>`).join("")}</div></section>`;
  }).join("")}`;
}

function renderPharmacy(){
  const q = filters.pharmacy.toLowerCase();
  const rows = state.inventory.filter(i=>!q||[i.name,i.category,i.batch].join(" ").toLowerCase().includes(q));
  const value = state.inventory.reduce((s,i)=>s+i.stock*i.price,0);
  return `
  <div class="kpi-grid">
    ${kpi("Stock items",state.inventory.length,"Medicines & consumables")}
    ${kpi("Stock value",money(value),"At purchase price","blue")}
    ${kpi("Low stock",lowStock().length,"At or below reorder level","amber")}
    ${kpi("Expiring < 6 months",state.inventory.filter(i=>new Date(i.expiry)<new Date(dateOffset(180))).length,"Review batches","violet")}
  </div>
  ${toolbarHTML("pharmacy","Search medicine, category, batch…","add-inventory","Add stock item")}
  <section class="panel" style="padding:6px"><div class="table-card" style="border:0"><table class="data-table">
    <thead><tr><th>Item</th><th>Batch / Expiry</th><th>Stock</th><th>Reorder level</th><th>Value</th><th>Status</th></tr></thead>
    <tbody>${rows.map(i=>`<tr>
      <td><strong>${esc(i.name)}</strong><br><small style="color:var(--muted)">${esc(i.id)} · ${esc(i.category)} · ${money(i.price)}/unit</small></td>
      <td>${esc(i.batch)}<br><small style="color:var(--muted)">Exp ${fmtDate(i.expiry)}</small></td>
      <td><span class="qty-control"><button data-action="stock-minus" data-id="${i.id}" aria-label="Reduce stock">−</button><strong>${i.stock.toLocaleString("en-IN")}</strong><button data-action="stock-plus" data-id="${i.id}" aria-label="Increase stock">+</button></span></td>
      <td>${i.reorder.toLocaleString("en-IN")}</td><td>${money(i.stock*i.price)}</td>
      <td>${i.stock<=i.reorder?badge("Pending").replace("Pending","Low stock"):badge("Completed").replace("Completed","In stock")}</td>
    </tr>`).join("")||`<tr><td colspan="6"><div class="empty-state"><strong>No items found</strong>Add a stock item to begin.</div></td></tr>`}</tbody>
  </table></div></section>`;
}

function renderBilling(){
  const q = filters.billing.toLowerCase();
  const rows = state.invoices.filter(i=>
    (filters.billingStatus==="All"||i.status===filters.billingStatus) &&
    (!q||[i.id,patientName(i.patientId),i.service,i.payer].join(" ").toLowerCase().includes(q)));
  const total = state.invoices.reduce((s,i)=>s+i.amount,0);
  const collected = state.invoices.reduce((s,i)=>s+i.paid,0);
  return `
  <div class="kpi-grid">
    ${kpi("Total billed",money(total),state.invoices.length+" invoices")}
    ${kpi("Collected",money(collected),Math.round(collected/Math.max(1,total)*100)+"% collection rate","blue")}
    ${kpi("Pending",money(total-collected),state.invoices.filter(i=>i.amount>i.paid).length+" invoices open","amber")}
    ${kpi("Insurance / scheme",state.invoices.filter(i=>i.payer!=="Self").length,"Claims to track","violet")}
  </div>
  ${toolbarHTML("billing","Search invoice, patient, service…","add-invoice","Create invoice",statusSelect("billingStatus",["All","Paid","Partially paid","Pending","Claim submitted"]))}
  <section class="panel" style="padding:6px"><div class="table-card" style="border:0"><table class="data-table">
    <thead><tr><th>Invoice / Patient</th><th>Service</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Action</th></tr></thead>
    <tbody>${rows.map((inv,i)=>`<tr>
      <td><div class="person-cell">${avatar(patientName(inv.patientId),i)}<div><strong>${esc(patientName(inv.patientId))}</strong><small>${esc(inv.id)} · ${fmtDate(inv.date)} · ${esc(inv.payer)}</small></div></div></td>
      <td>${esc(inv.service)}</td><td><strong>${money(inv.amount)}</strong></td><td>${money(inv.paid)}</td>
      <td><strong style="color:${inv.amount>inv.paid?"var(--red)":"var(--green)"}">${money(inv.amount-inv.paid)}</strong></td>
      <td>${badge(inv.status)}</td>
      <td>${inv.amount>inv.paid?`<button class="btn btn-primary btn-sm" data-action="collect-payment" data-id="${inv.id}">Collect balance</button>`:'<span style="color:var(--muted)">Settled</span>'}</td>
    </tr>`).join("")||`<tr><td colspan="7"><div class="empty-state"><strong>No invoices found</strong>Create an invoice to start billing.</div></td></tr>`}</tbody>
  </table></div></section>
  <div class="toolbar" style="margin-top:16px"><button class="btn btn-soft" data-action="export-billing">Download billing CSV</button></div>`;
}

function renderLab(){
  const q = filters.lab.toLowerCase();
  const rows = state.labs.filter(l=>
    (filters.labStatus==="All"||l.status===filters.labStatus) &&
    (!q||[l.id,l.test,l.department,patientName(l.patientId)].join(" ").toLowerCase().includes(q)));
  return `
  <div class="kpi-grid">
    ${kpi("Total orders",state.labs.length,"Lab & diagnostics")}
    ${kpi("Processing",state.labs.filter(l=>l.status==="Processing").length,"Samples in lab","blue")}
    ${kpi("Reports ready",state.labs.filter(l=>l.status==="Report ready").length,"Awaiting doctor review","amber")}
    ${kpi("Urgent / critical",state.labs.filter(l=>["Urgent","Critical"].includes(l.priority)).length,"Priority orders","violet")}
  </div>
  ${toolbarHTML("lab","Search test, patient, order ID…","add-lab","New lab order",statusSelect("labStatus",["All","Ordered","Sample collected","Processing","Report ready","Completed"]))}
  <section class="panel" style="padding:6px"><div class="table-card" style="border:0"><table class="data-table">
    <thead><tr><th>Order / Patient</th><th>Test</th><th>Priority</th><th>Ordered</th><th>Status</th><th>Update</th></tr></thead>
    <tbody>${rows.map((l,i)=>`<tr>
      <td><div class="person-cell">${avatar(patientName(l.patientId),i)}<div><strong>${esc(patientName(l.patientId))}</strong><small>${esc(l.id)}</small></div></div></td>
      <td><strong>${esc(l.test)}</strong><br><small style="color:var(--muted)">${esc(l.department)}</small></td>
      <td>${badge(l.priority)}</td><td>${fmtDate(l.ordered)}</td><td>${badge(l.status)}</td>
      <td><select class="filter-select" style="min-width:155px" data-status-change="lab" data-id="${l.id}">
        ${["Ordered","Sample collected","Processing","Report ready","Completed"].map(s=>`<option ${l.status===s?"selected":""}>${s}</option>`).join("")}</select></td>
    </tr>`).join("")||`<tr><td colspan="6"><div class="empty-state"><strong>No lab orders found</strong>Create a new order to track a test.</div></td></tr>`}</tbody>
  </table></div></section>`;
}

function renderReports(){
  const total = state.invoices.reduce((s,i)=>s+i.amount,0);
  const collected = state.invoices.reduce((s,i)=>s+i.paid,0);
  const occupied = state.beds.filter(b=>b.patientId).length;
  const deptCounts = {};
  state.patients.forEach(p=>deptCounts[p.department]=(deptCounts[p.department]||0)+1);
  const topDepts = Object.entries(deptCounts).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const maxDept = Math.max(1,...topDepts.map(d=>d[1]));
  return `
  <div class="report-grid" style="margin-bottom:18px">
    <article class="report-card"><small style="color:var(--muted);font-weight:750">COLLECTION RATE</small><br><strong>${Math.round(collected/Math.max(1,total)*100)}%</strong><p>${money(collected)} collected of ${money(total)} billed.</p><div class="progress"><i style="width:${Math.round(collected/Math.max(1,total)*100)}%"></i></div></article>
    <article class="report-card"><small style="color:var(--muted);font-weight:750">BED OCCUPANCY</small><br><strong>${Math.round(occupied/state.beds.length*100)}%</strong><p>${occupied} of ${state.beds.length} beds occupied across all wards.</p><div class="progress"><i style="width:${Math.round(occupied/state.beds.length*100)}%"></i></div></article>
    <article class="report-card"><small style="color:var(--muted);font-weight:750">PHARMACY STOCK VALUE</small><br><strong>${money(state.inventory.reduce((s,i)=>s+i.stock*i.price,0))}</strong><p>${lowStock().length} items need reorder attention.</p><button class="text-btn" data-module-jump="pharmacy">Open pharmacy →</button></article>
  </div>
  <div class="console-grid">
    <section class="panel"><div class="panel-head"><div><h3>Patients by department</h3><p>Current registered records</p></div></div>
      <div class="mini-list">${topDepts.map(([dept,count])=>`
        <div><div style="display:flex;justify-content:space-between;margin-bottom:6px"><strong>${esc(dept)}</strong><span>${count} patients</span></div>
        <div class="progress"><i style="width:${Math.round(count/maxDept*100)}%"></i></div></div>`).join("")}</div>
    </section>
    <section class="panel"><div class="panel-head"><div><h3>Export & print</h3><p>Take hospital data anywhere</p></div></div>
      <div class="mini-list">
        <button class="btn btn-outline full" data-action="export-patients">Download patients CSV</button>
        <button class="btn btn-outline full" data-action="export-billing">Download billing CSV</button>
        <button class="btn btn-outline full" data-action="export-inventory">Download pharmacy CSV</button>
        <button class="btn btn-primary full" onclick="window.print()">Print management report</button>
      </div>
      <p style="color:var(--muted)">CSV files open in Excel, Google Sheets and accounting tools.</p>
    </section>
  </div>
  <section class="panel"><div class="panel-head"><div><h3>Management summary</h3><p>Key numbers for today’s review</p></div></div>
    <div class="table-card" style="border:0"><table class="data-table"><thead><tr><th>Area</th><th>Measure</th><th>Status</th></tr></thead><tbody>
      <tr><td>OPD</td><td>${state.appointments.filter(a=>a.date===dateOffset(0)).length} appointments today</td><td>${badge("Checked-in")}</td></tr>
      <tr><td>Admissions</td><td>${occupied} beds occupied, ${state.beds.filter(b=>b.status==="Available").length} available</td><td>${badge("Admitted")}</td></tr>
      <tr><td>Laboratory</td><td>${state.labs.filter(l=>l.status==="Report ready").length} reports ready</td><td>${badge("Report ready")}</td></tr>
      <tr><td>Pharmacy</td><td>${lowStock().length} low-stock items</td><td>${lowStock().length?badge("Pending"):badge("Completed")}</td></tr>
      <tr><td>Finance</td><td>${money(total-collected)} pending collections</td><td>${total>collected?badge("Partially paid"):badge("Paid")}</td></tr>
    </tbody></table></div>
  </section>`;
}

function renderSettings(){
  return `
  <div class="console-grid equal">
    <section class="panel"><div class="panel-head"><div><h3>Hospital profile</h3><p>Demo facility details</p></div></div>
      <div class="detail-list">
        <div><span>Hospital</span><strong>City Care Hospital</strong></div>
        <div><span>Location</span><strong>Visakhapatnam, Andhra Pradesh</strong></div>
        <div><span>Facility type</span><strong>Multi-speciality hospital</strong></div>
        <div><span>Demo beds</span><strong>${state.beds.length} beds · ${[...new Set(state.beds.map(b=>b.ward))].length} wards</strong></div>
        <div><span>Departments</span><strong>${[...new Set(state.doctors.map(d=>d.department))].length} active</strong></div>
      </div>
    </section>
    <section class="panel"><div class="panel-head"><div><h3>Role access plan</h3><p>Production permission structure</p></div></div>
      <div class="mini-list">
        ${[["Reception","Patients, appointments, billing view"],["Doctors","Patients, lab reports, admissions"],["Nurses","Beds, ward patients, lab status"],["Pharmacy","Inventory and dispensing"],["Laboratory","Orders and report status"],["Management","All modules and reports"]].map(([r,p])=>`
        <div class="mini-row"><p><strong>${r}</strong><small>${p}</small></p>${badge("Booked").replace("Booked","Role")}</div>`).join("")}
      </div>
    </section>
  </div>
  <section class="panel"><div class="panel-head"><div><h3>Demo data controls</h3><p>No database is connected to this website</p></div></div>
    <p style="color:var(--muted)">All changes are saved only in this browser using local storage. Resetting restores the original sample hospital data.</p>
    <div class="toolbar"><button class="btn btn-soft" data-action="export-patients">Export patients</button>
    <button class="btn btn-danger" data-action="reset-demo">Reset sample data</button></div>
  </section>`;
}

/* ===== Modal forms ===== */
function openModal(title, subtitle, fields, onSubmit, submitLabel="Save"){
  $("#modalRoot").innerHTML = `
  <div class="modal-backdrop" data-close-modal>
    <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><div><h3>${esc(title)}</h3><p>${esc(subtitle)}</p></div><button class="close-btn" data-close-modal aria-label="Close">✕</button></div>
      <form class="modal-form" id="modalForm">
        ${fields.map(f=>{
          if(f.type==="select") return `<label>${f.label}<select name="${f.name}" ${f.required?"required":""}>${f.options.map(o=>{
            const val = typeof o==="object"?o.value:o, lab = typeof o==="object"?o.label:o;
            return `<option value="${esc(val)}" ${String(f.value??"")===String(val)?"selected":""}>${esc(lab)}</option>`;
          }).join("")}</select></label>`;
          if(f.type==="textarea") return `<label>${f.label}<textarea name="${f.name}" rows="3" ${f.required?"required":""} placeholder="${esc(f.placeholder||"")}">${esc(f.value||"")}</textarea></label>`;
          return `<label>${f.label}<input name="${f.name}" type="${f.type||"text"}" value="${esc(f.value??"")}" ${f.required?"required":""} ${f.min!==undefined?`min="${f.min}"`:""} ${f.step?`step="${f.step}"`:""} placeholder="${esc(f.placeholder||"")}"></label>`;
        }).join("")}
        <div class="modal-actions"><button type="button" class="btn btn-soft" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">${submitLabel}</button></div>
      </form>
    </div>
  </div>`;
  $$("[data-close-modal]").forEach(el=>el.addEventListener("click",e=>{
    if(e.target===el || el.classList.contains("close-btn") || el.textContent.trim()==="Cancel") closeModal();
  }));
  $("#modalForm").addEventListener("submit",e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    onSubmit(data);
    closeModal();
  });
  const first = $("#modalForm input, #modalForm select, #modalForm textarea");
  if(first) first.focus();
}
function closeModal(){ $("#modalRoot").innerHTML=""; }
function confirmModal(title, message, confirmLabel, onConfirm){
  openModal(title, message, [], ()=>onConfirm(), confirmLabel);
}
function patientOptions(){ return state.patients.map(p=>({value:p.id,label:p.name+" · "+p.uhid})); }
function doctorOptions(){ return state.doctors.filter(d=>d.name.startsWith("Dr.")).map(d=>d.name); }
const DEPARTMENTS = ["General Medicine","Cardiology","Orthopaedics","Gynaecology","Neurology","ENT","Dermatology","Pulmonology","Nephrology","Emergency","Paediatrics","General Surgery"];

function patientForm(existing){
  const p = existing || {};
  openModal(existing?"Edit patient":"Register patient","UHID is generated automatically for new patients.",[
    {name:"name",label:"Patient name",required:true,value:p.name,placeholder:"Full name"},
    {name:"age",label:"Age",type:"number",min:0,required:true,value:p.age},
    {name:"gender",label:"Gender",type:"select",options:["Male","Female","Other"],value:p.gender},
    {name:"mobile",label:"Mobile number",required:true,value:p.mobile,placeholder:"10-digit mobile"},
    {name:"blood",label:"Blood group",type:"select",options:["A+","A-","B+","B-","AB+","AB-","O+","O-"],value:p.blood},
    {name:"department",label:"Department",type:"select",options:DEPARTMENTS,value:p.department},
    {name:"doctor",label:"Consulting doctor",type:"select",options:doctorOptions(),value:p.doctor},
    {name:"status",label:"Status",type:"select",options:["Waiting","OPD","Admitted","Critical","Discharged"],value:p.status||"Waiting"},
    {name:"address",label:"Address",value:p.address,placeholder:"Area, city"}
  ],data=>{
    if(existing){ Object.assign(existing,data,{age:Number(data.age)}); toast("Patient record updated."); }
    else{
      const num = 240100 + state.patients.length + 1;
      state.patients.unshift({id:uid("P"),uhid:"UHID-"+num,...data,age:Number(data.age),visit:dateOffset(0)});
      toast("Patient registered with a new UHID.");
    }
    saveState(); renderConsole();
  }, existing?"Save changes":"Register patient");
}
function appointmentForm(presetDoctor){
  openModal("Book appointment","Choose patient, doctor and time slot.",[
    {name:"patientId",label:"Patient",type:"select",options:patientOptions(),required:true},
    {name:"doctor",label:"Doctor",type:"select",options:doctorOptions(),value:presetDoctor,required:true},
    {name:"date",label:"Date",type:"date",value:dateOffset(0),required:true},
    {name:"time",label:"Time",type:"time",value:"10:00",required:true},
    {name:"type",label:"Visit type",type:"select",options:["New visit","Follow-up","Review","Post-op review"]}
  ],data=>{
    const doc = state.doctors.find(d=>d.name===data.doctor);
    state.appointments.push({id:uid("A"),...data,department:doc?doc.department:"General",token:(doc?doc.department[0]:"T")+"-"+String(state.appointments.length+1).padStart(2,"0"),status:"Booked"});
    saveState(); activeModule="appointments"; renderConsole(); toast("Appointment booked successfully.");
  },"Book appointment");
}
function doctorForm(){
  openModal("Add doctor / staff","Add a team member to the hospital directory.",[
    {name:"name",label:"Name",required:true,placeholder:"Dr. Full Name"},
    {name:"department",label:"Department",type:"select",options:[...DEPARTMENTS,"Nursing","Pharmacy","Laboratory","Administration"]},
    {name:"qualification",label:"Qualification",required:true,placeholder:"MD / MS / B.Sc Nursing"},
    {name:"room",label:"Room / area",required:true,placeholder:"OPD 3"},
    {name:"phone",label:"Phone",required:true,placeholder:"Mobile number"},
    {name:"duty",label:"Duty status",type:"select",options:["In clinic","On duty","Ward rounds","In OT","On call","Off duty"]}
  ],data=>{
    state.doctors.push({id:uid("D"),...data,patients:0});
    saveState(); renderConsole(); toast("Staff member added.");
  },"Add staff");
}
function inventoryForm(){
  openModal("Add stock item","Medicine or consumable inventory.",[
    {name:"name",label:"Item name",required:true,placeholder:"Medicine name and strength"},
    {name:"category",label:"Category",type:"select",options:["Tablet","Capsule","Injection","IV Fluid","Consumable","Syrup","Ointment"]},
    {name:"batch",label:"Batch number",required:true,placeholder:"Batch code"},
    {name:"expiry",label:"Expiry date",type:"date",value:dateOffset(365),required:true},
    {name:"stock",label:"Opening stock",type:"number",min:0,required:true,value:100},
    {name:"reorder",label:"Reorder level",type:"number",min:0,required:true,value:50},
    {name:"price",label:"Unit price (₹)",type:"number",min:0,step:"0.01",required:true,value:10}
  ],data=>{
    state.inventory.unshift({id:uid("MED"),...data,stock:Number(data.stock),reorder:Number(data.reorder),price:Number(data.price)});
    saveState(); renderConsole(); toast("Stock item added.");
  },"Add item");
}
function invoiceForm(){
  openModal("Create invoice","Bill a patient for services, packages or procedures.",[
    {name:"patientId",label:"Patient",type:"select",options:patientOptions(),required:true},
    {name:"service",label:"Service / package",required:true,placeholder:"Example: OPD + Lab + Pharmacy"},
    {name:"amount",label:"Total amount (₹)",type:"number",min:1,required:true},
    {name:"paid",label:"Paid now (₹)",type:"number",min:0,value:0,required:true},
    {name:"payer",label:"Payer",type:"select",options:["Self","Insurance","Arogyasri","Corporate"]}
  ],data=>{
    const amount=Number(data.amount), paid=Math.min(amount,Number(data.paid));
    const status = paid>=amount?"Paid":paid>0?"Partially paid":(data.payer==="Insurance"?"Claim submitted":"Pending");
    state.invoices.unshift({id:"INV-"+(9000+state.invoices.length+1),patientId:data.patientId,service:data.service,amount,paid,payer:data.payer,status,date:dateOffset(0)});
    saveState(); renderConsole(); toast("Invoice created.");
  },"Create invoice");
}
function labForm(){
  openModal("New lab order","Track the test from order to report.",[
    {name:"patientId",label:"Patient",type:"select",options:patientOptions(),required:true},
    {name:"test",label:"Test name",required:true,placeholder:"Example: CBC, HbA1c, MRI Brain"},
    {name:"department",label:"Department",type:"select",options:["Pathology","Biochemistry","Microbiology","Radiology","ENT Diagnostics","Cardiology Diagnostics"]},
    {name:"priority",label:"Priority",type:"select",options:["Routine","Urgent","Critical"]}
  ],data=>{
    state.labs.unshift({id:"LAB-"+(7000+state.labs.length+1),...data,status:"Ordered",ordered:dateOffset(0)});
    saveState(); renderConsole(); toast("Lab order created.");
  },"Create order");
}
function bedClick(bed){
  if(bed.status==="Maintenance"){ toast("This bed is under maintenance."); return; }
  if(bed.patientId){
    const p = patientById(bed.patientId);
    confirmModal("Discharge patient?",`${p?p.name:"Patient"} will be discharged from Bed ${bed.number} and the bed will become available.`,"Discharge & free bed",()=>{
      if(p) p.status="Discharged";
      bed.patientId=""; bed.status="Available";
      saveState(); renderConsole(); toast("Patient discharged. Bed is now available.");
    });
    return;
  }
  const candidates = state.patients.filter(p=>["Waiting","OPD","Admitted"].includes(p.status) && !state.beds.some(b=>b.patientId===p.id));
  if(!candidates.length){ toast("No unassigned patient is available for admission."); return; }
  openModal("Admit patient to Bed "+bed.number,bed.ward+" · "+bed.type,[
    {name:"patientId",label:"Patient",type:"select",options:candidates.map(p=>({value:p.id,label:p.name+" · "+p.department})),required:true}
  ],data=>{
    const p = patientById(data.patientId);
    bed.patientId=data.patientId;
    bed.status = (bed.ward==="ICU"||bed.ward==="Emergency")?"Critical":"Occupied";
    if(p) p.status = bed.status==="Critical"?"Critical":"Admitted";
    saveState(); renderConsole(); toast("Patient admitted to Bed "+bed.number+".");
  },"Admit patient");
}
function viewPatient(p){
  const appts = state.appointments.filter(a=>a.patientId===p.id);
  const bills = state.invoices.filter(i=>i.patientId===p.id);
  const labs = state.labs.filter(l=>l.patientId===p.id);
  const bed = state.beds.find(b=>b.patientId===p.id);
  $("#drawerRoot").innerHTML = `
  <div class="drawer-backdrop" data-close-drawer></div>
  <aside class="drawer" aria-label="Patient profile">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${avatar(p.name,state.patients.indexOf(p))}<button class="close-btn" data-close-drawer aria-label="Close">✕</button></div>
    <h3>${esc(p.name)}</h3><p style="color:var(--muted);margin:0">${esc(p.uhid)} · ${badge(p.status)}</p>
    <div class="detail-list">
      <div><span>Age / Gender</span><strong>${p.age} years · ${esc(p.gender)}</strong></div>
      <div><span>Blood group</span><strong>${esc(p.blood)}</strong></div>
      <div><span>Mobile</span><strong>${esc(p.mobile)}</strong></div>
      <div><span>Address</span><strong>${esc(p.address||"—")}</strong></div>
      <div><span>Department</span><strong>${esc(p.department)}</strong></div>
      <div><span>Doctor</span><strong>${esc(p.doctor)}</strong></div>
      <div><span>Bed</span><strong>${bed?esc(bed.ward+" · Bed "+bed.number):"Not admitted"}</strong></div>
      <div><span>Last visit</span><strong>${fmtDate(p.visit)}</strong></div>
    </div>
    <h4>Appointments (${appts.length})</h4>
    <div class="mini-list">${appts.map(a=>`<div class="mini-row"><p><strong>${esc(a.doctor)}</strong><small>${fmtDate(a.date)} · ${esc(a.time)} · Token ${esc(a.token)}</small></p>${badge(a.status)}</div>`).join("")||'<p style="color:var(--muted)">No appointments recorded.</p>'}</div>
    <h4 style="margin-top:24px">Lab orders (${labs.length})</h4>
    <div class="mini-list">${labs.map(l=>`<div class="mini-row"><p><strong>${esc(l.test)}</strong><small>${esc(l.id)} · ${fmtDate(l.ordered)}</small></p>${badge(l.status)}</div>`).join("")||'<p style="color:var(--muted)">No lab orders recorded.</p>'}</div>
    <h4 style="margin-top:24px">Billing (${bills.length})</h4>
    <div class="mini-list">${bills.map(i=>`<div class="mini-row"><p><strong>${esc(i.service)}</strong><small>${esc(i.id)} · Balance ${money(i.amount-i.paid)}</small></p>${badge(i.status)}</div>`).join("")||'<p style="color:var(--muted)">No invoices recorded.</p>'}</div>
    <div class="toolbar" style="margin-top:26px"><button class="btn btn-primary" data-action="edit-patient" data-id="${p.id}">Edit patient</button><button class="btn btn-soft" data-close-drawer>Close</button></div>
  </aside>`;
  $$("[data-close-drawer]").forEach(el=>el.addEventListener("click",()=>{$("#drawerRoot").innerHTML="";}));
}
function downloadCSV(filename, rows){
  const csv = rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const a = document.createElement("a"); a.href=url; a.download=filename; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast("CSV downloaded: "+filename);
}

/* ===== Console events ===== */
function bindConsoleEvents(){
  $$("[data-module-jump]").forEach(b=>b.addEventListener("click",()=>{ activeModule=b.dataset.moduleJump; renderConsole(); window.scrollTo({top:0,behavior:"smooth"}); }));
  $$("[data-filter]").forEach(input=>{
    input.addEventListener("input",()=>{
      filters[input.dataset.filter]=input.value;
      const pos=input.selectionStart;
      renderConsole();
      const next=$(`[data-filter="${input.dataset.filter}"]`);
      if(next){ next.focus(); try{next.setSelectionRange(pos,pos);}catch(e){} }
    });
  });
  $$("[data-filter-select]").forEach(sel=>sel.addEventListener("change",()=>{
    filters[sel.dataset.filterSelect]=sel.value; renderConsole();
  }));
  $$("[data-status-change]").forEach(sel=>sel.addEventListener("change",()=>{
    const list = sel.dataset.statusChange==="appointment"?state.appointments:state.labs;
    const item = list.find(x=>x.id===sel.dataset.id);
    if(item){ item.status=sel.value; saveState(); renderConsole(); toast("Status updated to "+sel.value+"."); }
  }));
  $$("[data-action]").forEach(btn=>btn.addEventListener("click",()=>handleAction(btn.dataset.action,btn.dataset.id)));
}
function handleAction(action,id){
  if(action==="add-patient") patientForm(null);
  else if(action==="edit-patient"){ $("#drawerRoot").innerHTML=""; patientForm(patientById(id)); }
  else if(action==="view-patient") viewPatient(patientById(id));
  else if(action==="delete-patient"){
    const p=patientById(id);
    confirmModal("Delete patient record?","This removes "+(p?p.name:"the patient")+" from the demo data. Related demo records may show as unknown.","Delete record",()=>{
      state.patients=state.patients.filter(x=>x.id!==id);
      state.beds.forEach(b=>{ if(b.patientId===id){b.patientId="";b.status="Available";} });
      saveState(); renderConsole(); toast("Patient record deleted.");
    });
  }
  else if(action==="add-appointment") appointmentForm();
  else if(action==="add-doctor") doctorForm();
  else if(action==="book-with-doctor"){ const d=state.doctors.find(x=>x.id===id); appointmentForm(d?d.name:undefined); }
  else if(action==="toggle-duty"){
    const d=state.doctors.find(x=>x.id===id);
    if(d){ const cycle=["In clinic","Ward rounds","On call","Off duty"]; d.duty=cycle[(cycle.indexOf(d.duty)+1)%cycle.length]||"In clinic"; saveState(); renderConsole(); toast(d.name+" duty: "+d.duty); }
  }
  else if(action==="bed-click") bedClick(state.beds.find(b=>b.id===id));
  else if(action==="add-inventory") inventoryForm();
  else if(action==="stock-plus"||action==="stock-minus"){
    const item=state.inventory.find(i=>i.id===id);
    if(item){ item.stock=Math.max(0,item.stock+(action==="stock-plus"?10:-10)); saveState(); renderConsole(); }
  }
  else if(action==="add-invoice") invoiceForm();
  else if(action==="collect-payment"){
    const inv=state.invoices.find(i=>i.id===id);
    if(inv){ inv.paid=inv.amount; inv.status="Paid"; saveState(); renderConsole(); toast("Balance collected. Invoice settled."); }
  }
  else if(action==="add-lab") labForm();
  else if(action==="export-patients") downloadCSV("mediaxis-patients.csv",[["UHID","Name","Age","Gender","Mobile","Blood","Department","Doctor","Status","Last Visit"],...state.patients.map(p=>[p.uhid,p.name,p.age,p.gender,p.mobile,p.blood,p.department,p.doctor,p.status,p.visit])]);
  else if(action==="export-billing") downloadCSV("mediaxis-billing.csv",[["Invoice","Patient","Service","Amount","Paid","Balance","Payer","Status","Date"],...state.invoices.map(i=>[i.id,patientName(i.patientId),i.service,i.amount,i.paid,i.amount-i.paid,i.payer,i.status,i.date])]);
  else if(action==="export-inventory") downloadCSV("mediaxis-pharmacy.csv",[["Item ID","Name","Category","Batch","Expiry","Stock","Reorder Level","Unit Price","Stock Value"],...state.inventory.map(i=>[i.id,i.name,i.category,i.batch,i.expiry,i.stock,i.reorder,i.price,i.stock*i.price])]);
  else if(action==="reset-demo") resetDemo();
}
function resetDemo(){
  confirmModal("Reset sample data?","All demo changes in this browser will be replaced with the original sample hospital data.","Reset data",()=>{
    state=seedData(); saveState(); renderConsole(); toast("Sample hospital data restored.");
  });
}

/* ===== Resources ===== */
const RESOURCES = {
  checklist:["Hospital digitisation checklist","Prepare department list, doctor list, ward and bed structure, service price master, pharmacy opening stock, user roles and report formats before go-live. Start with registration, OPD, beds and billing, then connect pharmacy and laboratory."],
  opd:["Reducing OPD waiting time","Use doctor-wise appointment slots, separate new and follow-up queues, display token status, collect vitals before consultation and review waiting-time reports every day."],
  finance:["Daily collections control","Reconcile cash, UPI, card, insurance and scheme collections against invoices every evening. Track pending balances by patient, payer and age so follow-up does not depend on memory."],
  security:["Access control basics","Give each role only the modules it needs, use individual logins, review audit history, keep scheduled backups and test recovery. Patient data should never be shared through personal spreadsheets or messaging groups."]
};

/* ===== Init ===== */
function init(){
  renderMarketing();
  $("#year").textContent = new Date().getFullYear();
  document.addEventListener("click",e=>{
    const viewLink = e.target.closest("[data-view-link]");
    if(viewLink){ e.preventDefault(); showView(viewLink.dataset.viewLink); return; }
    const consoleLink = e.target.closest("[data-open-console]");
    if(consoleLink){ e.preventDefault(); openConsole(consoleLink.dataset.openConsole); return; }
    const resource = e.target.closest("[data-resource]");
    if(resource){
      const [title,body]=RESOURCES[resource.dataset.resource];
      openModal(title,body,[],()=>{},"Got it");
    }
  });
  $("#menuBtn").addEventListener("click",()=>{
    const nav=$("#mainNav"); const open=nav.classList.toggle("open");
    $("#menuBtn").setAttribute("aria-expanded",String(open));
  });
  $("#resetDemoBtn").addEventListener("click",resetDemo);
  $("#printBtn").addEventListener("click",()=>window.print());
  $("#globalSearch").addEventListener("keydown",e=>{
    if(e.key==="Enter"){
      filters.patients=e.target.value.trim();
      activeModule="patients"; renderConsole();
    }
  });
  $("#enquiryForm").addEventListener("submit",e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(e.target).entries());
    const ref="MX-DEMO-"+Math.floor(100000+Math.random()*900000);
    const box=$("#enquirySuccess");
    box.hidden=false;
    box.innerHTML=`Demo request prepared for <strong>${esc(data.hospital)}</strong>.<br>Reference: <strong>${ref}</strong><br><span style="font-weight:500">This static website has no server/database, so nothing was sent online. Share this reference when you contact the team.</span>`;
    toast("Demo request reference generated.");
    e.target.reset();
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){ closeModal(); $("#drawerRoot").innerHTML=""; }
  });
}
document.addEventListener("DOMContentLoaded",init);
