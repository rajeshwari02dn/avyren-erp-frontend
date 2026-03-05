import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
const DEMO=[
  {id:1,name:'Ravi Kumar', phone:'9876543210',company_name:'Tata Steel',   purpose:'Material delivery',status:'pending'   },
  {id:2,name:'Priya Mehta',phone:'8765432109',company_name:'ISO Board',    purpose:'Quality audit',    status:'approved'  },
  {id:3,name:'John Doe',   phone:'7654321098',company_name:'Toyota Motors',purpose:'Client meeting',   status:'checked_in'},
  {id:4,name:'Sana Sheikh',phone:'6543210987',company_name:'BuildCorp',    purpose:'Construction',     status:'pending'   },
];
export default function Visitors(){
  const [visitors,setVisitors]=useState(DEMO);
  const [filter,setFilter]=useState('all');
  const [search,setSearch]=useState('');
  const approve=id=>setVisitors(v=>v.map(x=>x.id===id?{...x,status:'approved'}:x));
  const reject =id=>setVisitors(v=>v.map(x=>x.id===id?{...x,status:'rejected'}:x));
  const filtered=visitors.filter(v=>filter==='all'||v.status===filter).filter(v=>v.name?.toLowerCase().includes(search.toLowerCase()));
  const ss={approved:{bg:'rgba(16,185,129,0.15)',c:C.green},pending:{bg:'rgba(245,158,11,0.15)',c:C.orange},rejected:{bg:'rgba(239,68,68,0.15)',c:C.red},checked_in:{bg:'rgba(59,130,246,0.15)',c:C.blue},checked_out:{bg:'rgba(100,116,139,0.15)',c:C.muted}};
  return(
    <div style={{padding:'14px',background:C.bg,minHeight:'100%'}}>
      <div style={{fontSize:18,fontWeight:800,color:C.text,marginBottom:12,fontFamily:'Space Mono,monospace'}}>👥 Visitors</div>
      <input style={{width:'100%',padding:'11px 14px',background:'#0f172a',border:`1px solid ${C.border}`,borderRadius:12,fontSize:13,color:C.text,outline:'none',marginBottom:12,boxSizing:'border-box'}} placeholder="🔍 Search visitors..." value={search} onChange={e=>setSearch(e.target.value)}/>
      <div style={{display:'flex',gap:6,marginBottom:14,overflowX:'auto',paddingBottom:4}}>
        {['all','pending','approved','checked_in','rejected'].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{padding:'5px 12px',borderRadius:20,border:'none',cursor:'pointer',background:filter===f?C.blue:'#1e2d47',color:filter===f?'#fff':C.muted,fontSize:10,fontWeight:700,whiteSpace:'nowrap'}}>
            {f.replace('_',' ').toUpperCase()}
          </button>
        ))}
      </div>
      {filtered.map((v,i)=>(
        <div key={i} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
            <div style={{fontWeight:700,fontSize:14,color:C.text}}>{v.name}</div>
            <div style={{padding:'3px 10px',borderRadius:20,fontSize:10,fontWeight:700,background:ss[v.status]?.bg||'#1e2d47',color:ss[v.status]?.c||C.muted}}>{v.status}</div>
          </div>
          <div style={{fontSize:11,color:C.muted,marginBottom:2}}>📱 {v.phone} · 🏢 {v.company_name||'—'}</div>
          <div style={{fontSize:11,color:C.muted,marginBottom:v.status==='pending'?12:0}}>📋 {v.purpose}</div>
          {v.status==='pending'&&(
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>approve(v.id)} style={{flex:1,padding:9,background:'rgba(16,185,129,0.15)',color:C.green,border:`1px solid rgba(16,185,129,0.3)`,borderRadius:10,fontSize:12,fontWeight:700,cursor:'pointer'}}>✅ Approve</button>
              <button onClick={()=>reject(v.id)}  style={{flex:1,padding:9,background:'rgba(239,68,68,0.15)',color:C.red,border:`1px solid rgba(239,68,68,0.3)`,borderRadius:10,fontSize:12,fontWeight:700,cursor:'pointer'}}>❌ Reject</button>
            </div>
          )}
        </div>
      ))}
      {filtered.length===0&&<div style={{textAlign:'center',color:C.muted,padding:40,fontSize:13}}>No visitors found</div>}
    </div>
  );
}
