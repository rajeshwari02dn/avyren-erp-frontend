import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate,title,emoji})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>{emoji} {title}</div></div>);
const INIT=[
  {id:1,icon:'👥',title:'New Visitor',    msg:'Ravi Kumar waiting at Gate 1',    time:'2m ago', read:false,type:'visitor' },
  {id:2,icon:'⚙️',title:'Machine Alert', msg:'CNC Machine 3 needs maintenance', time:'15m ago',read:false,type:'alert'  },
  {id:3,icon:'✅',title:'Approval Needed',msg:'Priya Mehta awaits your approval',time:'1h ago', read:false,type:'approval'},
  {id:4,icon:'📋',title:'Attendance',     msg:'38 employees checked in today',   time:'3h ago', read:true, type:'info'   },
  {id:5,icon:'🔔',title:'System Update',  msg:'ERP v5.0 deployed successfully',  time:'1d ago', read:true, type:'info'   },
];
const typeColors={visitor:'#3b82f6',alert:'#ef4444',approval:'#f59e0b',info:'#64748b'};
export default function Notifications({navigate}){
  const [notifs,setNotifs]=useState(INIT);
  const unread=notifs.filter(n=>!n.read).length;
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate} title="Notifications" emoji="🔔"/>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
        {unread>0&&<div style={{fontSize:11,color:C.orange}}>{unread} unread</div>}
        {unread>0&&<button onClick={()=>setNotifs(n=>n.map(x=>({...x,read:true})))} style={{padding:'7px 14px',background:'rgba(59,130,246,0.15)',color:C.blue,border:'1px solid rgba(59,130,246,0.25)',borderRadius:10,fontSize:11,fontWeight:700,cursor:'pointer'}}>Mark all read</button>}
      </div>
      {notifs.map(n=>(
        <div key={n.id} onClick={()=>setNotifs(ns=>ns.map(x=>x.id===n.id?{...x,read:true}:x))} style={{background:n.read?C.card:`linear-gradient(135deg,${C.card},rgba(59,130,246,0.05))`,borderRadius:14,padding:'12px 14px',marginBottom:8,border:`1px solid ${n.read?C.border:C.blue+'44'}`,display:'flex',gap:12,alignItems:'flex-start',cursor:'pointer',opacity:n.read?0.6:1}}>
          <div style={{width:38,height:38,borderRadius:'50%',background:`${typeColors[n.type]||C.blue}22`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0}}>{n.icon}</div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:n.read?500:700,color:C.text}}>{n.title}</div><div style={{fontSize:11,color:C.muted,marginTop:2}}>{n.msg}</div><div style={{fontSize:10,color:'#1e3a5f',marginTop:4}}>{n.time}</div></div>
          {!n.read&&<div style={{width:8,height:8,background:C.blue,borderRadius:'50%',marginTop:4,flexShrink:0}}/>}
        </div>
      ))}
    </div>
  );
}
