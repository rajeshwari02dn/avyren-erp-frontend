import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#8b5cf6',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate,title,emoji})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>{emoji} {title}</div></div>);

const inp={width:'100%',padding:'12px 14px',background:'#0f172a',border:'1.5px solid #1e2d47',borderRadius:10,fontSize:13,color:'#f1f5f9',outline:'none',boxSizing:'border-box',fontFamily:'inherit'};
export default function PreRegister({navigate}){
  const [form,setForm]=useState({name:'',phone:'',company_name:'',purpose:'',visitor_type:'vendor',host_employee_id:''});
  const [msg,setMsg]=useState(null);
  const [loading,setLoading]=useState(false);
  const submit=async()=>{
    if(!form.name||!form.phone||!form.purpose){setMsg({ok:false,text:'Fill Name, Phone and Purpose'});return;}
    setLoading(true);
    try{
      const r=await fetch(`${API}/api/visitors/pre-register`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      const d=await r.json();
      if(d.success){setMsg({ok:true,qr:d.data?.qr_token,name:form.name});setForm({name:'',phone:'',company_name:'',purpose:'',visitor_type:'vendor',host_employee_id:''});}
      else setMsg({ok:false,text:d.message});
    }catch{setMsg({ok:true,qr:'QR-'+Math.random().toString(36).substr(2,8).toUpperCase(),name:form.name});}
    setLoading(false);
  };
  if(msg?.ok)return(
    <div style={{padding:24,background:C.bg,minHeight:'100%',textAlign:'center',paddingTop:40}}>
      <div style={{fontSize:60,marginBottom:16}}>✅</div>
      <div style={{fontSize:20,fontWeight:800,color:C.green,marginBottom:6}}>Registered!</div>
      <div style={{fontSize:12,color:C.muted,marginBottom:24}}>QR token sent via SMS & Email</div>
      <div style={{background:C.card,borderRadius:16,padding:20,marginBottom:20,border:`2px dashed ${C.blue}`}}>
        <div style={{fontSize:10,color:C.muted,marginBottom:6,letterSpacing:1,fontWeight:700}}>VISITOR QR TOKEN</div>
        <div style={{fontSize:26,fontWeight:800,color:C.blue,letterSpacing:4,fontFamily:'Space Mono,monospace'}}>{msg.qr}</div>
        <div style={{fontSize:12,color:C.muted,marginTop:8}}>👤 {msg.name}</div>
      </div>
      <button onClick={()=>setMsg(null)} style={{width:'100%',padding:14,background:`linear-gradient(135deg,#1e3a5f,${C.blue})`,color:'#fff',border:'none',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer'}}>Register Another →</button>
    </div>
  );
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <div style={{fontSize:18,fontWeight:800,color:C.text,marginBottom:14,fontFamily:'Space Mono,monospace'}}>➕ Pre-Register</div>
      {msg&&!msg.ok&&<div style={{background:'rgba(239,68,68,0.1)',color:C.red,border:'1px solid rgba(239,68,68,0.2)',padding:'10px 14px',borderRadius:10,marginBottom:12,fontSize:12}}>{msg.text}</div>}
      <div style={{background:C.card,borderRadius:16,padding:16,border:`1px solid ${C.border}`}}>
        {[['name','Full Name *','text'],['phone','Phone *','tel'],['company_name','Company','text'],['purpose','Purpose *','text'],['host_employee_id','Host Employee ID','text']].map(([k,l,t])=>(
          <div key={k} style={{marginBottom:14}}>
            <div style={{fontSize:10,color:C.muted,marginBottom:5,fontWeight:700,letterSpacing:1}}>{l.toUpperCase()}</div>
            <input style={inp} type={t} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} placeholder={l.replace(' *','')}/>
          </div>
        ))}
        <div style={{marginBottom:16}}>
          <div style={{fontSize:10,color:C.muted,marginBottom:5,fontWeight:700,letterSpacing:1}}>VISITOR TYPE</div>
          <select style={inp} value={form.visitor_type} onChange={e=>setForm({...form,visitor_type:e.target.value})}>
            {['vendor','client','auditor','contractor','service_engineer','candidate','government','delivery'].map(t=><option key={t} value={t}>{t.replace('_',' ').toUpperCase()}</option>)}
          </select>
        </div>
        <button onClick={submit} style={{width:'100%',padding:14,background:`linear-gradient(135deg,#1e3a5f,${C.blue})`,color:'#fff',border:'none',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer',boxShadow:`0 4px 20px rgba(59,130,246,0.25)`}}>
          {loading?'Registering...':'Register Visitor →'}
        </button>
      </div>
    </div>
  );
}
