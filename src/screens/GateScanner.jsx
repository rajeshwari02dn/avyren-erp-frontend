import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
export default function GateScanner({navigate}){
  const [mode,setMode]=useState('checkin');
  const [qr,setQr]=useState('');
  const [result,setResult]=useState(null);
  const [loading,setLoading]=useState(false);
  const [log,setLog]=useState([
    {time:'10:32 AM',name:'Ravi Kumar',action:'Check-in',gate:'Gate 1'},
    {time:'10:45 AM',name:'Priya Mehta',action:'Check-in',gate:'Gate 2'},
    {time:'11:20 AM',name:'John Doe',action:'Check-out',gate:'Gate 1'},
  ]);
  const scan=async()=>{
    if(!qr)return;setLoading(true);
    try{
      setResult({ok:true,msg:'Demo: '+(mode==='checkin'?'Checked In!':'Checked Out!')});
      setLog(l=>[{time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}),name:'Demo Visitor',action:mode==='checkin'?'Check-in':'Check-out',gate:'Gate 1'},...l.slice(0,9)]);
    }catch{}
    setLoading(false);setTimeout(()=>{setResult(null);setQr('');},3000);
  };
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:18,fontWeight:800,color:C.text}}>🔍 Gate Scanner</div>
      </div>
      <div style={{display:'flex',background:'#0f172a',borderRadius:12,padding:4,marginBottom:14,border:`1px solid ${C.border}`}}>
        {['checkin','checkout'].map(m=>(
          <button key={m} onClick={()=>setMode(m)} style={{flex:1,padding:10,border:'none',borderRadius:9,cursor:'pointer',background:mode===m?(m==='checkin'?'rgba(16,185,129,0.2)':'rgba(239,68,68,0.2)'):'transparent',color:mode===m?(m==='checkin'?C.green:C.red):C.muted,fontSize:13,fontWeight:700}}>
            {m==='checkin'?'✅ Check In':'🚪 Check Out'}
          </button>
        ))}
      </div>
      <div style={{background:C.card,borderRadius:16,padding:16,marginBottom:14,border:`1px solid ${C.border}`,textAlign:'center'}}>
        <div style={{width:120,height:120,border:`2px dashed ${mode==='checkin'?C.green:C.red}`,borderRadius:12,margin:'0 auto 14px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:6}}>
          <div style={{fontSize:32}}>📷</div>
          <div style={{fontSize:10,color:C.muted}}>Point at QR</div>
        </div>
        <input style={{width:'100%',padding:'12px',background:'#0f172a',border:`1px solid ${C.border}`,borderRadius:10,fontSize:14,color:C.text,outline:'none',textAlign:'center',fontWeight:700,boxSizing:'border-box',marginBottom:10}} placeholder="ENTER QR TOKEN" value={qr} onChange={e=>setQr(e.target.value.toUpperCase())}/>
        <button onClick={scan} style={{width:'100%',padding:13,background:mode==='checkin'?'rgba(16,185,129,0.2)':'rgba(239,68,68,0.2)',color:mode==='checkin'?C.green:C.red,border:`1px solid ${mode==='checkin'?'rgba(16,185,129,0.3)':'rgba(239,68,68,0.3)'}`,borderRadius:10,fontSize:14,fontWeight:700,cursor:'pointer'}}>
          {loading?'Processing...':(mode==='checkin'?'✅ Check In':'🚪 Check Out')}
        </button>
        {result&&<div style={{marginTop:12,padding:12,borderRadius:10,background:result.ok?'rgba(16,185,129,0.1)':'rgba(239,68,68,0.1)',color:result.ok?C.green:C.red,fontWeight:700}}>{result.ok?'✅':'❌'} {result.msg}</div>}
      </div>
      <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:10}}>Recent Activity</div>
      {log.map((l,i)=>(
        <div key={i} style={{background:C.card,borderRadius:12,padding:'11px 14px',marginBottom:8,border:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{l.name}</div><div style={{fontSize:10,color:C.muted}}>{l.gate} · {l.time}</div></div>
          <div style={{padding:'3px 10px',borderRadius:20,fontSize:10,fontWeight:700,background:l.action==='Check-in'?'rgba(16,185,129,0.15)':'rgba(245,158,11,0.15)',color:l.action==='Check-in'?C.green:C.orange}}>{l.action}</div>
        </div>
      ))}
    </div>
  );
}