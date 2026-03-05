import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import PreRegister from './screens/PreRegister';
import ApprovalScreen from './screens/ApprovalScreen';
import GateScanner from './screens/GateScanner';
import Employees from './screens/Employees';
import Attendance from './screens/Attendance';
import Visitors from './screens/Visitors';
import Reports from './screens/Reports';
import Machines from './screens/Machines';
import Notifications from './screens/Notifications';
import Settings from './screens/Settings';
import Analytics from './screens/Analytics';
import RolePermissions from './screens/RolePermissions';
import OfflineManager from './screens/OfflineManager';
import QRSelfRegister from './screens/QRSelfRegister';
import Payroll from './screens/Payroll';
import LeaveManagement from './screens/LeaveManagement';
import BreakdownReport from './screens/BreakdownReport';
import SpareParts from './screens/SpareParts';

function IPhoneFrame({ children }) {
  return (
    <div style={{ minHeight:'100vh', width:'100vw', background:'linear-gradient(135deg,#e0e7ff 0%,#f0f4ff 50%,#e8f4fd 100%)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'DM Sans','SF Pro Display',-apple-system,sans-serif", position:'relative', overflow:'hidden' }}>
      <div style={{ width:393, height:852, background:'linear-gradient(180deg,#e8e8ed 0%,#d1d1d6 100%)', borderRadius:56, padding:10, boxShadow:'0 0 0 1px #c7c7cc, 0 0 0 3px #d1d1d6, 0 60px 140px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.8)', position:'relative', zIndex:1, flexShrink:0 }}>
        <div style={{ position:'absolute', left:-3, top:132, width:3, height:34, background:'#c7c7cc', borderRadius:'2px 0 0 2px' }}/>
        <div style={{ position:'absolute', left:-3, top:178, width:3, height:64, background:'#c7c7cc', borderRadius:'2px 0 0 2px' }}/>
        <div style={{ position:'absolute', left:-3, top:254, width:3, height:64, background:'#c7c7cc', borderRadius:'2px 0 0 2px' }}/>
        <div style={{ position:'absolute', right:-3, top:192, width:3, height:94, background:'#c7c7cc', borderRadius:'0 2px 2px 0' }}/>
        <div style={{ width:'100%', height:'100%', background:'#FFFFFF', borderRadius:48, overflow:'hidden', position:'relative' }}>
          <div style={{ position:'absolute', top:12, left:'50%', transform:'translateX(-50%)', width:126, height:37, background:'#1c1c1e', borderRadius:20, zIndex:1000 }}/>
          <div style={{ position:'absolute', top:0, left:0, right:0, height:58, display:'flex', alignItems:'flex-end', justifyContent:'space-between', padding:'0 28px 8px', zIndex:999, pointerEvents:'none' }}>
            <span style={{ fontSize:15, fontWeight:700, color:'#1c1c1e', fontFamily:'Space Mono,monospace' }}>9:41</span>
            <div style={{ display:'flex', gap:5, alignItems:'center', color:'#1c1c1e' }}>
              <span style={{ fontSize:11 }}>●●●</span><span style={{ fontSize:11 }}>WiFi</span><span style={{ fontSize:11 }}>🔋</span>
            </div>
          </div>
          <div style={{ position:'absolute', top:0, left:0, right:0, bottom:0, overflowY:'auto', overflowX:'hidden', background:'#F8FAFF' }}>
            {children}
          </div>
        </div>
      </div>
      <div style={{ position:'fixed', bottom:14, color:'rgba(0,0,0,0.25)', fontSize:11, letterSpacing:3, textTransform:'uppercase', fontFamily:'Space Mono,monospace' }}>Avyren ERP · v5.0</div>
    </div>
  );
}

const allPages = [
  { key:'dashboard',    label:'Dashboard',     icon:'⊞',  roles:['Admin','HR','Security','Employee'] },
  { key:'visitors',     label:'Visitors',      icon:'👥', roles:['Admin','HR','Security'] },
  { key:'pre-register', label:'Pre-Register',  icon:'➕', roles:['Admin','HR','Employee'] },
  { key:'approvals',    label:'Approvals',     icon:'✅', roles:['Admin','HR','Employee'] },
  { key:'gate',         label:'Gate Scanner',  icon:'🔍', roles:['Admin','Security'] },
  { key:'employees',    label:'Employees',     icon:'👤', roles:['Admin','HR'] },
  { key:'attendance',   label:'Attendance',    icon:'📋', roles:['Admin','HR','Employee'] },
  { key:'machines',     label:'Machines',      icon:'⚙️', roles:['Admin','HR'] },
  { key:'reports',      label:'Reports',       icon:'📊', roles:['Admin','HR'] },
  { key:'notifications',label:'Notifications', icon:'🔔', roles:['Admin','HR','Security','Employee'] },
  { key:'settings',     label:'Settings',      icon:'🛠️', roles:['Admin'] },
  { key:'analytics',    label:'Analytics',     icon:'📈', roles:['Admin','HR'] },
  { key:'roles',        label:'Permissions',   icon:'🔐', roles:['Admin'] },
  { key:'offline',      label:'Offline',       icon:'📴', roles:['Admin','HR','Security','Employee'] },
  { key:'payroll',      label:'Payroll',       icon:'💰', roles:['Admin','HR'] },
  { key:'qrregister',   label:'QR Self-Reg',   icon:'📱', roles:['Admin','Security'] },
  { key:'leave',        label:'Leave Mgmt',    icon:'🏖️', roles:['Admin','HR','Employee'] },
  { key:'breakdown',    label:'Breakdown',     icon:'🔧', roles:['Admin','HR','Security'] },
  { key:'spareparts',   label:'Spare Parts',   icon:'🔩', roles:['Admin','HR'] },
];

const bottomTabs = [
  { key:'dashboard',    icon:'⊞',  label:'Home'     },
  { key:'visitors',     icon:'👥', label:'Visitors'  },
  { key:'pre-register', icon:'➕', label:'Register'  },
  { key:'approvals',    icon:'✅', label:'Approvals' },
  { key:'more',         icon:'☰',  label:'More'      },
];

const SECTIONS = [
  { label:'WEEK 1–3', keys:['dashboard','visitors','pre-register','approvals','gate','employees','attendance'], color:'#94a3b8' },
  { label:'WEEK 4',   keys:['machines','reports','notifications','settings'], color:'#3b82f6' },
  { label:'WEEK 5 ✨', keys:['analytics','roles','offline','payroll','qrregister','leave','breakdown','spareparts'], color:'#8b5cf6' },
];

function MobileApp() {
  const { user, logoutUser } = useAuth();
  const [page, setPage] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const role = user?.role || 'Admin';
  const pages = allPages.filter(p => p.roles.includes(role));
  function navigate(key) { setPage(key); setDrawerOpen(false); }

  const pageMap = {
    dashboard:      <Dashboard navigate={navigate} />,
    'pre-register': <PreRegister navigate={navigate} />,
    approvals:      <ApprovalScreen navigate={navigate} />,
    gate:           <GateScanner navigate={navigate} />,
    employees:      <Employees navigate={navigate} />,
    attendance:     <Attendance navigate={navigate} />,
    visitors:       <Visitors navigate={navigate} />,
    machines:       <Machines navigate={navigate} />,
    reports:        <Reports navigate={navigate} />,
    notifications:  <Notifications navigate={navigate} />,
    settings:       <Settings navigate={navigate} />,
    analytics:      <Analytics navigate={navigate} />,
    roles:          <RolePermissions navigate={navigate} />,
    offline:        <OfflineManager navigate={navigate} />,
    payroll:        <Payroll navigate={navigate} />,
    qrregister:     <QRSelfRegister navigate={navigate} />,
    leave:          <LeaveManagement navigate={navigate} userRole={role} />,
    breakdown:      <BreakdownReport navigate={navigate} />,
    spareparts:     <SpareParts navigate={navigate} />,
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFF', position:'relative' }}>
      {/* Top Bar */}
      <div style={{ paddingTop:58, paddingBottom:14, paddingLeft:18, paddingRight:18, background:'#FFFFFF', borderBottom:'1px solid #E2E8F0', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexShrink:0, boxShadow:'0 2px 8px rgba(0,0,0,0.06)' }}>
        <div>
          <div style={{ fontSize:11, color:'#94a3b8', fontFamily:'Space Mono,monospace', letterSpacing:1 }}>🏭 AVYREN ERP</div>
          <div style={{ fontSize:17, fontWeight:800, color:'#0f172a', marginTop:2 }}>{user?.name||'User'}</div>
          <div style={{ display:'inline-block', background:'#eff6ff', color:'#3b82f6', fontSize:10, padding:'2px 10px', borderRadius:20, marginTop:4, border:'1px solid #bfdbfe', fontWeight:700 }}>{role}</div>
        </div>
        <div style={{ display:'flex', gap:10, alignItems:'center' }}>
          <div onClick={()=>navigate('notifications')} style={{ position:'relative', cursor:'pointer', width:36, height:36, background:'#eff6ff', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #bfdbfe' }}>
            <span style={{ fontSize:16 }}>🔔</span>
            <div style={{ position:'absolute', top:-2, right:-2, width:14, height:14, background:'#ef4444', borderRadius:'50%', fontSize:8, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800 }}>3</div>
          </div>
          <div onClick={()=>setDrawerOpen(true)} style={{ width:36, height:36, background:'#f1f5f9', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', border:'1px solid #E2E8F0', color:'#64748b', fontSize:18 }}>☰</div>
        </div>
      </div>

      {/* Page Content */}
      <div style={{ flex:1, overflowY:'auto', overflowX:'hidden' }}>
        {pageMap[page] || <Dashboard navigate={navigate} />}
      </div>

      {/* Bottom Nav */}
      <div style={{ height:62, background:'#FFFFFF', borderTop:'1px solid #E2E8F0', display:'flex', alignItems:'center', flexShrink:0, boxShadow:'0 -2px 8px rgba(0,0,0,0.04)' }}>
        {bottomTabs.map(tab => {
          const isActive = tab.key==='more' ? false : page===tab.key;
          return (
            <div key={tab.key} onClick={()=>tab.key==='more'?setDrawerOpen(true):navigate(tab.key)}
              style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:2, cursor:'pointer', padding:'8px 0', position:'relative' }}>
              <span style={{ fontSize:20 }}>{tab.icon}</span>
              <span style={{ fontSize:9, fontWeight:700, color:isActive?'#3b82f6':'#94a3b8' }}>{tab.label}</span>
              {isActive && <div style={{ position:'absolute', bottom:0, width:24, height:2, background:'#3b82f6', borderRadius:2 }}/>}
              {tab.key==='approvals' && <div style={{ position:'absolute', top:6, left:'58%', width:14, height:14, background:'#f59e0b', borderRadius:'50%', fontSize:8, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800 }}>2</div>}
            </div>
          );
        })}
      </div>

      {/* Drawer */}
      {drawerOpen && (
        <>
          <div onClick={()=>setDrawerOpen(false)} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.3)', zIndex:200 }}/>
          <div style={{ position:'absolute', top:0, right:0, bottom:0, width:'82%', background:'#FFFFFF', borderLeft:'1px solid #E2E8F0', zIndex:300, display:'flex', flexDirection:'column', overflowY:'auto', boxShadow:'-4px 0 20px rgba(0,0,0,0.1)' }}>
            <div style={{ padding:'56px 18px 14px', background:'#F8FAFF', borderBottom:'1px solid #E2E8F0', display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
              <div>
                <div style={{ fontFamily:'Space Mono,monospace', fontSize:13, fontWeight:700, color:'#3b82f6' }}>🏭 AVYREN ERP</div>
                <div style={{ fontSize:10, color:'#94a3b8', marginTop:2 }}>Manufacturing ERP v5.0</div>
              </div>
              <div onClick={()=>setDrawerOpen(false)} style={{ cursor:'pointer', color:'#94a3b8', fontSize:22 }}>✕</div>
            </div>
            <div style={{ flex:1, paddingTop:8, paddingBottom:8 }}>
              {SECTIONS.map(section => {
                const sp = pages.filter(p => section.keys.includes(p.key));
                if (!sp.length) return null;
                return (
                  <div key={section.label}>
                    <div style={{ padding:'12px 18px 4px', fontSize:9, fontWeight:800, color:section.color, letterSpacing:2, textTransform:'uppercase' }}>{section.label}</div>
                    {sp.map(p => (
                      <div key={p.key} onClick={()=>navigate(p.key)}
                        style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 18px', cursor:'pointer', background:page===p.key?'#eff6ff':'transparent', borderLeft:page===p.key?'3px solid #3b82f6':'3px solid transparent', color:page===p.key?'#3b82f6':'#475569', fontSize:14, fontWeight:page===p.key?700:400 }}>
                        <span style={{ fontSize:18, width:24, textAlign:'center' }}>{p.icon}</span>
                        <span style={{ flex:1 }}>{p.label}</span>
                        {p.key==='approvals'     && <span style={{ background:'#fef3c7', color:'#d97706', borderRadius:10, padding:'2px 7px', fontSize:10, fontWeight:800 }}>2</span>}
                        {p.key==='notifications' && <span style={{ background:'#fee2e2', color:'#ef4444', borderRadius:10, padding:'2px 7px', fontSize:10, fontWeight:800 }}>3</span>}
                        {section.label.includes('5') && page!==p.key && <span style={{ background:'#f5f3ff', color:'#8b5cf6', borderRadius:10, padding:'1px 7px', fontSize:10, fontWeight:700 }}>NEW</span>}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
            <div style={{ padding:'14px 18px', borderTop:'1px solid #E2E8F0' }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                <div style={{ width:38, height:38, background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, color:'#3b82f6', fontWeight:800 }}>{(user?.name||'A')[0]}</div>
                <div>
                  <div style={{ fontSize:13, color:'#0f172a', fontWeight:700 }}>{user?.name||user?.email}</div>
                  <div style={{ fontSize:10, color:'#94a3b8', textTransform:'uppercase', letterSpacing:0.5, marginTop:1 }}>{role}</div>
                </div>
              </div>
              <button onClick={logoutUser} style={{ width:'100%', padding:'11px 0', background:'transparent', border:'1px solid #E2E8F0', borderRadius:10, color:'#94a3b8', fontSize:13, fontWeight:600, cursor:'pointer' }}>Sign Out</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <IPhoneFrame>
        <AppInner />
      </IPhoneFrame>
    </AuthProvider>
  );
}

function AppInner() {
  const { user } = useAuth();
  return user ? <MobileApp /> : <Login />;
}
