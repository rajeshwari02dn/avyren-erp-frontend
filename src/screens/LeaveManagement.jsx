import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#a855f7',text:'#f1f5f9',muted:'#64748b'};

const DEMO_REQUESTS=[
  {id:1,name:'Ravi Kumar',dept:'Production',type:'Sick Leave',from:'2026-03-05',to:'2026-03-06',days:2,reason:'Fever and cold',status:'pending',applied:'2026-03-02'},
  {id:2,name:'Priya Mehta',dept:'HR',type:'Casual Leave',from:'2026-03-10',to:'2026-03-10',days:1,reason:'Personal work',status:'pending',applied:'2026-03-02'},
  {id:3,name:'John Doe',dept:'Quality',type:'Annual Leave',from:'2026-03-15',to:'2026-03-19',days:5,reason:'Family vacation',status:'approved',applied:'2026-03-01'},
  {id:4,name:'Sana Sheikh',dept:'Security',type:'Sick Leave',from:'2026-02-28',to:'2026-02-28',days:1,reason:'Doctor appointment',status:'rejected',applied:'2026-02-27'},
];

export default function LeaveManagement({navigate, userRole}){
  const role = userRole || 'Admin';
  const [tab,setTab]=useState(role==='Employee'?'apply':'requests');
  const [requests,setRequests]=useState(DEMO_REQUESTS);
  const [filter,setFilter]=useState('all');
  const [success,setSuccess]=useState('');

  // Apply form state
  const [leaveType,setLeaveType]=useState('');
  const [fromDate,setFromDate]=useState('');
  const [toDate,setToDate]=useState('');
  const [reason,setReason]=useState('');
  const [errors,setErrors]=useState({});

  const leaveTypes=['Sick Leave','Casual Leave','Annual Leave','Maternity Leave','Paternity Leave','Emergency Leave'];

  const calcDays=(f,t)=>{
    if(!f||!t) return 0;
    const diff=(new Date(t)-new Date(f))/(1000*60*60*24)+1;
    return diff>0?diff:0;
  };

  const validateApply=()=>{
    const e={};
    if(!leaveType) e.leaveType='Select leave type';
    if(!fromDate) e.fromDate='Select start date';
    if(!toDate) e.toDate='Select end date';
    if(fromDate&&toDate&&new Date(toDate)<new Date(fromDate)) e.toDate='End date must be after start date';
    if(!reason.trim()) e.reason='Please provide a reason';
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const submitLeave=async()=>{
    if(!validateApply()) return;
    const newReq={id:Date.now(),name:'Admin User',dept:'Admin',type:leaveType,from:fromDate,to:toDate,days:calcDays(fromDate,toDate),reason,status:'pending',applied:new Date().toISOString().split('T')[0]};
    try{
      await fetch('http://localhost:5000/api/leaves',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(newReq)});
    }catch{}
    setRequests(r=>[newReq,...r]);
    setSuccess(`Leave request submitted for ${calcDays(fromDate,toDate)} day(s)!`);
    setLeaveType('');setFromDate('');setToDate('');setReason('');setErrors({});
    setTimeout(()=>setSuccess(''),4000);
  };

  const updateStatus=async(id,status)=>{
    try{
      await fetch(`http://localhost:5000/api/leaves/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});
    }catch{}
    setRequests(r=>r.map(x=>x.id===id?{...x,status}:x));
  };

  const filtered=requests.filter(r=>filter==='all'||r.status===filter);

  const IS={display:'block',width:'100%',padding:'12px 14px',background:'#0f172a',border:'1px solid #1e2d47',borderRadius:10,color:'#f1f5f9',fontSize:14,outline:'none',boxSizing:'border-box',marginTop:4};
  const LS={fontSize:12,fontWeight:700,color:C.muted,marginTop:14,display:'block'};
  const ES={fontSize:11,color:C.red,marginTop:4};

  const statusColor={pending:C.orange,approved:C.green,rejected:C.red};
  const statusBg={pending:'rgba(245,158,11,0.15)',approved:'rgba(16,185,129,0.15)',rejected:'rgba(239,68,68,0.15)'};

  const stats=[
    {label:'Total',val:requests.length,color:C.blue},
    {label:'Pending',val:requests.filter(r=>r.status==='pending').length,color:C.orange},
    {label:'Approved',val:requests.filter(r=>r.status==='approved').length,color:C.green},
    {label:'Rejected',val:requests.filter(r=>r.status==='rejected').length,color:C.red},
  ];

  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:18,fontWeight:800,color:C.text}}>🏖️ Leave Management</div>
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

      {/* Tabs */}
      <div style={{display:'flex',background:'#0f172a',borderRadius:12,padding:4,marginBottom:14,border:`1px solid ${C.border}`}}>
        {[
          ...(role!=='Employee'?[{key:'requests',label:'📋 All Requests'}]:[]),
          {key:'apply',label:'➕ Apply Leave'},
          ...(role==='Employee'?[{key:'myLeaves',label:'📄 My Leaves'}]:[]),
        ].map(t=>(
          <button key={t.key} onClick={()=>setTab(t.key)} style={{flex:1,padding:'9px 4px',border:'none',borderRadius:9,cursor:'pointer',background:tab===t.key?'rgba(59,130,246,0.2)':'transparent',color:tab===t.key?C.blue:C.muted,fontSize:11,fontWeight:700}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Success Message */}
      {success&&(
        <div style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.3)',borderRadius:10,padding:12,marginBottom:12,textAlign:'center',fontSize:13,color:C.green,fontWeight:700}}>
          ✅ {success}
        </div>
      )}

      {/* All Requests Tab */}
      {tab==='requests'&&(
        <div>
          <div style={{display:'flex',gap:6,marginBottom:12,overflowX:'auto',paddingBottom:4}}>
            {['all','pending','approved','rejected'].map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{padding:'5px 12px',borderRadius:20,border:'none',cursor:'pointer',whiteSpace:'nowrap',background:filter===f?C.blue:'rgba(59,130,246,0.1)',color:filter===f?'#fff':C.muted,fontSize:11,fontWeight:700,textTransform:'capitalize'}}>
                {f}
              </button>
            ))}
          </div>
          {filtered.map(r=>(
            <div key={r.id} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                <div>
                  <div style={{fontSize:14,fontWeight:800,color:C.text}}>{r.name}</div>
                  <div style={{fontSize:11,color:C.muted}}>{r.dept} · Applied {r.applied}</div>
                </div>
                <div style={{padding:'3px 10px',borderRadius:12,fontSize:10,fontWeight:700,height:'fit-content',background:statusBg[r.status],color:statusColor[r.status]}}>
                  {r.status}
                </div>
              </div>
              <div style={{background:'#0f172a',borderRadius:8,padding:'8px 10px',marginBottom:8}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:4}}>
                  <span style={{color:C.muted}}>Leave Type</span>
                  <span style={{color:C.text,fontWeight:600}}>{r.type}</span>
                </div>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:4}}>
                  <span style={{color:C.muted}}>Duration</span>
                  <span style={{color:C.text,fontWeight:600}}>{r.from} → {r.to} ({r.days} day{r.days>1?'s':''})</span>
                </div>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:12}}>
                  <span style={{color:C.muted}}>Reason</span>
                  <span style={{color:C.text,fontWeight:600,maxWidth:'60%',textAlign:'right'}}>{r.reason}</span>
                </div>
              </div>
              {r.status==='pending'&&(role==='Admin'||role==='HR')&&(
                <div style={{display:'flex',gap:8}}>
                  <button onClick={()=>updateStatus(r.id,'approved')} style={{flex:1,padding:9,background:'rgba(16,185,129,0.15)',color:C.green,border:'1px solid rgba(16,185,129,0.3)',borderRadius:8,fontSize:12,fontWeight:700,cursor:'pointer'}}>✅ Approve</button>
                  <button onClick={()=>updateStatus(r.id,'rejected')} style={{flex:1,padding:9,background:'rgba(239,68,68,0.15)',color:C.red,border:'1px solid rgba(239,68,68,0.3)',borderRadius:8,fontSize:12,fontWeight:700,cursor:'pointer'}}>❌ Reject</button>
                </div>
              )}
            </div>
          ))}
          {filtered.length===0&&<div style={{textAlign:'center',color:C.muted,padding:40}}>No {filter} requests</div>}
        </div>
      )}

      {/* Apply Leave Tab */}
      {tab==='apply'&&(
        <div>
          <label style={LS}>Leave Type *</label>
          <select style={IS} value={leaveType} onChange={e=>setLeaveType(e.target.value)}>
            <option value="">Select leave type...</option>
            {leaveTypes.map(t=><option key={t} value={t}>{t}</option>)}
          </select>
          {errors.leaveType&&<div style={ES}>⚠ {errors.leaveType}</div>}

          <label style={LS}>Start Date *</label>
          <input style={IS} type="date" value={fromDate} onChange={e=>setFromDate(e.target.value)}/>
          {errors.fromDate&&<div style={ES}>⚠ {errors.fromDate}</div>}

          <label style={LS}>End Date *</label>
          <input style={IS} type="date" value={toDate} onChange={e=>setToDate(e.target.value)}/>
          {errors.toDate&&<div style={ES}>⚠ {errors.toDate}</div>}

          {fromDate&&toDate&&calcDays(fromDate,toDate)>0&&(
            <div style={{background:'rgba(59,130,246,0.08)',border:'1px solid rgba(59,130,246,0.2)',borderRadius:8,padding:'8px 12px',marginTop:8,fontSize:12,color:C.blue,fontWeight:700,textAlign:'center'}}>
              📅 {calcDays(fromDate,toDate)} day(s) of leave
            </div>
          )}

          <label style={LS}>Reason *</label>
          <textarea style={{...IS,minHeight:80,resize:'none'}} placeholder="Please provide reason for leave..." value={reason} onChange={e=>setReason(e.target.value)}/>
          {errors.reason&&<div style={ES}>⚠ {errors.reason}</div>}

          <button onClick={submitLeave} style={{width:'100%',padding:14,background:'linear-gradient(135deg,rgba(59,130,246,0.3),rgba(139,92,246,0.3))',color:C.text,border:'1px solid rgba(59,130,246,0.4)',borderRadius:12,fontSize:15,fontWeight:800,cursor:'pointer',marginTop:20,marginBottom:20}}>
            Submit Leave Request →
          </button>
        </div>
      )}

      {/* My Leaves Tab */}
      {tab==='myLeaves'&&(
        <div>
          {requests.filter(r=>r.name==='Admin User').map(r=>(
            <div key={r.id} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                <div style={{fontSize:13,fontWeight:700,color:C.text}}>{r.type}</div>
                <div style={{padding:'3px 10px',borderRadius:12,fontSize:10,fontWeight:700,background:statusBg[r.status],color:statusColor[r.status]}}>{r.status}</div>
              </div>
              <div style={{fontSize:11,color:C.muted}}>{r.from} → {r.to} · {r.days} day(s)</div>
              <div style={{fontSize:11,color:C.muted,marginTop:4}}>{r.reason}</div>
            </div>
          ))}
          {requests.filter(r=>r.name==='Admin User').length===0&&(
            <div style={{textAlign:'center',color:C.muted,padding:40}}>No leave requests yet</div>
          )}
        </div>
      )}
    </div>
  );
}
