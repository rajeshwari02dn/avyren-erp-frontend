import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>📴 Offline</div></div>);
export default function OfflineManager({navigate}){
  const [cache,setCache]=useState([{key:'Visitors',count:24,size:'12 KB',lastSync:'2 min ago',status:'fresh'},{key:'Employees',count:38,size:'18 KB',lastSync:'5 min ago',status:'fresh'},{key:'Machines',count:5,size:'4 KB',lastSync:'10 min ago',status:'fresh'},{key:'Attendance',count:38,size:'8 KB',lastSync:'1 hr ago',status:'stale'},{key:'Payroll',count:38,size:'22 KB',lastSync:'1 day ago',status:'expired'}]);
  const [syncing,setSyncing]=useState(null);
  const ss={fresh:{bg:'rgba(16,185,129,0.15)',color:C.green,label:'Fresh'},stale:{bg:'rgba(245,158,11,0.15)',color:C.orange,label:'Stale'},expired:{bg:'rgba(239,68,68,0.15)',color:C.red,label:'Expired'}};
  const syncOne=key=>{setSyncing(key);setTimeout(()=>{setCache(c=>c.map(x=>x.key===key?{...x,lastSync:'just now',status:'fresh'}:x));setSyncing(null);},1500);};
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate}/>
      <div style={{background:C.card,borderRadius:14,padding:14,marginBottom:12,border:`1px solid ${C.border}`}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}><span style={{fontSize:13,fontWeight:700,color:C.text}}>Cache Storage</span><span style={{fontSize:13,fontWeight:700,color:C.blue}}>64 KB / 200 KB</span></div>
        <div style={{height:8,background:C.border,borderRadius:4}}><div style={{height:'100%',borderRadius:4,width:'32%',background:`linear-gradient(90deg,${C.blue},#60a5fa)`}}/></div>
      </div>
      <button onClick={()=>cache.forEach((c,i)=>setTimeout(()=>syncOne(c.key),i*400))} style={{width:'100%',padding:13,background:`linear-gradient(135deg,#1e3a5f,${C.blue})`,color:'#fff',border:'none',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer',marginBottom:14}}>🔄 Sync All</button>
      {cache.map((c,i)=>(<div key={i} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div><div style={{fontSize:14,fontWeight:700,color:C.text}}>{c.key}</div><div style={{fontSize:11,color:C.muted}}>{c.count} records · {c.size}</div><div style={{fontSize:10,color:'#334155'}}>Synced: {c.lastSync}</div></div>
        <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:8}}>
          <div style={{padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:700,background:ss[c.status].bg,color:ss[c.status].color}}>{ss[c.status].label}</div>
          <button onClick={()=>syncOne(c.key)} style={{padding:'5px 12px',background:'#1e3a5f',color:C.blue,border:`1px solid ${C.blue}44`,borderRadius:8,fontSize:11,fontWeight:700,cursor:'pointer'}}>{syncing===c.key?'⏳...':'🔄 Sync'}</button>
        </div>
      </div>))}
    </div>
  );
}
