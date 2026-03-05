import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b'};
export default function Settings(){
  const {user,logoutUser}=useAuth();
  const [notif,setNotif]=useState(true);
  const [offline,setOffline]=useState(true);
  const [biometric,setBiometric]=useState(false);
  const Toggle=({value,onChange})=>(
    <div onClick={()=>onChange(!value)} style={{width:44,height:24,borderRadius:12,background:value?C.blue:C.border,position:'relative',cursor:'pointer',transition:'background 0.2s',flexShrink:0}}>
      <div style={{position:'absolute',top:3,left:value?22:3,width:18,height:18,background:'#fff',borderRadius:'50%',transition:'left 0.2s',boxShadow:'0 1px 3px rgba(0,0,0,0.3)'}}/>
    </div>
  );
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <div style={{fontSize:18,fontWeight:800,color:C.text,marginBottom:16,fontFamily:'Space Mono,monospace'}}>🛠️ Settings</div>
      {/* Profile */}
      <div style={{background:'linear-gradient(135deg,#1e3a5f,#111827)',borderRadius:16,padding:16,marginBottom:14,border:'1px solid rgba(59,130,246,0.2)'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:52,height:52,borderRadius:'50%',background:'rgba(59,130,246,0.2)',border:'2px solid rgba(59,130,246,0.4)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,color:C.blue,fontWeight:800}}>{(user?.name||'A')[0]}</div>
          <div>
            <div style={{fontSize:16,fontWeight:800,color:C.text}}>{user?.name||'Admin User'}</div>
            <div style={{fontSize:12,color:C.muted}}>{user?.email||'admin@avyren.com'}</div>
            <div style={{display:'inline-block',background:'rgba(59,130,246,0.15)',color:C.blue,fontSize:10,padding:'2px 10px',borderRadius:10,marginTop:4,fontWeight:700}}>{user?.role||'Admin'}</div>
          </div>
        </div>
      </div>
      {/* Toggles */}
      <div style={{background:C.card,borderRadius:16,padding:4,marginBottom:14,border:`1px solid ${C.border}`}}>
        {[['🔔 Push Notifications','Get real-time alerts',notif,setNotif],['📴 Offline Mode','Cache data locally',offline,setOffline],['🔐 Biometric Login','Use fingerprint',biometric,setBiometric]].map(([l,sub,v,fn])=>(
          <div key={l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 14px',borderBottom:`1px solid ${C.border}`}}>
            <div><div style={{fontSize:13,fontWeight:600,color:C.text}}>{l}</div><div style={{fontSize:11,color:C.muted}}>{sub}</div></div>
            <Toggle value={v} onChange={fn}/>
          </div>
        ))}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 14px'}}>
          <div><div style={{fontSize:13,fontWeight:600,color:C.text}}>🌙 Dark Mode</div><div style={{fontSize:11,color:C.muted}}>Always on</div></div>
          <div style={{fontSize:11,color:C.muted}}>Always</div>
        </div>
      </div>
      {/* App Info */}
      <div style={{background:C.card,borderRadius:16,padding:14,marginBottom:14,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:12,fontWeight:700,color:C.text,marginBottom:10,letterSpacing:0.5}}>APP INFO</div>
        {[['Version','v5.0 — Week 5'],['Build','2026.02.28'],['Modules','15 screens'],['Status',navigator.onLine?'🟢 Online':'🔴 Offline'],['Company','Avyren Technologies']].map(([k,v])=>(
          <div key={k} style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:8}}>
            <span style={{color:C.muted}}>{k}</span><span style={{fontWeight:600,color:C.text}}>{v}</span>
          </div>
        ))}
      </div>
      <button onClick={logoutUser} style={{width:'100%',padding:14,background:'rgba(239,68,68,0.1)',color:C.red,border:'1px solid rgba(239,68,68,0.2)',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer'}}>Sign Out</button>
    </div>
  );
}
