import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
const C={bg:'#F8FAFF',card:'#FFFFFF',border:'#E2E8F0',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#a855f7',text:'#0f172a',muted:'#64748b',shadow:'0 2px 8px rgba(0,0,0,0.08)'};
const ROLE_STATS={Admin:[{icon:'👥',label:'Visitors Today',val:12,sub:'↑ 3 from yesterday',color:'#3b82f6',page:'visitors'},{icon:'⏳',label:'Pending Approvals',val:4,sub:'2 awaiting approval',color:'#f59e0b',page:'approvals'},{icon:'⚙️',label:'Machines',val:14,sub:'3 need service',color:'#a855f7',page:'machines'},{icon:'💰',label:'Payroll Due',val:3,sub:'Pending this month',color:'#10b981',page:'payroll'}],HR:[{icon:'👤',label:'Total Employees',val:42,sub:'5 on leave today',color:'#3b82f6',page:'employees'},{icon:'🏖️',label:'Leave Requests',val:6,sub:'3 pending approval',color:'#f59e0b',page:'leave'},{icon:'📋',label:'Present Today',val:37,sub:'88% attendance',color:'#10b981',page:'attendance'},{icon:'💰',label:'Payroll Pending',val:3,sub:'Process this week',color:'#a855f7',page:'payroll'}],Security:[{icon:'👥',label:'Visitors Today',val:12,sub:'↑ 3 from yesterday',color:'#3b82f6',page:'visitors'},{icon:'✅',label:'Checked In',val:8,sub:'Active on premises',color:'#10b981',page:'visitors'},{icon:'⏳',label:'Pending Entry',val:4,sub:'Awaiting approval',color:'#f59e0b',page:'approvals'},{icon:'🔍',label:'Gate Scans',val:28,sub:'Today total',color:'#a855f7',page:'gate'}],Employee:[{icon:'📋',label:'My Attendance',val:'26/30',sub:'This month',color:'#3b82f6',page:'attendance'},{icon:'🏖️',label:'Leave Balance',val:8,sub:'Days remaining',color:'#10b981',page:'leave'},{icon:'⏳',label:'Pending Leaves',val:1,sub:'Awaiting approval',color:'#f59e0b',page:'leave'},{icon:'💰',label:'Last Salary',val:'₹18K',sub:'February 2026',color:'#a855f7',page:'payroll'}]};
const ROLE_ACTIONS={Admin:[{icon:'➕',label:'Register',page:'pre-register'},{icon:'🔍',label:'Gate Scan',page:'gate'},{icon:'👤',label:'Employees',page:'employees'},{icon:'📊',label:'Reports',page:'reports'},{icon:'🔧',label:'Breakdown',page:'breakdown'},{icon:'🔩',label:'Spare Parts',page:'spareparts'}],HR:[{icon:'👤',label:'Employees',page:'employees'},{icon:'🏖️',label:'Leave Mgmt',page:'leave'},{icon:'💰',label:'Payroll',page:'payroll'},{icon:'📋',label:'Attendance',page:'attendance'},{icon:'📊',label:'Reports',page:'reports'},{icon:'📈',label:'Analytics',page:'analytics'}],Security:[{icon:'🔍',label:'Gate Scan',page:'gate'},{icon:'➕',label:'Register',page:'pre-register'},{icon:'✅',label:'Approvals',page:'approvals'},{icon:'📱',label:'QR Reg',page:'qrregister'},{icon:'👥',label:'Visitors',page:'visitors'},{icon:'🔔',label:'Alerts',page:'notifications'}],Employee:[{icon:'📋',label:'Attendance',page:'attendance'},{icon:'🏖️',label:'Apply Leave',page:'leave'},{icon:'✅',label:'Approvals',page:'approvals'},{icon:'🔔',label:'Alerts',page:'notifications'},{icon:'📴',label:'Offline',page:'offline'},{icon:'⚙️',label:'Settings',page:'settings'}]};
const RECENT_BY_ROLE={Admin:[{name:'Ravi Kumar',detail:'TCS · Visitor',time:'10:32 AM',status:'checked_in',page:'visitors'},{name:'CNC-001',detail:'Breakdown reported',time:'09:15 AM',status:'alert',page:'breakdown'},{name:'Priya Mehta',detail:'Leave approved',time:'08:45 AM',status:'approved',page:'leave'}],HR:[{name:'John Doe',detail:'Annual Leave · 5 days',time:'Today',status:'pending',page:'leave'},{name:'Sana Sheikh',detail:'Sick Leave · 1 day',time:'Yesterday',status:'approved',page:'leave'},{name:'Ravi Kumar',detail:'Present today',time:'09:00 AM',status:'checked_in',page:'attendance'}],Security:[{name:'Ravi Kumar',detail:'TCS Ltd · Check-in',time:'10:32 AM',status:'checked_in',page:'visitors'},{name:'John Doe',detail:'AutoCo · Check-in',time:'09:20 AM',status:'checked_in',page:'visitors'},{name:'Priya Mehta',detail:'ISO Board · Pending',time:'11:00 AM',status:'pending',page:'approvals'}],Employee:[{name:'Leave Request',detail:'Annual Leave · 2 days',time:'Today',status:'pending',page:'leave'},{name:'Attendance',detail:'Present · 8hrs 30mins',time:'Today',status:'checked_in',page:'attendance'},{name:'Payslip',detail:'February 2026 · ₹18,262',time:'Mar 1',status:'approved',page:'payroll'}]};

export default function Dashboard({navigate}){
  const {user}=useAuth();
  const role=user?.role||'Admin';
  const stats=ROLE_STATS[role]||ROLE_STATS.Admin;
  const actions=ROLE_ACTIONS[role]||ROLE_ACTIONS.Admin;
  const recent=RECENT_BY_ROLE[role]||RECENT_BY_ROLE.Admin;
  const greeting=()=>{const h=new Date().getHours();if(h<12)return 'Good Morning';if(h<17)return 'Good Afternoon';return 'Good Evening';};
  const statusColor={checked_in:'#10b981',pending:'#f59e0b',approved:'#3b82f6',alert:'#ef4444'};
  const statusBg={checked_in:'#ecfdf5',pending:'#fffbeb',approved:'#eff6ff',alert:'#fef2f2'};
  return(
    <div style={{padding:14,background:'#F8FAFF',minHeight:'100%'}}>
      <div style={{marginBottom:14}}>
        <div style={{fontSize:16,fontWeight:800,color:'#0f172a'}}>{greeting()} 👋</div>
        <div style={{fontSize:12,color:'#64748b'}}>{user?.name||'User'} · {role}</div>
        <div style={{fontSize:11,color:'#94a3b8',marginTop:2}}>{new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</div>
      </div>
      <div style={{background:role==='Admin'?'#fef2f2':role==='HR'?'#f5f3ff':role==='Security'?'#ecfdf5':'#eff6ff',border:`1px solid ${role==='Admin'?'#fecaca':role==='HR'?'#ddd6fe':role==='Security'?'#a7f3d0':'#bfdbfe'}`,borderRadius:12,padding:'10px 14px',marginBottom:14,display:'flex',alignItems:'center',gap:10}}>
        <div style={{fontSize:20}}>{role==='Admin'?'👑':role==='HR'?'👔':role==='Security'?'🛡️':'👤'}</div>
        <div>
          <div style={{fontSize:12,fontWeight:700,color:'#0f172a'}}>{role} Dashboard</div>
          <div style={{fontSize:11,color:'#64748b'}}>Showing data relevant to your role</div>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
        {stats.map((s,i)=>(
          <div key={i} onClick={()=>navigate&&navigate(s.page)} style={{background:'#FFFFFF',borderRadius:14,padding:14,border:'1px solid #E2E8F0',cursor:'pointer',borderLeft:`3px solid ${s.color}`,boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>
            <div style={{fontSize:22}}>{s.icon}</div>
            <div style={{fontSize:22,fontWeight:800,color:s.color,margin:'4px 0'}}>{s.val}</div>
            <div style={{fontSize:12,fontWeight:700,color:'#0f172a'}}>{s.label}</div>
            <div style={{fontSize:10,color:'#94a3b8'}}>{s.sub}</div>
            <div style={{fontSize:10,color:s.color,marginTop:4}}>Tap to view →</div>
          </div>
        ))}
      </div>
      <div style={{background:'#FFFFFF',borderRadius:14,padding:12,marginBottom:14,border:'1px solid #E2E8F0',boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>
        <div style={{fontSize:11,fontWeight:700,color:'#94a3b8',marginBottom:10,letterSpacing:1}}>QUICK ACTIONS</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8}}>
          {actions.map((a,i)=>(
            <button key={i} onClick={()=>navigate&&navigate(a.page)} style={{padding:'10px 4px',background:'#F8FAFF',border:'1px solid #E2E8F0',borderRadius:10,cursor:'pointer',textAlign:'center'}}>
              <div style={{fontSize:20}}>{a.icon}</div>
              <div style={{fontSize:10,color:'#64748b',marginTop:3,fontWeight:600}}>{a.label}</div>
            </button>
          ))}
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
        <div style={{fontSize:13,fontWeight:700,color:'#0f172a'}}>Recent Activity</div>
        <button onClick={()=>navigate&&navigate('visitors')} style={{fontSize:11,color:'#3b82f6',background:'none',border:'none',cursor:'pointer'}}>View All →</button>
      </div>
      {recent.map((r,i)=>(
        <div key={i} onClick={()=>navigate&&navigate(r.page)} style={{background:'#FFFFFF',borderRadius:12,padding:'12px 14px',marginBottom:8,border:'1px solid #E2E8F0',display:'flex',justifyContent:'space-between',alignItems:'center',cursor:'pointer',boxShadow:'0 1px 4px rgba(0,0,0,0.05)'}}>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:'#0f172a'}}>{r.name}</div>
            <div style={{fontSize:11,color:'#94a3b8'}}>{r.detail} · {r.time}</div>
          </div>
          <div style={{padding:'4px 12px',borderRadius:20,fontSize:10,fontWeight:700,background:statusBg[r.status],color:statusColor[r.status]}}>{r.status}</div>
        </div>
      ))}
    </div>
  );
}