import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#a855f7',text:'#f1f5f9',muted:'#64748b'};

const MACHINES=['CNC-001','CNC-002','LATHE-001','DRILL-003','WELD-002','GRIND-001','PRESS-004'];
const BREAKDOWN_TYPES=['Mechanical Failure','Electrical Fault','Hydraulic Issue','Software Error','Overheating','Wear & Tear','Operator Error','Other'];
const DEMO=[
  {id:1,machine:'CNC-001',type:'Mechanical Failure',desc:'Spindle not rotating properly',reported:'2026-03-02 09:15',reportedBy:'Ravi Kumar',status:'open',priority:'high',downtime:120,resolvedAt:null,resolution:''},
  {id:2,machine:'LATHE-001',type:'Electrical Fault',desc:'Control panel not responding',reported:'2026-03-01 14:30',reportedBy:'John Doe',status:'in-progress',priority:'critical',downtime:240,resolvedAt:null,resolution:''},
  {id:3,machine:'DRILL-003',type:'Wear & Tear',desc:'Drill bit needs replacement',reported:'2026-02-28 11:00',reportedBy:'Sana Sheikh',status:'resolved',priority:'low',downtime:45,resolvedAt:'2026-02-28 13:30',resolution:'Replaced drill bit and recalibrated'},
  {id:4,machine:'WELD-002',type:'Overheating',desc:'Machine shutting down due to heat',reported:'2026-03-02 08:00',reportedBy:'Priya Mehta',status:'open',priority:'critical',downtime:180,resolvedAt:null,resolution:''},
];

export default function BreakdownReport({navigate}){
  const [tab,setTab]=useState('list');
  const [breakdowns,setBreakdowns]=useState(DEMO);
  const [filter,setFilter]=useState('all');
  const [selected,setSelected]=useState(null);
  const [resolution,setResolution]=useState('');
  const [success,setSuccess]=useState('');

  // Report form
  const [machine,setMachine]=useState('');
  const [btype,setBtype]=useState('');
  const [desc,setDesc]=useState('');
  const [priority,setPriority]=useState('medium');
  const [reportedBy,setReportedBy]=useState('');
  const [errors,setErrors]=useState({});

  const validate=()=>{
    const e={};
    if(!machine) e.machine='Select machine';
    if(!btype) e.btype='Select breakdown type';
    if(!desc.trim()) e.desc='Describe the issue';
    if(!reportedBy.trim()) e.reportedBy='Enter your name';
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const submitBreakdown=async()=>{
    if(!validate()) return;
    const newB={id:Date.now(),machine,type:btype,desc,reported:new Date().toLocaleString('en-IN'),reportedBy,status:'open',priority,downtime:0,resolvedAt:null,resolution:''};
    try{
      await fetch('http://localhost:5000/api/breakdowns',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(newB)});
    }catch{}
    setBreakdowns(b=>[newB,...b]);
    setSuccess(`Breakdown reported for ${machine}!`);
    setMachine('');setBtype('');setDesc('');setPriority('medium');setReportedBy('');setErrors({});
    setTab('list');
    setTimeout(()=>setSuccess(''),4000);
  };

  const resolveBreakdown=(id)=>{
    if(!resolution.trim()) return;
    setBreakdowns(b=>b.map(x=>x.id===id?{...x,status:'resolved',resolvedAt:new Date().toLocaleString('en-IN'),resolution}:x));
    setSelected(null);setResolution('');
  };

  const updateStatus=(id,status)=>{
    setBreakdowns(b=>b.map(x=>x.id===id?{...x,status}:x));
  };

  const filtered=breakdowns.filter(b=>filter==='all'||b.status===filter);

  const priorityColor={low:C.green,medium:C.blue,high:C.orange,critical:C.red};
  const statusColor={open:C.red,'in-progress':C.orange,resolved:C.green};
  const statusBg={open:'rgba(239,68,68,0.15)','in-progress':'rgba(245,158,11,0.15)',resolved:'rgba(16,185,129,0.15)'};

  const stats=[
    {label:'Total',val:breakdowns.length,color:C.blue},
    {label:'Open',val:breakdowns.filter(b=>b.status==='open').length,color:C.red},
    {label:'In Progress',val:breakdowns.filter(b=>b.status==='in-progress').length,color:C.orange},
    {label:'Resolved',val:breakdowns.filter(b=>b.status==='resolved').length,color:C.green},
  ];

  const IS={display:'block',width:'100%',padding:'12px 14px',background:'#0f172a',border:'1px solid #1e2d47',borderRadius:10,color:'#f1f5f9',fontSize:14,outline:'none',boxSizing:'border-box',marginTop:4};
  const LS={fontSize:12,fontWeight:700,color:C.muted,marginTop:14,display:'block'};
  const ES={fontSize:11,color:C.red,marginTop:4};

  // Resolve modal
  if(selected) return(
    <div style={{padding:16,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>setSelected(null)} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:17,fontWeight:800,color:C.text}}>🔧 Resolve Breakdown</div>
      </div>
      <div style={{background:C.card,borderRadius:14,padding:14,marginBottom:14,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:14,fontWeight:800,color:C.text,marginBottom:4}}>{selected.machine}</div>
        <div style={{fontSize:12,color:C.muted,marginBottom:8}}>{selected.type}</div>
        <div style={{fontSize:12,color:C.text}}>{selected.desc}</div>
      </div>
      <label style={LS}>Resolution Details *</label>
      <textarea style={{...IS,minHeight:100,resize:'none'}} placeholder="Describe what was done to fix the issue..." value={resolution} onChange={e=>setResolution(e.target.value)}/>
      <div style={{display:'flex',gap:8,marginTop:16}}>
        <button onClick={()=>updateStatus(selected.id,'in-progress')} style={{flex:1,padding:12,background:'rgba(245,158,11,0.15)',color:C.orange,border:'1px solid rgba(245,158,11,0.3)',borderRadius:10,fontSize:13,fontWeight:700,cursor:'pointer'}}>⚙️ In Progress</button>
        <button onClick={()=>resolveBreakdown(selected.id)} style={{flex:1,padding:12,background:'rgba(16,185,129,0.15)',color:C.green,border:'1px solid rgba(16,185,129,0.3)',borderRadius:10,fontSize:13,fontWeight:700,cursor:'pointer'}}>✅ Mark Resolved</button>
      </div>
    </div>
  );

  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:18,fontWeight:800,color:C.text}}>🔧 Breakdown Reports</div>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:6,marginBottom:14}}>
        {stats.map((s,i)=>(
          <div key={i} style={{background:C.card,borderRadius:10,padding:'10px 6px',border:`1px solid ${C.border}`,textAlign:'center'}}>
            <div style={{fontSize:18,fontWeight:800,color:s.color}}>{s.val}</div>
            <div style={{fontSize:9,color:C.muted,marginTop:2}}>{s.label}</div>
          </div>
        ))}
      </div>

      {success&&(
        <div style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.3)',borderRadius:10,padding:12,marginBottom:12,textAlign:'center',fontSize:13,color:C.green,fontWeight:700}}>
          ✅ {success}
        </div>
      )}

      {/* Tabs */}
      <div style={{display:'flex',background:'#0f172a',borderRadius:12,padding:4,marginBottom:14,border:`1px solid ${C.border}`}}>
        {[{key:'list',label:'📋 All Reports'},{key:'report',label:'⚠️ Report Breakdown'}].map(t=>(
          <button key={t.key} onClick={()=>setTab(t.key)} style={{flex:1,padding:'9px 4px',border:'none',borderRadius:9,cursor:'pointer',background:tab===t.key?'rgba(239,68,68,0.2)':'transparent',color:tab===t.key?C.red:C.muted,fontSize:11,fontWeight:700}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* List Tab */}
      {tab==='list'&&(
        <div>
          <div style={{display:'flex',gap:6,marginBottom:12,overflowX:'auto',paddingBottom:4}}>
            {['all','open','in-progress','resolved'].map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{padding:'5px 12px',borderRadius:20,border:'none',cursor:'pointer',whiteSpace:'nowrap',background:filter===f?C.red:'rgba(239,68,68,0.1)',color:filter===f?'#fff':C.muted,fontSize:11,fontWeight:700,textTransform:'capitalize'}}>
                {f}
              </button>
            ))}
          </div>
          {filtered.map(b=>(
            <div key={b.id} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                <div>
                  <div style={{fontSize:14,fontWeight:800,color:C.text}}>{b.machine}</div>
                  <div style={{fontSize:11,color:C.muted}}>{b.reported} · {b.reportedBy}</div>
                </div>
                <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:4}}>
                  <div style={{padding:'2px 8px',borderRadius:10,fontSize:10,fontWeight:700,background:statusBg[b.status],color:statusColor[b.status]}}>{b.status}</div>
                  <div style={{padding:'2px 8px',borderRadius:10,fontSize:10,fontWeight:700,background:`rgba(${b.priority==='critical'?'239,68,68':b.priority==='high'?'245,158,11':b.priority==='medium'?'59,130,246':'16,185,129'},0.15)`,color:priorityColor[b.priority]}}>{b.priority}</div>
                </div>
              </div>
              <div style={{background:'#0f172a',borderRadius:8,padding:'8px 10px',marginBottom:8}}>
                <div style={{fontSize:12,color:C.muted,marginBottom:4}}>{b.type}</div>
                <div style={{fontSize:12,color:C.text}}>{b.desc}</div>
                {b.downtime>0&&<div style={{fontSize:11,color:C.orange,marginTop:4}}>⏱ Downtime: {b.downtime} mins</div>}
                {b.status==='resolved'&&b.resolution&&<div style={{fontSize:11,color:C.green,marginTop:4}}>✅ {b.resolution}</div>}
              </div>
              {b.status!=='resolved'&&(
                <button onClick={()=>setSelected(b)} style={{width:'100%',padding:9,background:'rgba(59,130,246,0.15)',color:C.blue,border:'1px solid rgba(59,130,246,0.3)',borderRadius:8,fontSize:12,fontWeight:700,cursor:'pointer'}}>
                  🔧 Update / Resolve
                </button>
              )}
            </div>
          ))}
          {filtered.length===0&&<div style={{textAlign:'center',color:C.muted,padding:40}}>No {filter} breakdowns</div>}
        </div>
      )}

      {/* Report Tab */}
      {tab==='report'&&(
        <div>
          <div style={{background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',borderRadius:12,padding:10,marginBottom:16,fontSize:11,color:C.muted,textAlign:'center'}}>
            Report a machine breakdown immediately to minimize downtime
          </div>
          <label style={LS}>Machine *</label>
          <select style={IS} value={machine} onChange={e=>setMachine(e.target.value)}>
            <option value="">Select machine...</option>
            {MACHINES.map(m=><option key={m} value={m}>{m}</option>)}
          </select>
          {errors.machine&&<div style={ES}>⚠ {errors.machine}</div>}

          <label style={LS}>Breakdown Type *</label>
          <select style={IS} value={btype} onChange={e=>setBtype(e.target.value)}>
            <option value="">Select type...</option>
            {BREAKDOWN_TYPES.map(t=><option key={t} value={t}>{t}</option>)}
          </select>
          {errors.btype&&<div style={ES}>⚠ {errors.btype}</div>}

          <label style={LS}>Priority</label>
          <div style={{display:'flex',gap:8,marginTop:4}}>
            {['low','medium','high','critical'].map(p=>(
              <button key={p} onClick={()=>setPriority(p)} style={{flex:1,padding:'8px 4px',border:`1px solid ${priorityColor[p]}`,borderRadius:8,cursor:'pointer',background:priority===p?`rgba(${p==='critical'?'239,68,68':p==='high'?'245,158,11':p==='medium'?'59,130,246':'16,185,129'},0.2)`:'transparent',color:priorityColor[p],fontSize:10,fontWeight:700,textTransform:'capitalize'}}>
                {p}
              </button>
            ))}
          </div>

          <label style={LS}>Issue Description *</label>
          <textarea style={{...IS,minHeight:80,resize:'none'}} placeholder="Describe the breakdown in detail..." value={desc} onChange={e=>setDesc(e.target.value)}/>
          {errors.desc&&<div style={ES}>⚠ {errors.desc}</div>}

          <label style={LS}>Reported By *</label>
          <input style={IS} placeholder="Your name" value={reportedBy} onChange={e=>setReportedBy(e.target.value)}/>
          {errors.reportedBy&&<div style={ES}>⚠ {errors.reportedBy}</div>}

          <button onClick={submitBreakdown} style={{width:'100%',padding:14,background:'linear-gradient(135deg,rgba(239,68,68,0.3),rgba(245,158,11,0.3))',color:C.text,border:'1px solid rgba(239,68,68,0.4)',borderRadius:12,fontSize:15,fontWeight:800,cursor:'pointer',marginTop:20,marginBottom:20}}>
            ⚠️ Submit Breakdown Report →
          </button>
        </div>
      )}
    </div>
  );
}
