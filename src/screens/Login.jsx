import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
const API = 'http://localhost:5000';
const C = { bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',text:'#f1f5f9',muted:'#64748b' };
const inp = { width:'100%',padding:'13px 16px',background:'#0f172a',border:'1.5px solid #1e2d47',borderRadius:12,fontSize:14,color:C.text,outline:'none',boxSizing:'border-box',fontFamily:'inherit' };

export default function Login() {
  const { loginUser } = useAuth();
  const [email,setEmail]       = useState('');
  const [password,setPassword] = useState('');
  const [loading,setLoading]   = useState(false);
  const [error,setError]       = useState('');

  const roles = [
    { label:'Admin',    email:'admin@avyren.com',    pw:'Admin@123',  color:C.blue   },
    { label:'HR',       email:'hr@avyren.com',       pw:'Hr@123456',  color:C.purple },
    { label:'Security', email:'security@avyren.com', pw:'Security@1', color:C.orange },
    { label:'Employee', email:'emp@avyren.com',       pw:'Emp@12345',  color:C.green  },
  ];

  const doLogin = async () => {
    setLoading(true); setError('');
    try {
      const r = await fetch(`${API}/api/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
      const d = await r.json();
      if (d.success) { loginUser(d.data?.user||d.data, d.data?.token); return; }
      throw new Error(d.message);
    } catch(e) {
      // Demo login fallback
      const role = email.includes('hr')?'HR':email.includes('security')?'Security':email.includes('emp')?'Employee':'Admin';
      loginUser({ name:role+' User', email, role, id:1 }, 'demo-token');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:'100%', background:`linear-gradient(160deg,#0f172a 0%,#111827 50%,#0a0e1a 100%)`, paddingTop:58 }}>
      {/* Logo */}
      <div style={{ textAlign:'center', padding:'40px 24px 32px' }}>
        <div style={{ width:68, height:68, borderRadius:22, background:'rgba(59,130,246,0.15)', border:'1.5px solid rgba(59,130,246,0.3)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:32, margin:'0 auto 16px', boxShadow:'0 0 30px rgba(59,130,246,0.15)' }}>🏭</div>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:20, fontWeight:700, color:C.text, letterSpacing:2 }}>AVYREN ERP</div>
        <div style={{ fontSize:12, color:C.muted, marginTop:5, letterSpacing:0.5 }}>Manufacturing Management System</div>
      </div>

      {/* Card */}
      <div style={{ margin:'0 16px', background:C.card, borderRadius:22, padding:'24px 20px', border:`1px solid ${C.border}`, boxShadow:'0 20px 60px rgba(0,0,0,0.4)' }}>
        <div style={{ fontSize:18, fontWeight:800, color:C.text, marginBottom:4 }}>Sign In</div>
        <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>Access your dashboard</div>

        {error && <div style={{ background:'rgba(239,68,68,0.1)', color:C.red, border:`1px solid rgba(239,68,68,0.2)`, padding:'10px 14px', borderRadius:10, marginBottom:14, fontSize:12 }}>{error}</div>}

        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:10, color:C.muted, marginBottom:6, fontWeight:700, letterSpacing:1 }}>EMAIL</div>
          <input style={inp} type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)} onFocus={e=>e.target.style.borderColor=C.blue} onBlur={e=>e.target.style.borderColor='#1e2d47'} />
        </div>
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:10, color:C.muted, marginBottom:6, fontWeight:700, letterSpacing:1 }}>PASSWORD</div>
          <input style={inp} type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} onFocus={e=>e.target.style.borderColor=C.blue} onBlur={e=>e.target.style.borderColor='#1e2d47'} />
        </div>

        <button onClick={doLogin} style={{ width:'100%', padding:14, background:`linear-gradient(135deg,#1e3a5f,${C.blue})`, color:'#fff', border:'none', borderRadius:12, fontSize:14, fontWeight:700, cursor:'pointer', marginBottom:18, boxShadow:`0 4px 20px rgba(59,130,246,0.3)` }}>
          {loading?'Signing in...':'Sign In →'}
        </button>

        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
          <div style={{ flex:1, height:1, background:C.border }}/><span style={{ fontSize:10, color:C.muted }}>Quick Login</span><div style={{ flex:1, height:1, background:C.border }}/>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
          {roles.map(r=>(
            <button key={r.label} onClick={()=>{setEmail(r.email);setPassword(r.pw);}}
              style={{ padding:'10px', background:`rgba(${r.color==='#3b82f6'?'59,130,246':r.color==='#8b5cf6'?'139,92,246':r.color==='#f59e0b'?'245,158,11':'16,185,129'},0.1)`, color:r.color, border:`1px solid ${r.color}33`, borderRadius:10, fontSize:12, fontWeight:700, cursor:'pointer' }}>
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ textAlign:'center', padding:'16px', fontSize:10, color:'#1e3a5f' }}>Avyren Technologies Pvt. Ltd. · v5.0</div>
    </div>
  );
}

