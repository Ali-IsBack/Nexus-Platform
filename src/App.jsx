// ============================================================
// NEXUS PLATFORM — App.jsx  (FULLY SELF-CONTAINED)
// ============================================================
// ✅ JUST REPLACE YOUR src/App.jsx WITH THIS FILE
// ✅ NO OTHER FILES NEEDED — everything is inside here
// ✅ Make sure you have run:  npm install react-router-dom
// ✅ Make sure src/main.jsx renders <App />
// ============================================================

import { useState, useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

// ── GLOBAL STYLES ─────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { font-size: 16px; }
  body {
    font-family: 'DM Sans', sans-serif;
    background: #0f172a;
    color: #f1f5f9;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }
  h1,h2,h3,h4 { font-family: 'Syne', sans-serif; font-weight: 700; line-height: 1.2; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #0f172a; }
  ::-webkit-scrollbar-thumb { background: #273449; border-radius: 99px; }

  .shell { display: flex; min-height: 100vh; }
  .sidebar {
    width: 220px; background: #1e293b;
    border-right: 1px solid rgba(148,163,184,0.1);
    display: flex; flex-direction: column;
    position: fixed; top:0; left:0; bottom:0; z-index:100;
  }
  .s-logo {
    padding: 20px 18px 16px;
    border-bottom: 1px solid rgba(148,163,184,0.1);
    font-family:'Syne',sans-serif; font-weight:800; font-size:1.4rem;
    background: linear-gradient(135deg,#6366f1,#22d3ee);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }
  .s-nav { flex:1; padding:10px 8px; overflow-y:auto; }
  .s-sec { font-size:0.62rem; font-weight:600; text-transform:uppercase;
    letter-spacing:0.1em; color:#475569; padding:8px 10px 3px; }
  .nav-a {
    display:flex; align-items:center; gap:9px;
    padding:8px 12px; border-radius:6px;
    color:#94a3b8; font-size:0.85rem; font-weight:500;
    cursor:pointer; text-decoration:none; margin-bottom:2px;
    transition: all 0.15s;
  }
  .nav-a:hover { background:#273449; color:#f1f5f9; }
  .nav-a.active { background:rgba(99,102,241,0.18); color:#6366f1; border:1px solid rgba(99,102,241,0.25); }
  .s-foot { padding:10px 8px; border-top:1px solid rgba(148,163,184,0.1); }
  .u-card {
    display:flex; align-items:center; gap:9px;
    padding:8px 10px; border-radius:6px; cursor:pointer;
  }
  .u-card:hover { background:#273449; }
  .ava {
    width:32px; height:32px; border-radius:50%;
    background:linear-gradient(135deg,#6366f1,#22d3ee);
    display:flex; align-items:center; justify-content:center;
    font-size:0.72rem; font-weight:700; color:#fff; flex-shrink:0;
  }

  .main { margin-left:220px; flex:1; display:flex; flex-direction:column; }
  .topbar {
    height:60px; background:#1e293b;
    border-bottom:1px solid rgba(148,163,184,0.1);
    display:flex; align-items:center; justify-content:space-between;
    padding:0 24px; position:sticky; top:0; z-index:50;
  }
  .topbar-title { font-family:'Syne',sans-serif; font-size:1rem; font-weight:700; }
  .page { padding:24px; }

  .card {
    background:#1e293b; border:1px solid rgba(148,163,184,0.1);
    border-radius:14px; padding:18px; transition:border-color 0.2s;
  }
  .card:hover { border-color:rgba(99,102,241,0.3); }
  .card-title {
    font-size:0.7rem; font-weight:600; text-transform:uppercase;
    letter-spacing:0.08em; color:#475569; margin-bottom:12px;
  }

  .grid { display:grid; gap:16px; }
  .g2 { grid-template-columns:repeat(2,1fr); }
  .g3 { grid-template-columns:repeat(3,1fr); }
  .g4 { grid-template-columns:repeat(4,1fr); }

  .btn {
    display:inline-flex; align-items:center; justify-content:center; gap:7px;
    padding:8px 16px; border-radius:7px; font-family:'DM Sans',sans-serif;
    font-size:0.85rem; font-weight:500; cursor:pointer; border:none;
    transition:all 0.15s; white-space:nowrap;
  }
  .btn-p { background:#6366f1; color:#fff; }
  .btn-p:hover { opacity:0.85; box-shadow:0 0 18px rgba(99,102,241,0.35); }
  .btn-s { background:#273449; color:#f1f5f9; border:1px solid rgba(148,163,184,0.1); }
  .btn-s:hover { border-color:rgba(99,102,241,0.4); }
  .btn-d { background:rgba(239,68,68,0.12); color:#ef4444; border:1px solid rgba(239,68,68,0.25); }
  .btn-sm { padding:4px 11px; font-size:0.78rem; }
  .btn:disabled { opacity:0.5; cursor:not-allowed; }

  .inp {
    width:100%; background:#273449; border:1px solid rgba(148,163,184,0.12);
    border-radius:6px; padding:8px 11px; color:#f1f5f9;
    font-family:'DM Sans',sans-serif; font-size:0.875rem; outline:none;
    transition:border-color 0.2s;
  }
  .inp:focus { border-color:#6366f1; box-shadow:0 0 0 3px rgba(99,102,241,0.15); }
  .inp::placeholder { color:#475569; }
  .lbl { display:block; font-size:0.78rem; font-weight:500; color:#94a3b8; margin-bottom:5px; }
  .fg { margin-bottom:14px; }

  .badge {
    display:inline-flex; align-items:center;
    padding:2px 9px; border-radius:99px;
    font-size:0.68rem; font-weight:600; text-transform:uppercase; letter-spacing:0.05em;
  }
  .b-g { background:rgba(16,185,129,0.12);  color:#10b981; border:1px solid rgba(16,185,129,0.25); }
  .b-y { background:rgba(245,158,11,0.12);  color:#f59e0b; border:1px solid rgba(245,158,11,0.25); }
  .b-r { background:rgba(239,68,68,0.12);   color:#ef4444; border:1px solid rgba(239,68,68,0.25); }
  .b-a { background:rgba(99,102,241,0.14);  color:#6366f1; border:1px solid rgba(99,102,241,0.25); }

  .overlay {
    position:fixed; inset:0; background:rgba(0,0,0,0.55);
    display:flex; align-items:center; justify-content:center;
    z-index:200; backdrop-filter:blur(4px);
  }
  .modal {
    background:#1e293b; border:1px solid rgba(148,163,184,0.12);
    border-radius:18px; padding:24px; width:90%; max-width:460px;
    box-shadow:0 8px 40px rgba(0,0,0,0.4);
  }
  .mh { display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; }
  .mt { font-family:'Syne',sans-serif; font-size:1.05rem; font-weight:700; }
  .mc { background:none; border:none; color:#475569; cursor:pointer; font-size:1.1rem; }
  .mc:hover { color:#f1f5f9; }

  table { width:100%; border-collapse:collapse; font-size:0.85rem; }
  thead th { padding:9px 13px; text-align:left; font-size:0.68rem; font-weight:600;
    text-transform:uppercase; letter-spacing:0.07em; color:#475569;
    border-bottom:1px solid rgba(148,163,184,0.1); }
  tbody td { padding:11px 13px; border-bottom:1px solid rgba(148,163,184,0.07); color:#94a3b8; }
  tbody tr:last-child td { border-bottom:none; }
  tbody tr:hover td { background:#273449; color:#f1f5f9; }

  .stat { background:#1e293b; border:1px solid rgba(148,163,184,0.1); border-radius:14px; padding:18px; }
  .stat .lbl2 { font-size:0.7rem; color:#475569; font-weight:500; text-transform:uppercase; letter-spacing:0.06em; }
  .stat .val { font-family:'Syne',sans-serif; font-size:1.9rem; font-weight:800; margin:5px 0 3px; }
  .stat .ch { font-size:0.73rem; color:#10b981; }

  @keyframes spin { to { transform:rotate(360deg); } }
  @media(max-width:768px){
    .sidebar{transform:translateX(-100%);}
    .sidebar.open{transform:translateX(0);}
    .main{margin-left:0;}
    .g2,.g3,.g4{grid-template-columns:1fr;}
  }
`;

// ── helpers ───────────────────────────────────────────────────
const getUser = () => {
  try { return JSON.parse(localStorage.getItem("nexus_user") || "null"); }
  catch { return null; }
};

// ── SHELL (sidebar + topbar) ──────────────────────────────────
const NAV = [
  { sec:"Main",      items:[{ l:"Dashboard", p:"/dashboard", i:"⊞" },{ l:"Calendar",   p:"/calendar",  i:"📅" },{ l:"Video Call", p:"/video",     i:"🎥" }]},
  { sec:"Workspace", items:[{ l:"Documents", p:"/documents", i:"📄" },{ l:"Payments",   p:"/payments",  i:"💳" }]},
  { sec:"Account",   items:[{ l:"Security",  p:"/security",  i:"🔒" }]},
];

function Shell({ children, title }) {
  const loc = useLocation();
  const navigate = useNavigate();
  const user = getUser();
  const initials = user?.name ? user.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase() : "NX";

  const logout = () => { localStorage.removeItem("nexus_user"); navigate("/login"); };

  return (
    <div className="shell">
      <style>{GLOBAL_CSS}</style>
      <aside className="sidebar">
        <div className="s-logo">NEXUS</div>
        <nav className="s-nav">
          {NAV.map(s => (
            <div key={s.sec}>
              <div className="s-sec">{s.sec}</div>
              {s.items.map(item => (
                <Link key={item.p} to={item.p} className={`nav-a ${loc.pathname===item.p?"active":""}`}>
                  <span>{item.i}</span>{item.l}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="s-foot">
          <div className="u-card" onClick={logout} title="Logout">
            <div className="ava">{initials}</div>
            <div>
              <div style={{fontSize:"0.78rem",fontWeight:600}}>{user?.name||"User"}</div>
              <div style={{fontSize:"0.68rem",color:"#475569",textTransform:"capitalize"}}>{user?.role||"member"}</div>
            </div>
          </div>
        </div>
      </aside>
      <div className="main">
        <header className="topbar">
          <span className="topbar-title">{title}</span>
          <div className="ava" style={{width:32,height:32,fontSize:"0.68rem"}}>{initials}</div>
        </header>
        <main className="page">{children}</main>
      </div>
    </div>
  );
}

// ── PROTECTED ROUTE ───────────────────────────────────────────
function Guard({ children }) {
  const user = getUser();
  if (!user?.token) return <Navigate to="/login" replace />;
  return children;
}

// ═════════════════════════════════════════════════════════════
// PAGE 1 — LOGIN
// ═════════════════════════════════════════════════════════════
function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep]   = useState(1);
  const [form, setForm]   = useState({ email:"", password:"", role:"investor" });
  const [otp,  setOtp]    = useState("");
  const [err,  setErr]    = useState("");
  const [busy, setBusy]   = useState(false);
  const [show, setShow]   = useState(false);

  // simple strength score
  const strength = (p) => {
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s; // 0-4
  };
  const sc = strength(form.password);
  const scColor = ["#ef4444","#f59e0b","#f59e0b","#10b981","#10b981"][sc];
  const scLabel = ["Too short","Weak","Fair","Strong","Very Strong"][sc];

  const doLogin = () => {
    setErr("");
    if (!form.email.includes("@")) return setErr("Enter a valid email.");
    if (form.password.length < 4)  return setErr("Password too short.");
    setBusy(true);
    setTimeout(() => { setBusy(false); setStep(2); }, 900);
  };

  const doOTP = () => {
    setErr("");
    if (otp !== "123456") return setErr("Wrong OTP. Hint: use 123456");
    setBusy(true);
    setTimeout(() => {
      localStorage.setItem("nexus_user", JSON.stringify({
        name:  form.email.split("@")[0].replace(/[._]/g," ").replace(/\b\w/g,c=>c.toUpperCase()),
        email: form.email,
        role:  form.role,
        token: "tok_" + Date.now(),
      }));
      setBusy(false);
      navigate("/dashboard");
    }, 700);
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0f172a",padding:20,backgroundImage:"radial-gradient(circle at 20% 50%,rgba(99,102,241,0.08),transparent 60%)"}}>
      <style>{GLOBAL_CSS}</style>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{textAlign:"center",marginBottom:32,fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"2rem",background:"linear-gradient(135deg,#6366f1,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>NEXUS</div>

        {/* step pills */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:24}}>
          {["Credentials","Verify OTP"].map((l,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:6}}>
              <div style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:"0.75rem",background:step>i+1?"#10b981":step===i+1?"#6366f1":"#273449",color:step>=i+1?"#fff":"#475569"}}>
                {step>i+1?"✓":i+1}
              </div>
              <span style={{fontSize:"0.76rem",color:step===i+1?"#f1f5f9":"#475569",fontWeight:step===i+1?600:400}}>{l}</span>
              {i<1&&<div style={{width:28,height:1,background:step>1?"#6366f1":"#273449"}}/>}
            </div>
          ))}
        </div>

        <div className="card" style={{padding:26}}>
          {step===1 ? (
            <>
              <h3 style={{marginBottom:4}}>Sign in</h3>
              <p style={{fontSize:"0.83rem",color:"#94a3b8",marginBottom:18}}>Enter your credentials to continue</p>

              <div className="fg">
                <span className="lbl">I am a</span>
                <div style={{display:"flex",gap:8}}>
                  {["investor","entrepreneur"].map(r=>(
                    <button key={r} className="btn" style={{flex:1,textTransform:"capitalize",background:form.role===r?"rgba(99,102,241,0.18)":"#273449",color:form.role===r?"#6366f1":"#94a3b8",border:"1px solid "+(form.role===r?"rgba(99,102,241,0.4)":"rgba(148,163,184,0.1)")}}
                      onClick={()=>setForm({...form,role:r})}>
                      {r==="investor"?"💼":"🚀"} {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fg">
                <label className="lbl">Email</label>
                <input className="inp" type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
              </div>

              <div className="fg">
                <label className="lbl">Password</label>
                <div style={{position:"relative"}}>
                  <input className="inp" type={show?"text":"password"} placeholder="Your password" value={form.password}
                    onChange={e=>setForm({...form,password:e.target.value})}
                    onKeyDown={e=>e.key==="Enter"&&doLogin()}
                    style={{paddingRight:38}} />
                  <button onClick={()=>setShow(!show)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#475569"}}>
                    {show?"🙈":"👁"}
                  </button>
                </div>
                {form.password && (
                  <div style={{marginTop:6}}>
                    <div style={{display:"flex",gap:3,marginBottom:3}}>
                      {[0,1,2,3].map(i=>(
                        <div key={i} style={{flex:1,height:3,borderRadius:2,background:i<sc?scColor:"#273449",transition:"background 0.2s"}}/>
                      ))}
                    </div>
                    <div style={{fontSize:"0.7rem",color:scColor,fontWeight:500}}>{scLabel}</div>
                  </div>
                )}
              </div>

              {err && <div style={{color:"#ef4444",fontSize:"0.78rem",padding:"7px 11px",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:6,marginBottom:12}}>{err}</div>}
              <button className="btn btn-p" style={{width:"100%",padding:10}} onClick={doLogin} disabled={busy}>
                {busy?"Checking...":"Continue →"}
              </button>
            </>
          ):(
            <>
              <h3 style={{marginBottom:4,textAlign:"center"}}>Two-Factor Auth</h3>
              <p style={{fontSize:"0.82rem",color:"#94a3b8",marginBottom:20,textAlign:"center"}}>
                Enter the OTP sent to <strong style={{color:"#f1f5f9"}}>{form.email}</strong>
              </p>

              <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:12}}>
                {[0,1,2,3,4,5].map(i=>(
                  <input key={i} id={"o"+i} type="text" inputMode="numeric" maxLength={1}
                    value={otp[i]||""}
                    onChange={e=>{
                      const v=e.target.value.replace(/\D/g,"").slice(-1);
                      const a=otp.split(""); a[i]=v; const n=a.join("");
                      setOtp(n.slice(0,6));
                      if(v&&i<5) document.getElementById("o"+(i+1))?.focus();
                    }}
                    onKeyDown={e=>e.key==="Backspace"&&!otp[i]&&i>0&&document.getElementById("o"+(i-1))?.focus()}
                    style={{width:44,height:52,textAlign:"center",fontFamily:"'Syne',sans-serif",fontSize:"1.3rem",fontWeight:700,background:otp[i]?"rgba(99,102,241,0.15)":"#273449",border:"1px solid "+(otp[i]?"#6366f1":"rgba(148,163,184,0.12)"),borderRadius:9,color:"#f1f5f9",outline:"none"}}
                  />
                ))}
              </div>

              <div style={{textAlign:"center",fontSize:"0.73rem",color:"#475569",marginBottom:14}}>
                Demo OTP: <span style={{fontFamily:"monospace",color:"#6366f1",fontWeight:700}}>123456</span>
              </div>

              {err && <div style={{color:"#ef4444",fontSize:"0.78rem",padding:"7px 11px",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:6,marginBottom:12,textAlign:"center"}}>{err}</div>}
              <button className="btn btn-p" style={{width:"100%",padding:10}} onClick={doOTP} disabled={busy||otp.length<6}>
                {busy?"Verifying...":"Verify & Sign In"}
              </button>
              <button className="btn btn-s" style={{width:"100%",marginTop:8}} onClick={()=>{setStep(1);setOtp("");setErr("");}}>← Back</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// PAGE 2 — DASHBOARD
// ═════════════════════════════════════════════════════════════
function Dashboard() {
  const user = getUser();
  const stats = [
    {l:"Total Deals",    v:"24",      c:"+ 3 this week"},
    {l:"Meetings Today", v:"5",       c:"2 pending"},
    {l:"Documents",      v:"38",      c:"6 in review"},
    {l:"Wallet Balance", v:"$12,400", c:"+ $800"},
  ];
  const activity = [
    {icon:"📅",action:"Meeting scheduled",   who:"Ahmed R.",  time:"2m ago"},
    {icon:"📄",action:"Document signed",     who:"Sara K.",   time:"1h ago"},
    {icon:"💳",action:"Deal funded",         who:"You",       time:"3h ago"},
    {icon:"🎥",action:"Video call ended",    who:"Team",      time:"Yesterday"},
  ];
  return (
    <Shell title="Dashboard">
      <div style={{marginBottom:24}}>
        <h2 style={{marginBottom:4}}>Welcome back, {user?.name?.split(" ")[0]||"there"} 👋</h2>
        <p style={{color:"#94a3b8",fontSize:"0.88rem"}}>Here's what's happening on your platform today.</p>
      </div>
      <div className="grid g4" style={{marginBottom:20}}>
        {stats.map(s=>(
          <div className="stat" key={s.l}>
            <div className="lbl2">{s.l}</div>
            <div className="val">{s.v}</div>
            <div className="ch">{s.c}</div>
          </div>
        ))}
      </div>
      <div className="grid g2">
        <div className="card">
          <div className="card-title">Recent Activity</div>
          {activity.map((a,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
              <div style={{width:34,height:34,borderRadius:8,background:"#273449",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",flexShrink:0}}>{a.icon}</div>
              <div>
                <div style={{fontSize:"0.83rem",fontWeight:500,color:"#f1f5f9"}}>{a.action}</div>
                <div style={{fontSize:"0.72rem",color:"#475569"}}>{a.who} · {a.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">Quick Actions</div>
          {[{i:"📅",l:"Schedule Meeting",p:"/calendar"},{i:"🎥",l:"Start Video Call",p:"/video"},{i:"📄",l:"Upload Document",p:"/documents"},{i:"💳",l:"Make a Transfer",p:"/payments"}].map(a=>(
            <Link key={a.l} to={a.p} style={{display:"flex",alignItems:"center",gap:11,padding:"9px 13px",background:"#273449",borderRadius:7,border:"1px solid rgba(148,163,184,0.1)",color:"#f1f5f9",fontSize:"0.85rem",fontWeight:500,textDecoration:"none",marginBottom:8,transition:"border-color 0.15s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(99,102,241,0.4)"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(148,163,184,0.1)"}>
              {a.i} {a.l} <span style={{marginLeft:"auto",color:"#475569"}}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ═════════════════════════════════════════════════════════════
// PAGE 3 — CALENDAR
// ═════════════════════════════════════════════════════════════
function CalendarPage() {
  const today = new Date();
  const [events, setEvents]   = useState([
    {id:1,title:"Investor Sync",   time:"10:00 – 11:00",color:"#6366f1",day:today.getDate()},
    {id:2,title:"Product Review",  time:"14:00 – 15:00",color:"#22d3ee",day:today.getDate()},
  ]);
  const [requests,setRequests]= useState([
    {id:"r1",from:"Ahmed Raza",title:"Funding Discussion",date:"Tomorrow 11 AM"},
    {id:"r2",from:"Sara Khan", title:"Legal Review Call", date:"Friday 3 PM"},
  ]);
  const [modal,setModal]      = useState(false);
  const [form,setForm]        = useState({title:"",time:"09:00 – 10:00"});
  const [month,setMonth]      = useState(today.getMonth());
  const [year,setYear]        = useState(today.getFullYear());
  const [selDay,setSelDay]    = useState(today.getDate());

  const daysInMonth = new Date(year,month+1,0).getDate();
  const firstDay    = new Date(year,month,1).getDay();
  const monthName   = new Date(year,month).toLocaleString("default",{month:"long"});

  const addEvent = () => {
    if(!form.title.trim()) return;
    setEvents(p=>[...p,{id:Date.now(),title:form.title,time:form.time,color:"#10b981",day:selDay}]);
    setModal(false); setForm({title:"",time:"09:00 – 10:00"});
  };
  const handleReq = (id,acc) => {
    if(acc){
      const r=requests.find(x=>x.id===id);
      setEvents(p=>[...p,{id:Date.now(),title:r.title+" (w/ "+r.from+")",time:"11:00 – 12:00",color:"#f59e0b",day:today.getDate()+1}]);
    }
    setRequests(p=>p.filter(x=>x.id!==id));
  };

  return (
    <Shell title="Calendar">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
        <div><h2 style={{marginBottom:4}}>Scheduling</h2><p style={{fontSize:"0.85rem",color:"#94a3b8"}}>Manage availability and meeting requests.</p></div>
        <button className="btn btn-p" onClick={()=>setModal(true)}>+ Add Slot</button>
      </div>

      <div className="grid" style={{gridTemplateColumns:"1fr 280px",gap:18,alignItems:"start"}}>
        {/* Calendar grid */}
        <div className="card">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
            <button className="btn btn-s btn-sm" onClick={()=>{if(month===0){setMonth(11);setYear(y=>y-1);}else setMonth(m=>m-1);}}>‹</button>
            <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700}}>{monthName} {year}</span>
            <button className="btn btn-s btn-sm" onClick={()=>{if(month===11){setMonth(0);setYear(y=>y+1);}else setMonth(m=>m+1);}}>›</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:6}}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>(
              <div key={d} style={{textAlign:"center",fontSize:"0.68rem",fontWeight:600,color:"#475569",padding:"4px 0"}}>{d}</div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
            {Array(firstDay).fill(null).map((_,i)=><div key={"e"+i}/>)}
            {Array(daysInMonth).fill(null).map((_,i)=>{
              const d=i+1;
              const isToday=d===today.getDate()&&month===today.getMonth()&&year===today.getFullYear();
              const hasDot=events.some(e=>e.day===d);
              return (
                <div key={d} onClick={()=>{setSelDay(d);setModal(true);}} style={{
                  aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                  borderRadius:7,cursor:"pointer",position:"relative",
                  background:selDay===d?"rgba(99,102,241,0.2)":isToday?"rgba(99,102,241,0.08)":"transparent",
                  border:selDay===d?"1px solid rgba(99,102,241,0.5)":"1px solid transparent",
                  fontSize:"0.82rem",fontWeight:isToday?700:400,
                  color:isToday?"#6366f1":"#94a3b8",
                  transition:"all 0.12s"
                }}>
                  {d}
                  {hasDot&&<div style={{width:4,height:4,borderRadius:"50%",background:"#6366f1",position:"absolute",bottom:3}}/>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Side panel */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card">
            <div className="card-title">Today's Events</div>
            {events.filter(e=>e.day===today.getDate()).length===0&&<p style={{fontSize:"0.8rem",color:"#475569",textAlign:"center",padding:"10px 0"}}>Nothing today</p>}
            {events.filter(e=>e.day===today.getDate()).map(e=>(
              <div key={e.id} style={{display:"flex",gap:9,alignItems:"center",marginBottom:10}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:e.color,flexShrink:0}}/>
                <div>
                  <div style={{fontSize:"0.83rem",fontWeight:500,color:"#f1f5f9"}}>{e.title}</div>
                  <div style={{fontSize:"0.7rem",color:"#475569"}}>{e.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title">Meeting Requests</div>
            {requests.length===0&&<p style={{fontSize:"0.8rem",color:"#475569",textAlign:"center",padding:"10px 0"}}>No requests</p>}
            {requests.map(r=>(
              <div key={r.id} style={{paddingBottom:12,marginBottom:12,borderBottom:"1px solid rgba(148,163,184,0.08)"}}>
                <div style={{fontSize:"0.83rem",fontWeight:600,color:"#f1f5f9",marginBottom:2}}>{r.title}</div>
                <div style={{fontSize:"0.72rem",color:"#475569",marginBottom:8}}>From: {r.from} · {r.date}</div>
                <div style={{display:"flex",gap:7}}>
                  <button className="btn btn-p btn-sm" onClick={()=>handleReq(r.id,true)}>Accept</button>
                  <button className="btn btn-d btn-sm" onClick={()=>handleReq(r.id,false)}>Decline</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modal&&(
        <div className="overlay" onClick={()=>setModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="mh"><span className="mt">Add Event — Day {selDay}</span><button className="mc" onClick={()=>setModal(false)}>✕</button></div>
            <div className="fg"><label className="lbl">Title</label><input className="inp" placeholder="e.g. Investor Call" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
            <div className="fg"><label className="lbl">Time</label><input className="inp" placeholder="09:00 – 10:00" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} /></div>
            <div style={{display:"flex",gap:9,justifyContent:"flex-end",marginTop:4}}>
              <button className="btn btn-s" onClick={()=>setModal(false)}>Cancel</button>
              <button className="btn btn-p" onClick={addEvent}>Save Event</button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

// ═════════════════════════════════════════════════════════════
// PAGE 4 — VIDEO CALL
// ═════════════════════════════════════════════════════════════
function VideoCallPage() {
  const localRef  = useRef(null);
  const screenRef = useRef(null);
  const [active,  setActive]  = useState(false);
  const [audio,   setAudio]   = useState(true);
  const [video,   setVideo]   = useState(true);
  const [sharing, setSharing] = useState(false);
  const [stream,  setStream]  = useState(null);
  const [scrStream,setScrStream]=useState(null);
  const [secs,    setSecs]    = useState(0);
  const [chat,    setChat]    = useState(false);
  const [msgs,    setMsgs]    = useState([{from:"Ahmed",text:"Can everyone hear me?",t:"10:01"},{from:"Sara",text:"Yes! 👍",t:"10:02"}]);
  const [inp,     setInp]     = useState("");
  const timer = useRef(null);

  const fmt = s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const start = async()=>{
    try{
      const s=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
      setStream(s); if(localRef.current) localRef.current.srcObject=s;
    }catch{}
    setActive(true);
    timer.current=setInterval(()=>setSecs(x=>x+1),1000);
  };
  const end=()=>{
    stream?.getTracks().forEach(t=>t.stop());
    scrStream?.getTracks().forEach(t=>t.stop());
    setStream(null);setScrStream(null);setActive(false);setSharing(false);
    clearInterval(timer.current);setSecs(0);
  };
  const toggleAudio=()=>{ stream?.getAudioTracks().forEach(t=>t.enabled=!audio); setAudio(x=>!x); };
  const toggleVideo=()=>{ stream?.getVideoTracks().forEach(t=>t.enabled=!video); setVideo(x=>!x); };
  const toggleShare=async()=>{
    if(sharing){scrStream?.getTracks().forEach(t=>t.stop());setScrStream(null);setSharing(false);}
    else{
      try{
        const s=await navigator.mediaDevices.getDisplayMedia({video:true});
        setScrStream(s); if(screenRef.current) screenRef.current.srcObject=s;
        setSharing(true);
        s.getVideoTracks()[0].onended=()=>{setSharing(false);setScrStream(null);};
      }catch{}
    }
  };
  const send=()=>{ if(!inp.trim()) return; setMsgs(p=>[...p,{from:"You",text:inp,t:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}]); setInp(""); };
  useEffect(()=>()=>{ clearInterval(timer.current); stream?.getTracks().forEach(t=>t.stop()); },[]);

  const PARTS=[{n:"Ahmed Raza",i:"AR",c:"#6366f1"},{n:"Sara Khan",i:"SK",c:"#22d3ee"},{n:"Zain Malik",i:"ZM",c:"#10b981"}];

  return (
    <Shell title="Video Call">
      {!active?(
        <div style={{display:"flex",justifyContent:"center"}}>
          <div className="card" style={{maxWidth:420,width:"100%",textAlign:"center",padding:36}}>
            <div style={{fontSize:"3.5rem",marginBottom:14}}>🎥</div>
            <h3 style={{marginBottom:8}}>Ready to join?</h3>
            <p style={{fontSize:"0.85rem",marginBottom:22}}>Camera and microphone access will be requested.</p>
            <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:24}}>
              {PARTS.map(p=>(
                <div key={p.n} title={p.n} style={{width:40,height:40,borderRadius:"50%",background:p.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.75rem",fontWeight:700,color:"#fff"}}>{p.i}</div>
              ))}
            </div>
            <button className="btn btn-p" style={{width:"100%",padding:11}} onClick={start}>🟢 Join Call</button>
          </div>
        </div>
      ):(
        <div style={{display:"flex",gap:14,height:"calc(100vh - 190px)",minHeight:480}}>
          <div style={{flex:1,display:"flex",flexDirection:"column",gap:10}}>
            <div style={{flex:1,display:"grid",gridTemplateColumns:"1fr 1fr",gridTemplateRows:"1fr 1fr",gap:8}}>
              {/* local */}
              <div style={{position:"relative",background:"#1e293b",borderRadius:10,overflow:"hidden",border:"2px solid #6366f1"}}>
                {stream&&video
                  ?<video ref={localRef} autoPlay muted playsInline style={{width:"100%",height:"100%",objectFit:"cover",transform:"scaleX(-1)"}}/>
                  :<div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:"#273449"}}>
                    <div className="ava" style={{width:56,height:56,fontSize:"1.1rem"}}>ME</div>
                  </div>}
                <div style={{position:"absolute",bottom:6,left:8,fontSize:"0.68rem",background:"rgba(0,0,0,0.6)",color:"#fff",padding:"1px 7px",borderRadius:5}}>You {!audio&&"🔇"}{!video&&"📵"}</div>
              </div>
              {/* remote participants */}
              {PARTS.slice(0,sharing?1:3).map(p=>(
                <div key={p.n} style={{background:"#273449",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid rgba(148,163,184,0.1)"}}>
                  <div style={{textAlign:"center"}}>
                    <div style={{width:50,height:50,borderRadius:"50%",background:p.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",fontWeight:700,color:"#fff",margin:"0 auto 8px"}}>{p.i}</div>
                    <div style={{fontSize:"0.78rem",fontWeight:600}}>{p.n}</div>
                  </div>
                </div>
              ))}
              {sharing&&(
                <div style={{background:"#000",borderRadius:10,overflow:"hidden",border:"2px solid #22d3ee"}}>
                  <video ref={screenRef} autoPlay playsInline style={{width:"100%",height:"100%",objectFit:"contain"}}/>
                </div>
              )}
            </div>
            {/* controls */}
            <div style={{background:"#1e293b",border:"1px solid rgba(148,163,184,0.1)",borderRadius:10,padding:"10px 18px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{fontFamily:"monospace",fontSize:"0.95rem",color:"#6366f1",fontWeight:700,minWidth:52}}>{fmt(secs)}</span>
              <div style={{display:"flex",gap:8}}>
                <button className="btn btn-s" style={{color:audio?"#f1f5f9":"#ef4444",borderColor:audio?"rgba(148,163,184,0.1)":"rgba(239,68,68,0.4)"}} onClick={toggleAudio}>{audio?"🎙 Mute":"🔇 Unmute"}</button>
                <button className="btn btn-s" style={{color:video?"#f1f5f9":"#ef4444",borderColor:video?"rgba(148,163,184,0.1)":"rgba(239,68,68,0.4)"}} onClick={toggleVideo}>{video?"📹 Video":"📵 Off"}</button>
                <button className="btn btn-s" style={{color:sharing?"#22d3ee":"#f1f5f9",borderColor:sharing?"rgba(34,211,238,0.4)":"rgba(148,163,184,0.1)"}} onClick={toggleShare}>{sharing?"⏹ Stop":"🖥 Share"}</button>
                <button className="btn btn-s" style={{borderColor:chat?"rgba(99,102,241,0.4)":"rgba(148,163,184,0.1)"}} onClick={()=>setChat(x=>!x)}>💬 Chat</button>
              </div>
              <button className="btn btn-d" onClick={end}>📵 End</button>
            </div>
          </div>
          {/* chat */}
          {chat&&(
            <div className="card" style={{width:260,display:"flex",flexDirection:"column",padding:0,overflow:"hidden"}}>
              <div style={{padding:"12px 14px",borderBottom:"1px solid rgba(148,163,184,0.1)",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.88rem"}}>💬 Chat</div>
              <div style={{flex:1,overflowY:"auto",padding:10,display:"flex",flexDirection:"column",gap:8}}>
                {msgs.map((m,i)=>(
                  <div key={i} style={{textAlign:m.from==="You"?"right":"left"}}>
                    <div style={{fontSize:"0.68rem",color:"#475569",marginBottom:2}}>{m.from} · {m.t}</div>
                    <div style={{display:"inline-block",maxWidth:"80%",background:m.from==="You"?"#6366f1":"#273449",color:"#fff",padding:"5px 9px",borderRadius:7,fontSize:"0.8rem"}}>{m.text}</div>
                  </div>
                ))}
              </div>
              <div style={{padding:8,borderTop:"1px solid rgba(148,163,184,0.1)",display:"flex",gap:6}}>
                <input className="inp" placeholder="Message..." value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} style={{flex:1,padding:"6px 9px",fontSize:"0.78rem"}}/>
                <button className="btn btn-p btn-sm" onClick={send}>→</button>
              </div>
            </div>
          )}
        </div>
      )}
    </Shell>
  );
}

// ═════════════════════════════════════════════════════════════
// PAGE 5 — DOCUMENTS
// ═════════════════════════════════════════════════════════════
function DocumentChamber() {
  const [docs,setDocs]   = useState([
    {id:"d1",name:"Series A Term Sheet.pdf",  status:"In Review",size:"245 KB",date:"May 1, 2026"},
    {id:"d2",name:"NDA Agreement.pdf",         status:"Signed",   size:"128 KB",date:"Apr 28, 2026"},
    {id:"d3",name:"Product Roadmap Q2.pdf",    status:"Draft",    size:"512 KB",date:"Apr 25, 2026"},
  ]);
  const [filter,setFilter]=useState("All");
  const [sigModal,setSigModal]=useState(false);
  const [sigDoc,setSigDoc]=useState(null);
  const [uploadModal,setUploadModal]=useState(false);
  const [drawing,setDrawing]=useState(false);
  const canvasRef=useRef(null);
  const ctxRef=useRef(null);
  const lastPos=useRef(null);

  const ST={
    "Draft":    {bg:"rgba(245,158,11,0.1)", color:"#f59e0b",border:"rgba(245,158,11,0.25)"},
    "In Review":{bg:"rgba(99,102,241,0.1)", color:"#6366f1",border:"rgba(99,102,241,0.25)"},
    "Signed":   {bg:"rgba(16,185,129,0.1)", color:"#10b981",border:"rgba(16,185,129,0.25)"},
  };

  useEffect(()=>{
    if(sigModal&&canvasRef.current){
      const ctx=canvasRef.current.getContext("2d");
      ctx.fillStyle="#273449"; ctx.fillRect(0,0,460,150);
      ctx.strokeStyle="#f1f5f9"; ctx.lineWidth=2.5; ctx.lineCap="round"; ctx.lineJoin="round";
      ctxRef.current=ctx;
    }
  },[sigModal]);

  const getPos=(e,canvas)=>{
    const r=canvas.getBoundingClientRect();
    const x=(e.touches?e.touches[0].clientX:e.clientX)-r.left;
    const y=(e.touches?e.touches[0].clientY:e.clientY)-r.top;
    return {x:x*(canvas.width/r.width),y:y*(canvas.height/r.height)};
  };
  const onDown =(e)=>{ setDrawing(true); lastPos.current=getPos(e,canvasRef.current); };
  const onMove =(e)=>{
    if(!drawing) return;
    e.preventDefault();
    const pos=getPos(e,canvasRef.current);
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(lastPos.current.x,lastPos.current.y);
    ctxRef.current.lineTo(pos.x,pos.y);
    ctxRef.current.stroke();
    lastPos.current=pos;
  };
  const onUp=()=>setDrawing(false);
  const clearSig=()=>{ const c=canvasRef.current; const ctx=ctxRef.current; if(c&&ctx){ctx.fillStyle="#273449";ctx.fillRect(0,0,c.width,c.height);} };
  const saveSig=()=>{
    setDocs(p=>p.map(d=>d.id===sigDoc?.id?{...d,status:"Signed"}:d));
    setSigModal(false);
  };
  const handleUpload=(e)=>{
    const f=e.target.files[0]; if(!f) return;
    setDocs(p=>[{id:Date.now().toString(),name:f.name,status:"Draft",size:(f.size/1024).toFixed(0)+" KB",date:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})},...p]);
    setUploadModal(false);
  };

  const filtered=filter==="All"?docs:docs.filter(d=>d.status===filter);

  return (
    <Shell title="Documents">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
        <div><h2 style={{marginBottom:4}}>Document Chamber</h2><p style={{fontSize:"0.85rem",color:"#94a3b8"}}>Upload, preview, and e-sign deals & contracts.</p></div>
        <button className="btn btn-p" onClick={()=>setUploadModal(true)}>+ Upload</button>
      </div>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <div style={{display:"flex",gap:6,padding:"12px 16px",borderBottom:"1px solid rgba(148,163,184,0.08)"}}>
          {["All","Draft","In Review","Signed"].map(s=>(
            <button key={s} className="btn btn-sm" style={{background:filter===s?"#6366f1":"#273449",color:filter===s?"#fff":"#94a3b8",border:"1px solid "+(filter===s?"#6366f1":"rgba(148,163,184,0.1)")}} onClick={()=>setFilter(s)}>{s}</button>
          ))}
          <span style={{marginLeft:"auto",fontSize:"0.73rem",color:"#475569",alignSelf:"center"}}>{filtered.length} file(s)</span>
        </div>
        <div style={{overflowX:"auto"}}>
          <table>
            <thead><tr><th>Name</th><th>Status</th><th>Size</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length===0&&<tr><td colSpan={5} style={{textAlign:"center",padding:28,color:"#475569"}}>No documents</td></tr>}
              {filtered.map(doc=>{
                const st=ST[doc.status];
                return(
                  <tr key={doc.id}>
                    <td><div style={{display:"flex",alignItems:"center",gap:9}}><span>📄</span><span style={{fontWeight:500,color:"#f1f5f9",fontSize:"0.85rem"}}>{doc.name}</span></div></td>
                    <td><span style={{padding:"2px 9px",borderRadius:99,fontSize:"0.68rem",fontWeight:600,background:st.bg,color:st.color,border:"1px solid "+st.border}}>{doc.status}</span></td>
                    <td style={{fontSize:"0.78rem"}}>{doc.size}</td>
                    <td style={{fontSize:"0.78rem"}}>{doc.date}</td>
                    <td>
                      <div style={{display:"flex",gap:7,alignItems:"center"}}>
                        <select className="inp" style={{padding:"3px 6px",fontSize:"0.72rem",width:"auto"}} value={doc.status} onChange={e=>setDocs(p=>p.map(d=>d.id===doc.id?{...d,status:e.target.value}:d))}>
                          <option>Draft</option><option>In Review</option><option>Signed</option>
                        </select>
                        {doc.status!=="Signed"&&<button className="btn btn-p btn-sm" onClick={()=>{setSigDoc(doc);setSigModal(true);}}>✍️ Sign</button>}
                        <button className="btn btn-d btn-sm" onClick={()=>setDocs(p=>p.filter(d=>d.id!==doc.id))}>✕</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {uploadModal&&(
        <div className="overlay" onClick={()=>setUploadModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="mh"><span className="mt">Upload Document</span><button className="mc" onClick={()=>setUploadModal(false)}>✕</button></div>
            <label style={{display:"block",border:"2px dashed rgba(148,163,184,0.2)",borderRadius:10,padding:32,textAlign:"center",cursor:"pointer"}}>
              <div style={{fontSize:"2.5rem",marginBottom:10}}>📂</div>
              <p style={{marginBottom:12,fontSize:"0.85rem"}}>Click to browse PDF or DOC files</p>
              <span className="btn btn-s">Browse Files</span>
              <input type="file" accept=".pdf,.doc,.docx" style={{display:"none"}} onChange={handleUpload}/>
            </label>
          </div>
        </div>
      )}

      {sigModal&&(
        <div className="overlay" onClick={()=>setSigModal(false)}>
          <div className="modal" style={{maxWidth:500}} onClick={e=>e.stopPropagation()}>
            <div className="mh"><span className="mt">✍️ E-Signature</span><button className="mc" onClick={()=>setSigModal(false)}>✕</button></div>
            <p style={{fontSize:"0.83rem",marginBottom:12}}>Signing: <strong style={{color:"#f1f5f9"}}>{sigDoc?.name}</strong></p>
            <div style={{border:"1px solid rgba(148,163,184,0.12)",borderRadius:8,overflow:"hidden",marginBottom:12,touchAction:"none"}}>
              <canvas ref={canvasRef} width={460} height={150} style={{display:"block",width:"100%",cursor:"crosshair"}}
                onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
                onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}/>
            </div>
            <p style={{fontSize:"0.72rem",color:"#475569",marginBottom:14}}>Draw your signature above using mouse or touch.</p>
            <div style={{display:"flex",gap:9,justifyContent:"flex-end"}}>
              <button className="btn btn-s" onClick={clearSig}>Clear</button>
              <button className="btn btn-s" onClick={()=>setSigModal(false)}>Cancel</button>
              <button className="btn btn-p" onClick={saveSig}>✅ Save & Sign</button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

// ═════════════════════════════════════════════════════════════
// PAGE 6 — PAYMENTS
// ═════════════════════════════════════════════════════════════
function Payments() {
  const [balance,setBalance]=useState(12200);
  const [txs,setTxs]=useState([
    {id:"t1",type:"Deposit",     amount:5000,  from:"Bank Transfer",  to:"Wallet",       status:"Completed",date:"May 3, 2026"},
    {id:"t2",type:"Deal Funding",amount:-2000, from:"You",            to:"Sara Khan",    status:"Completed",date:"May 2, 2026"},
    {id:"t3",type:"Withdrawal",  amount:-500,  from:"Wallet",         to:"Bank Account", status:"Completed",date:"Apr 30, 2026"},
    {id:"t4",type:"Transfer",    amount:-300,  from:"You",            to:"Zain Malik",   status:"Pending",  date:"Apr 29, 2026"},
  ]);
  const [tab,setTab]=useState("deposit");
  const [amt,setAmt]=useState("");
  const [rcpt,setRcpt]=useState("");
  const [deal,setDeal]=useState("e1");
  const [toast,setToast]=useState(null);

  const ENTS=[{id:"e1",name:"Sara Khan",co:"MediLink AI"},{id:"e2",name:"Zain Malik",co:"GreenChain"},{id:"e3",name:"Ali Hassan",co:"EduBotics"}];
  const TABS={deposit:"💰 Deposit",withdraw:"🏦 Withdraw",transfer:"↗️ Transfer",fund:"🤝 Fund Deal"};
  const STSC={Completed:{c:"#10b981",bg:"rgba(16,185,129,0.1)",b:"rgba(16,185,129,0.25)"},Pending:{c:"#f59e0b",bg:"rgba(245,158,11,0.1)",b:"rgba(245,158,11,0.25)"}};

  const notify=(msg,ok=true)=>{setToast({msg,ok});setTimeout(()=>setToast(null),3000);};

  const submit=()=>{
    const a=parseFloat(amt);
    if(!a||a<=0) return notify("Enter a valid amount",false);
    if(["withdraw","transfer","fund"].includes(tab)&&a>balance) return notify("Insufficient balance",false);
    if(tab==="transfer"&&!rcpt.trim()) return notify("Enter a recipient",false);
    let tx={id:"t"+Date.now(),date:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),status:"Completed"};
    if(tab==="deposit")   {tx={...tx,type:"Deposit",    amount:+a,  from:"Bank Transfer",  to:"Wallet"};     setBalance(b=>b+a);}
    if(tab==="withdraw")  {tx={...tx,type:"Withdrawal", amount:-a,  from:"Wallet",         to:"Bank Account"};setBalance(b=>b-a);}
    if(tab==="transfer")  {tx={...tx,type:"Transfer",   amount:-a,  from:"You",            to:rcpt,status:"Pending"};setBalance(b=>b-a);}
    if(tab==="fund")      {const e=ENTS.find(x=>x.id===deal);tx={...tx,type:"Deal Funding",amount:-a,from:"You",to:e.name};setBalance(b=>b-a);}
    setTxs(p=>[tx,...p]);setAmt("");setRcpt("");notify("Transaction successful ✓");
  };

  return (
    <Shell title="Payments">
      {toast&&<div style={{position:"fixed",top:18,right:18,zIndex:999,padding:"10px 18px",borderRadius:9,background:toast.ok?"rgba(16,185,129,0.18)":"rgba(239,68,68,0.18)",border:"1px solid "+(toast.ok?"rgba(16,185,129,0.35)":"rgba(239,68,68,0.35)"),color:toast.ok?"#10b981":"#ef4444",fontWeight:500,fontSize:"0.85rem"}}>{toast.msg}</div>}

      <div style={{background:"linear-gradient(135deg,rgba(99,102,241,0.18),rgba(34,211,238,0.08))",border:"1px solid rgba(99,102,241,0.25)",borderRadius:16,padding:"24px 28px",marginBottom:20,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontSize:"0.7rem",color:"#475569",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:5}}>Wallet Balance</div>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:"2.6rem",fontWeight:800}}>${balance.toLocaleString("en-US",{minimumFractionDigits:2})}</div>
        </div>
        <span style={{fontSize:"3.5rem",opacity:0.5}}>💳</span>
      </div>

      <div className="grid g2" style={{marginBottom:20,alignItems:"start"}}>
        <div className="card">
          <div style={{display:"flex",gap:5,marginBottom:16,flexWrap:"wrap"}}>
            {Object.entries(TABS).map(([k,v])=>(
              <button key={k} className="btn btn-sm" style={{background:tab===k?"#6366f1":"#273449",color:tab===k?"#fff":"#94a3b8",border:"1px solid "+(tab===k?"#6366f1":"rgba(148,163,184,0.1)")}} onClick={()=>setTab(k)}>{v}</button>
            ))}
          </div>
          <div className="fg">
            <label className="lbl">Amount (USD)</label>
            <div style={{position:"relative"}}>
              <span style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:"#475569",fontWeight:700}}>$</span>
              <input className="inp" type="number" min="1" placeholder="0.00" value={amt} onChange={e=>setAmt(e.target.value)} style={{paddingLeft:26}}/>
            </div>
          </div>
          {tab==="transfer"&&<div className="fg"><label className="lbl">Recipient</label><input className="inp" placeholder="Name or email" value={rcpt} onChange={e=>setRcpt(e.target.value)}/></div>}
          {tab==="fund"&&<div className="fg"><label className="lbl">Select Entrepreneur</label><select className="inp" value={deal} onChange={e=>setDeal(e.target.value)}>{ENTS.map(e=><option key={e.id} value={e.id}>{e.name} — {e.co}</option>)}</select></div>}
          <button className="btn btn-p" style={{width:"100%",marginTop:4}} onClick={submit}>
            {tab==="deposit"?"💰 Deposit":tab==="withdraw"?"🏦 Withdraw":tab==="transfer"?"↗️ Send":"🤝 Fund Deal"}
          </button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {[{l:"Total Deposits",v:"$"+txs.filter(t=>t.amount>0).reduce((s,t)=>s+t.amount,0).toLocaleString(),c:"#10b981"},
            {l:"Total Withdrawn",v:"$"+Math.abs(txs.filter(t=>t.type==="Withdrawal").reduce((s,t)=>s+t.amount,0)).toLocaleString(),c:"#ef4444"},
            {l:"Deals Funded",   v:txs.filter(t=>t.type==="Deal Funding").length,c:"#6366f1"},
            {l:"Pending",        v:txs.filter(t=>t.status==="Pending").length,    c:"#f59e0b"},
          ].map(s=>(
            <div key={s.l} className="card" style={{padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:"0.78rem",color:"#475569"}}>{s.l}</span>
              <span style={{fontFamily:"'Syne',sans-serif",fontWeight:800,color:s.c,fontSize:"1rem"}}>{s.v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <div style={{padding:"12px 18px",borderBottom:"1px solid rgba(148,163,184,0.08)",fontFamily:"'Syne',sans-serif",fontWeight:700}}>Transaction History</div>
        <div style={{overflowX:"auto"}}>
          <table>
            <thead><tr><th>Type</th><th>Amount</th><th>From</th><th>To</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {txs.map(tx=>{
                const st=STSC[tx.status]||STSC.Completed;
                return(
                  <tr key={tx.id}>
                    <td style={{fontWeight:500,color:"#f1f5f9"}}>{tx.type}</td>
                    <td style={{fontWeight:700,color:tx.amount>=0?"#10b981":"#ef4444",fontFamily:"'Syne',sans-serif"}}>
                      {tx.amount>=0?"+":""}{tx.amount>=0?"$"+tx.amount.toLocaleString():"−$"+Math.abs(tx.amount).toLocaleString()}
                    </td>
                    <td>{tx.from}</td><td>{tx.to}</td>
                    <td><span style={{padding:"2px 8px",borderRadius:99,fontSize:"0.67rem",fontWeight:600,background:st.bg,color:st.c,border:"1px solid "+st.b}}>{tx.status}</span></td>
                    <td style={{fontSize:"0.78rem"}}>{tx.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Shell>
  );
}

// ═════════════════════════════════════════════════════════════
// PAGE 7 — SECURITY
// ═════════════════════════════════════════════════════════════
function SecurityPage() {
  const [pw,setPw]=useState({cur:"",nw:"",cf:""});
  const [sh,setSh]=useState({cur:false,nw:false,cf:false});
  const [twoFA,setTwoFA]=useState(true);
  const [toast,setToast]=useState(null);

  const notify=(msg,ok=true)=>{setToast({msg,ok});setTimeout(()=>setToast(null),3000);};

  const strength=(p)=>{
    if(!p) return 0;
    let s=0;
    if(p.length>=8)s++;if(/[A-Z]/.test(p))s++;if(/[0-9]/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;
    return s;
  };
  const sc=strength(pw.nw);
  const scColor=["#ef4444","#f59e0b","#f59e0b","#10b981","#10b981"][sc];
  const scLabel=["Too short","Weak","Fair","Strong","Very Strong"][sc];

  const changePassword=()=>{
    if(!pw.cur) return notify("Enter current password",false);
    if(sc<2)    return notify("New password too weak",false);
    if(pw.nw!==pw.cf) return notify("Passwords don't match",false);
    notify("Password updated ✓"); setPw({cur:"",nw:"",cf:""});
  };

  const SESSIONS=[
    {device:"Chrome on Windows",loc:"Karachi, PK",time:"Now",current:true},
    {device:"Safari on iPhone", loc:"Lahore, PK",  time:"2 days ago",current:false},
  ];

  return (
    <Shell title="Security">
      {toast&&<div style={{position:"fixed",top:18,right:18,zIndex:999,padding:"10px 18px",borderRadius:9,background:toast.ok?"rgba(16,185,129,0.18)":"rgba(239,68,68,0.18)",border:"1px solid "+(toast.ok?"rgba(16,185,129,0.35)":"rgba(239,68,68,0.35)"),color:toast.ok?"#10b981":"#ef4444",fontWeight:500,fontSize:"0.85rem"}}>{toast.msg}</div>}

      <div style={{marginBottom:22}}><h2 style={{marginBottom:4}}>Security Settings</h2><p style={{fontSize:"0.85rem",color:"#94a3b8"}}>Manage password, 2FA, and active sessions.</p></div>
      <div className="grid g2" style={{alignItems:"start"}}>
        <div className="card">
          <div className="card-title">Change Password</div>
          {[["cur","Current Password"],["nw","New Password"],["cf","Confirm New Password"]].map(([k,label])=>(
            <div className="fg" key={k}>
              <label className="lbl">{label}</label>
              <div style={{position:"relative"}}>
                <input className="inp" type={sh[k]?"text":"password"} placeholder={label} value={pw[k]} onChange={e=>setPw({...pw,[k]:e.target.value})} style={{paddingRight:38}}/>
                <button onClick={()=>setSh({...sh,[k]:!sh[k]})} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#475569"}}>{sh[k]?"🙈":"👁"}</button>
              </div>
              {k==="nw"&&pw.nw&&(
                <div style={{marginTop:6}}>
                  <div style={{display:"flex",gap:3,marginBottom:3}}>{[0,1,2,3].map(i=><div key={i} style={{flex:1,height:3,borderRadius:2,background:i<sc?scColor:"#273449",transition:"background 0.2s"}}/>)}</div>
                  <div style={{fontSize:"0.7rem",color:scColor,fontWeight:500}}>{scLabel}</div>
                </div>
              )}
            </div>
          ))}
          <button className="btn btn-p" style={{width:"100%"}} onClick={changePassword}>Update Password</button>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card">
            <div className="card-title">Two-Factor Authentication</div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <div>
                <div style={{fontSize:"0.85rem",fontWeight:600,color:"#f1f5f9",marginBottom:2}}>Authenticator OTP</div>
                <div style={{fontSize:"0.73rem",color:"#475569"}}>6-digit code required on every login</div>
              </div>
              <div onClick={()=>setTwoFA(x=>!x)} style={{width:46,height:25,borderRadius:99,background:twoFA?"#6366f1":"#273449",border:"1px solid rgba(148,163,184,0.15)",position:"relative",cursor:"pointer",transition:"background 0.2s"}}>
                <div style={{position:"absolute",top:3,left:twoFA?23:3,width:17,height:17,borderRadius:"50%",background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.3)"}}/>
              </div>
            </div>
            <div style={{padding:"9px 13px",background:twoFA?"rgba(16,185,129,0.07)":"rgba(239,68,68,0.07)",borderRadius:7,border:"1px solid "+(twoFA?"rgba(16,185,129,0.2)":"rgba(239,68,68,0.2)"),fontSize:"0.78rem",color:twoFA?"#10b981":"#ef4444"}}>
              {twoFA?"✅ 2FA enabled — account is protected":"⚠️ 2FA disabled — account is less secure"}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Active Sessions</div>
            {SESSIONS.map((s,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 0",borderBottom:i<SESSIONS.length-1?"1px solid rgba(148,163,184,0.07)":"none"}}>
                <div>
                  <div style={{fontSize:"0.83rem",fontWeight:600,color:"#f1f5f9",marginBottom:2}}>
                    {s.device} {s.current&&<span style={{marginLeft:6,padding:"1px 7px",borderRadius:99,fontSize:"0.62rem",background:"rgba(16,185,129,0.1)",color:"#10b981",border:"1px solid rgba(16,185,129,0.25)"}}>Current</span>}
                  </div>
                  <div style={{fontSize:"0.71rem",color:"#475569"}}>{s.loc} · {s.time}</div>
                </div>
                {!s.current&&<button className="btn btn-d btn-sm" onClick={()=>notify("Session revoked")}>Revoke</button>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ═════════════════════════════════════════════════════════════
// MAIN APP — Router
// ═════════════════════════════════════════════════════════════
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"           element={<Navigate to="/login" replace />} />
        <Route path="/login"      element={<LoginPage />} />
        <Route path="/dashboard"  element={<Guard><Dashboard /></Guard>} />
        <Route path="/calendar"   element={<Guard><CalendarPage /></Guard>} />
        <Route path="/video"      element={<Guard><VideoCallPage /></Guard>} />
        <Route path="/documents"  element={<Guard><DocumentChamber /></Guard>} />
        <Route path="/payments"   element={<Guard><Payments /></Guard>} />
        <Route path="/security"   element={<Guard><SecurityPage /></Guard>} />
        <Route path="*"           element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}