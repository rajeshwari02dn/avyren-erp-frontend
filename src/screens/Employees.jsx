import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#8b5cf6',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate,title,emoji})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>{emoji} {title}</div></div>);
const DEMO=[
  {id:1,name:'Anjali Sharma',department:'HR',        position:'Manager',   status:'active'  },
  {id:2,name:'Suresh Naik',  department:'Production',position:'Supervisor',status:'active'  },
  {id:3,name:'Deepa Rao',    department:'Security',  position:'Officer',   status:'active'  },
  {id:4,name:'Vikram Singh', department:'Machine',   position:'Technician',status:'active'  },
  {id:5,name:'Meera Patel',  department:'HR',        position:'Executive', status:'on_leave'},
];
const deptColors={HR:'#8b5cf6',Production:'#3b82f6',Security:'#f59e0b',Machine:'#10b981'};
export default function Employees({navigate}){
  const [search,setSearch]=useState('');
  const filtered=DEMO.filter(e=>e.name?.toLowerCase().includes(search.toLowerCase())||e.department?.toLowerCase().includes(search.toLowerCase()));
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate} title="Employees" emoji="👤"/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:14}}>
        {[['Total','38',C.blue],['Active','35',C.green],['On Leave','3',C.orange],['Depts','4',C.purple]].map(([l,v,c])=>(
          <div key={l} style={{background:C.card,borderRadius:12,padding:'11px 14px',border:`1px solid ${C.border}`}}><div style={{fontSize:20,fontWeight:800,color:c}}>{v}</div><div style={{fontSize:10,color:C.muted,marginTop:2}}>{l}</div></div>
        ))}
      </div>
      <input style={{width:'100%',padding:'11px 14px',background:'#0f172a',border:`1px solid ${C.border}`,borderRadius:12,fontSize:13,color:C.text,outline:'none',marginBottom:12,boxSizing:'border-box'}} placeholder="🔍  Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
      {filtered.map((e,i)=>(
        <div key={i} style={{background:C.card,borderRadius:14,padding:'12px 14px',marginBottom:8,border:`1px solid ${C.border}`,display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.25)',display:'flex',alignItems:'center',justifyContent:'center',color:C.blue,fontWeight:800,fontSize:16,flexShrink:0}}>{e.name[0]}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:700,color:C.text}}>{e.name}</div>
            <div style={{fontSize:11,color:C.muted}}>{e.position}</div>
            <div style={{display:'inline-block',background:`${deptColors[e.department]||C.blue}22`,color:deptColors[e.department]||C.blue,fontSize:9,padding:'2px 8px',borderRadius:10,marginTop:3,fontWeight:700}}>{e.department}</div>
          </div>
          <div style={{padding:'3px 9px',borderRadius:20,fontSize:10,fontWeight:700,background:e.status==='active'?'rgba(16,185,129,0.15)':'rgba(245,158,11,0.15)',color:e.status==='active'?C.green:C.orange}}>{e.status==='active'?'Active':'On Leave'}</div>
        </div>
      ))}
    </div>
  );
}
