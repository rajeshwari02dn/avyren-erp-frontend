const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate,title,emoji})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>{emoji} {title}</div></div>);
const MACHINES=[
  {name:'CNC Machine 1',   status:'active',      health:92,location:'Floor A',lastService:'15 Jan'},
  {name:'Welding Robot 3', status:'maintenance', health:45,location:'Floor B',lastService:'20 Feb'},
  {name:'Assembly Line 2', status:'active',      health:78,location:'Floor C',lastService:'10 Feb'},
  {name:'Conveyor Belt 5', status:'idle',        health:88,location:'Warehouse',lastService:'5 Feb'},
  {name:'Press Machine 7', status:'active',      health:95,location:'Floor A',lastService:'1 Jan'},
];
const ss={active:{bg:'rgba(16,185,129,0.15)',c:'#10b981',label:'Active'},maintenance:{bg:'rgba(245,158,11,0.15)',c:'#f59e0b',label:'Maintenance'},idle:{bg:'rgba(100,116,139,0.15)',c:'#64748b',label:'Idle'}};
export default function Machines({navigate}){
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate} title="Machines" emoji="⚙️"/>
      <div style={{display:'flex',gap:8,marginBottom:14}}>
        {[['Active','3',C.green,'rgba(16,185,129,0.15)'],['Maintenance','1',C.orange,'rgba(245,158,11,0.15)'],['Idle','1',C.muted,'rgba(100,116,139,0.15)']].map(([l,v,c,bg])=>(
          <div key={l} style={{flex:1,background:bg,borderRadius:12,padding:'12px 8px',textAlign:'center',border:`1px solid ${c}33`}}><div style={{fontSize:22,fontWeight:800,color:c}}>{v}</div><div style={{fontSize:10,color:c,marginTop:2}}>{l}</div></div>
        ))}
      </div>
      {MACHINES.map((m,i)=>(
        <div key={i} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
            <div><div style={{fontWeight:700,fontSize:14,color:C.text}}>{m.name}</div><div style={{fontSize:11,color:C.muted}}>📍 {m.location}</div></div>
            <div style={{padding:'4px 12px',borderRadius:20,fontSize:10,fontWeight:700,background:ss[m.status].bg,color:ss[m.status].c}}>{ss[m.status].label}</div>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:5}}><span style={{color:C.muted}}>Health</span><span style={{fontWeight:700,color:m.health>70?C.green:m.health>40?C.orange:C.red}}>{m.health}%</span></div>
          <div style={{height:6,background:'#1e2d47',borderRadius:3,marginBottom:6}}><div style={{height:'100%',borderRadius:3,width:m.health+'%',background:m.health>70?C.green:m.health>40?C.orange:C.red}}/></div>
          <div style={{fontSize:10,color:C.muted}}>Last service: {m.lastService}</div>
        </div>
      ))}
    </div>
  );
}
