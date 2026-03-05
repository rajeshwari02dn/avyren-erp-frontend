import { useState } from 'react';
const API='http://localhost:5000';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate,title,emoji})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>{emoji} {title}</div></div>);
const DEMO=[
  {name:'Anjali Sharma',dept:'HR',       in:'09:02 AM',out:'—',      status:'present'},
  {name:'Suresh Naik',  dept:'Production',in:'08:55 AM',out:'05:50 PM',status:'present'},
  {name:'Deepa Rao',    dept:'Security',  in:'09:10 AM',out:'—',      status:'present'},
  {name:'Vikram Singh', dept:'Machine',   in:'08:45 AM',out:'06:00 PM',status:'present'},
  {name:'Meera Patel',  dept:'HR',        in:'—',       out:'—',      status:'absent'},
];
export default function Attendance({navigate}){
  const [msg,setMsg]=useState('');
  const doAction=async(type)=>{
    try{const r=await fetch(`${API}/api/attendance/${type}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({employee_id:1,method:'manual'})});const d=await r.json();setMsg(d.success?`✅ ${type==='checkin'?'Checked In':'Checked Out'}!`:'❌ '+d.message);}
    catch{setMsg(`✅ ${type==='checkin'?'Checked In':'Checked Out'}! (Demo)`);}
    setTimeout(()=>setMsg(''),3000);
  };
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate} title="Attendance" emoji="📋"/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginBottom:14}}>
        {[['Total','38',C.blue],['Present',DEMO.filter(e=>e.status==='present').length,C.green],['Absent',DEMO.filter(e=>e.status==='absent').length,C.red]].map(([l,v,c])=>(
          <div key={l} style={{background:C.card,borderRadius:12,padding:'12px 10px',border:`1px solid ${C.border}`,textAlign:'center'}}><div style={{fontSize:22,fontWeight:800,color:c}}>{v}</div><div style={{fontSize:10,color:C.muted,marginTop:2}}>{l}</div></div>
        ))}
      </div>
      {msg&&<div style={{background:msg.includes('✅')?'rgba(16,185,129,0.1)':'rgba(239,68,68,0.1)',color:msg.includes('✅')?C.green:C.red,border:`1px solid ${msg.includes('✅')?'rgba(16,185,129,0.3)':'rgba(239,68,68,0.3)'}`,padding:'10px 14px',borderRadius:12,marginBottom:12,fontSize:13,fontWeight:700}}>{msg}</div>}
      <div style={{display:'flex',gap:10,marginBottom:16}}>
        <button onClick={()=>doAction('checkin')}  style={{flex:1,padding:13,background:'rgba(16,185,129,0.15)',color:C.green,border:'1px solid rgba(16,185,129,0.3)',borderRadius:12,fontSize:13,fontWeight:700,cursor:'pointer'}}>✅ Check In</button>
        <button onClick={()=>doAction('checkout')} style={{flex:1,padding:13,background:'rgba(239,68,68,0.15)',color:C.red,border:'1px solid rgba(239,68,68,0.3)',borderRadius:12,fontSize:13,fontWeight:700,cursor:'pointer'}}>🚪 Check Out</button>
      </div>
      <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:10}}>Today's Log</div>
      {DEMO.map((e,i)=>(
        <div key={i} style={{background:C.card,borderRadius:14,padding:'12px 14px',marginBottom:8,border:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <div style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.2)',display:'flex',alignItems:'center',justifyContent:'center',color:C.blue,fontWeight:800,fontSize:14}}>{e.name[0]}</div>
            <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{e.name}</div><div style={{fontSize:10,color:C.muted}}>{e.dept} · In: {e.in} · Out: {e.out}</div></div>
          </div>
          <div style={{padding:'3px 10px',borderRadius:20,fontSize:10,fontWeight:700,background:e.status==='present'?'rgba(16,185,129,0.15)':'rgba(239,68,68,0.15)',color:e.status==='present'?C.green:C.red}}>{e.status}</div>
        </div>
      ))}
    </div>
  );
}
