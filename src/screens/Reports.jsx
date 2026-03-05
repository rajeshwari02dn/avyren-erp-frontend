const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#8b5cf6',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate,title,emoji})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>{emoji} {title}</div></div>);
export default function Reports({navigate}){
  const week=[40,65,45,80,55,70,85];const max=Math.max(...week);
  const types=[{l:'Vendor',v:45,c:C.blue},{l:'Client',v:30,c:C.purple},{l:'Contractor',v:15,c:C.green},{l:'Auditor',v:7,c:C.orange},{l:'Other',v:3,c:C.muted}];
  const total=types.reduce((a,b)=>a+b.v,0);
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate} title="Reports" emoji="📊"/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:14}}>
        {[['This Week','335',C.blue],['Avg/Day','47.8',C.green],['Approval','94%',C.purple],['Peak Day','Thu',C.orange]].map(([l,v,c])=>(
          <div key={l} style={{background:C.card,borderRadius:14,padding:'14px 16px',border:`1px solid ${C.border}`}}><div style={{fontSize:22,fontWeight:800,color:c}}>{v}</div><div style={{fontSize:11,color:C.muted,marginTop:3}}>{l}</div></div>
        ))}
      </div>
      <div style={{background:C.card,borderRadius:16,padding:14,marginBottom:14,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:12}}>Weekly Visitors</div>
        <div style={{display:'flex',gap:6,alignItems:'flex-end',height:90}}>
          {week.map((h,i)=>(
            <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:3}}>
              <div style={{fontSize:8,color:C.muted}}>{h}</div>
              <div style={{width:'100%',height:(h/max)*75,background:i===3?C.blue:`${C.blue}33`,borderRadius:'3px 3px 0 0'}}/>
              <div style={{fontSize:8,color:C.muted}}>{'SMTWTFS'[i]}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{background:C.card,borderRadius:16,padding:14,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:12}}>Visitor Breakdown</div>
        {types.map(t=>(
          <div key={t.l} style={{marginBottom:12}}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:5}}><span style={{color:C.text}}>{t.l}</span><span style={{fontWeight:700,color:t.c}}>{t.v} ({Math.round(t.v/total*100)}%)</span></div>
            <div style={{height:6,background:C.border,borderRadius:3}}><div style={{height:'100%',borderRadius:3,width:(t.v/total*100)+'%',background:t.c}}/></div>
          </div>
        ))}
      </div>
    </div>
  );
}
