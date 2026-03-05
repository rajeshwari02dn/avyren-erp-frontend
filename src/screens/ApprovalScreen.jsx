import { useState } from 'react';
const C={bg:'#F8FAFF',card:'#FFFFFF',border:'#E2E8F0',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#0f172a',muted:'#64748b',shadow:'0 2px 8px rgba(0,0,0,0.06)'};

const INIT=[
  {id:1,name:'Ravi Kumar',company:'Tata Steel',type:'Vendor',purpose:'Material delivery',time:'10:00 AM',host:'Suresh N.',status:'pending'},
  {id:2,name:'Sana Sheikh',company:'BuildCorp',type:'Contractor',purpose:'Site inspection',time:'11:30 AM',host:'Deepa R.',status:'pending'},
  {id:3,name:'Alex Brown',company:'ISO Committee',type:'Auditor',purpose:'Quality audit',time:'02:00 PM',host:'Anjali S.',status:'pending'},
  {id:4,name:'Priya Mehta',company:'AutoCo',type:'Client',purpose:'Product demo',time:'03:00 PM',host:'Kiran M.',status:'approved'},
  {id:5,name:'John Doe',company:'TechCorp',type:'Vendor',purpose:'Equipment service',time:'09:00 AM',host:'Raj P.',status:'rejected'},
];

export default function ApprovalScreen({navigate}){
  const [visitors,setVisitors]=useState(INIT);
  const [filter,setFilter]=useState('all');

  const approve=async(id)=>{
    try{const t=localStorage.getItem('token');await fetch(`http://localhost:5000/api/visitors/approve/${id}`,{method:'PUT',headers:{Authorization:`Bearer ${t}`}});}catch{}
    setVisitors(v=>v.map(x=>x.id===id?{...x,status:'approved'}:x));
  };
  const reject=async(id)=>{
    try{const t=localStorage.getItem('token');await fetch(`http://localhost:5000/api/visitors/reject/${id}`,{method:'PUT',headers:{Authorization:`Bearer ${t}`}});}catch{}
    setVisitors(v=>v.map(x=>x.id===id?{...x,status:'rejected'}:x));
  };

  const shown=visitors.filter(v=>filter==='all'||v.status===filter);
  const pendingCount=visitors.filter(v=>v.status==='pending').length;

  const statusStyle={
    pending:{bg:'#fffbeb',color:'#d97706',border:'#fde68a'},
    approved:{bg:'#ecfdf5',color:'#059669',border:'#a7f3d0'},
    rejected:{bg:'#fef2f2',color:'#dc2626',border:'#fecaca'},
  };

  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'#eff6ff',border:'1px solid #bfdbfe',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div>
          <div style={{fontSize:18,fontWeight:800,color:C.text}}>✅ Approvals</div>
          {pendingCount>0&&<div style={{fontSize:11,color:C.orange}}>{pendingCount} pending approval</div>}
        </div>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,marginBottom:16}}>
        {[
          {label:'Pending',val:visitors.filter(v=>v.status==='pending').length,color:'#d97706',bg:'#fffbeb',border:'#fde68a'},
          {label:'Approved',val:visitors.filter(v=>v.status==='approved').length,color:'#059669',bg:'#ecfdf5',border:'#a7f3d0'},
          {label:'Rejected',val:visitors.filter(v=>v.status==='rejected').length,color:'#dc2626',bg:'#fef2f2',border:'#fecaca'},
        ].map((s,i)=>(
          <div key={i} style={{background:s.bg,borderRadius:12,padding:'12px 8px',border:`1px solid ${s.border}`,textAlign:'center',boxShadow:C.shadow}}>
            <div style={{fontSize:22,fontWeight:800,color:s.color}}>{s.val}</div>
            <div style={{fontSize:10,color:C.muted,marginTop:2,fontWeight:600}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{display:'flex',gap:6,marginBottom:14,overflowX:'auto',paddingBottom:4}}>
        {['all','pending','approved','rejected'].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{padding:'7px 16px',borderRadius:20,border:`1px solid ${filter===f?C.blue:'#E2E8F0'}`,cursor:'pointer',whiteSpace:'nowrap',background:filter===f?C.blue:'#FFFFFF',color:filter===f?'#fff':C.muted,fontSize:12,fontWeight:700,textTransform:'capitalize',boxShadow:filter===f?'0 2px 8px rgba(59,130,246,0.3)':C.shadow}}>
            {f==='all'?'All':f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>

      {/* Visitor Cards */}
      {shown.length===0&&(
        <div style={{textAlign:'center',padding:40,color:C.muted}}>
          <div style={{fontSize:32,marginBottom:8}}>✅</div>
          <div style={{fontSize:14,fontWeight:600}}>No {filter} requests</div>
        </div>
      )}
      {shown.map((v,i)=>(
        <div key={i} style={{background:C.card,borderRadius:16,padding:16,marginBottom:12,border:`1px solid ${C.border}`,boxShadow:C.shadow,borderLeft:`4px solid ${statusStyle[v.status].color}`}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div style={{width:40,height:40,borderRadius:'50%',background:'#eff6ff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,fontWeight:800,color:C.blue,border:'1px solid #bfdbfe'}}>
                {v.name[0]}
              </div>
              <div>
                <div style={{fontSize:14,fontWeight:800,color:C.text}}>{v.name}</div>
                <div style={{fontSize:11,color:C.muted}}>{v.company} · {v.type}</div>
              </div>
            </div>
            <div style={{padding:'4px 10px',borderRadius:20,fontSize:10,fontWeight:700,background:statusStyle[v.status].bg,color:statusStyle[v.status].color,border:`1px solid ${statusStyle[v.status].border}`}}>
              {v.status}
            </div>
          </div>

          <div style={{background:'#F8FAFF',borderRadius:10,padding:'10px 12px',marginBottom:10}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:12}}>
              <span style={{color:C.muted}}>📋 Purpose</span>
              <span style={{color:C.text,fontWeight:600}}>{v.purpose}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:12}}>
              <span style={{color:C.muted}}>🕐 Time</span>
              <span style={{color:C.text,fontWeight:600}}>{v.time}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:12}}>
              <span style={{color:C.muted}}>👤 Host</span>
              <span style={{color:C.text,fontWeight:600}}>{v.host}</span>
            </div>
          </div>

          {v.status==='pending'&&(
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>approve(v.id)} style={{flex:1,padding:'10px 0',background:'#ecfdf5',color:'#059669',border:'1px solid #a7f3d0',borderRadius:10,fontSize:13,fontWeight:700,cursor:'pointer',boxShadow:'0 2px 4px rgba(16,185,129,0.15)'}}>
                ✅ Approve
              </button>
              <button onClick={()=>reject(v.id)} style={{flex:1,padding:'10px 0',background:'#fef2f2',color:'#dc2626',border:'1px solid #fecaca',borderRadius:10,fontSize:13,fontWeight:700,cursor:'pointer',boxShadow:'0 2px 4px rgba(239,68,68,0.15)'}}>
                ❌ Reject
              </button>
            </div>
          )}
          {v.status==='approved'&&(
            <div style={{padding:'8px 12px',background:'#ecfdf5',borderRadius:8,fontSize:12,color:'#059669',fontWeight:700,textAlign:'center'}}>
              ✅ Approved — Visitor may enter
            </div>
          )}
          {v.status==='rejected'&&(
            <div style={{padding:'8px 12px',background:'#fef2f2',borderRadius:8,fontSize:12,color:'#dc2626',fontWeight:700,textAlign:'center'}}>
              ❌ Rejected — Entry denied
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
