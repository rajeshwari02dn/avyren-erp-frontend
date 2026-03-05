import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#a855f7',text:'#f1f5f9',muted:'#64748b'};

export default function QRSelfRegister({navigate}){
  const [step,setStep]=useState('qr');
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [company,setCompany]=useState('');
  const [purpose,setPurpose]=useState('');
  const [host,setHost]=useState('');
  const [idType,setIdType]=useState('Aadhar Card');
  const [idNumber,setIdNumber]=useState('');
  const [errors,setErrors]=useState({});

  const purposes=['Business Meeting','Material Delivery','Site Inspection','Quality Audit','Interview','Service/Repair','Other'];
  const hosts=['Suresh Kumar (Production)','Deepa Rao (HR)','Anjali Singh (Quality)','Kiran Mehta (Admin)','Raj Patel (Security)'];
  const idTypes=['Aadhar Card','PAN Card','Passport','Driving License','Voter ID'];

  const validate=()=>{
    const e={};
    if(!name.trim()) e.name='Name is required';
    if(!phone.trim()||phone.length<10) e.phone='Valid 10-digit phone required';
    if(!purpose) e.purpose='Purpose is required';
    if(!host) e.host='Select host employee';
    if(!idNumber.trim()) e.idNumber='ID number required';
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const submit=async()=>{
    if(!validate()) return;
    try{
      await fetch('http://localhost:5000/api/visitors/pre-register',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({visitor_name:name,phone,company_name:company,purpose,host_name:host,id_type:idType,id_number:idNumber})
      });
    }catch{}
    setStep('submitted');
  };

  const IS={display:'block',width:'100%',padding:'12px 14px',background:'#0f172a',border:'1px solid #1e2d47',borderRadius:10,color:'#f1f5f9',fontSize:14,outline:'none',boxSizing:'border-box',marginTop:4};
  const LS={fontSize:12,fontWeight:700,color:'#64748b',marginTop:14,display:'block'};
  const ES={fontSize:11,color:'#ef4444',marginTop:4};

  if(step==='submitted') return(
    <div style={{padding:24,background:C.bg,minHeight:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
      <div style={{width:80,height:80,borderRadius:'50%',background:'rgba(16,185,129,0.15)',border:'2px solid rgba(16,185,129,0.4)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:36,marginBottom:20}}>✅</div>
      <div style={{fontSize:20,fontWeight:800,color:C.text,marginBottom:8,textAlign:'center'}}>Request Submitted!</div>
      <div style={{fontSize:13,color:C.muted,textAlign:'center',marginBottom:24,lineHeight:1.6}}>Your visit request has been sent to {host} for approval. Please wait at the reception area.</div>
      <div style={{background:C.card,borderRadius:16,padding:16,width:'100%',border:'1px solid #1e2d47',marginBottom:20}}>
        {[['Name',name],['Phone',phone],['Company',company||'—'],['Purpose',purpose],['Host',host],['ID',idNumber]].map(([k,v])=>(
          <div key={k} style={{display:'flex',justifyContent:'space-between',marginBottom:8,fontSize:12}}>
            <span style={{color:C.muted}}>{k}</span>
            <span style={{color:C.text,fontWeight:600}}>{v}</span>
          </div>
        ))}
      </div>
      <button onClick={()=>{setStep('qr');setName('');setPhone('');setCompany('');setPurpose('');setHost('');setIdNumber('');}}
        style={{width:'100%',padding:13,background:'rgba(59,130,246,0.15)',color:C.blue,border:'1px solid rgba(59,130,246,0.3)',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer'}}>
        Register Another Visitor
      </button>
    </div>
  );

  if(step==='qr') return(
    <div style={{padding:20,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:18,fontWeight:800,color:C.text}}>📱 Visitor Self-Registration</div>
      </div>
      <div style={{background:C.card,borderRadius:16,padding:20,marginBottom:16,border:'1px solid #1e2d47',textAlign:'center'}}>
        <div style={{fontSize:12,color:C.muted,marginBottom:16}}>Display this QR at gate. Visitors scan to register themselves.</div>
        <div style={{width:160,height:160,margin:'0 auto 16px',background:'#fff',borderRadius:12,padding:10,display:'flex',alignItems:'center',justifyContent:'center'}}>
          <svg width="140" height="140" viewBox="0 0 140 140">
            <rect width="140" height="140" fill="white"/>
            <rect x="4" y="4" width="40" height="40" rx="3" fill="#0a0e1a"/>
            <rect x="9" y="9" width="30" height="30" rx="1" fill="white"/>
            <rect x="14" y="14" width="20" height="20" fill="#0a0e1a"/>
            <rect x="96" y="4" width="40" height="40" rx="3" fill="#0a0e1a"/>
            <rect x="101" y="9" width="30" height="30" rx="1" fill="white"/>
            <rect x="106" y="14" width="20" height="20" fill="#0a0e1a"/>
            <rect x="4" y="96" width="40" height="40" rx="3" fill="#0a0e1a"/>
            <rect x="9" y="101" width="30" height="30" rx="1" fill="white"/>
            <rect x="14" y="106" width="20" height="20" fill="#0a0e1a"/>
            <rect x="50" y="50" width="6" height="6" fill="#0a0e1a"/>
            <rect x="62" y="50" width="6" height="6" fill="#0a0e1a"/>
            <rect x="74" y="50" width="6" height="6" fill="#0a0e1a"/>
            <rect x="86" y="58" width="6" height="6" fill="#0a0e1a"/>
            <rect x="50" y="66" width="6" height="6" fill="#0a0e1a"/>
            <rect x="74" y="66" width="6" height="6" fill="#0a0e1a"/>
            <rect x="58" y="74" width="6" height="6" fill="#0a0e1a"/>
            <rect x="82" y="74" width="6" height="6" fill="#0a0e1a"/>
            <rect x="50" y="82" width="6" height="6" fill="#0a0e1a"/>
            <rect x="66" y="82" width="6" height="6" fill="#0a0e1a"/>
            <rect x="86" y="90" width="6" height="6" fill="#0a0e1a"/>
          </svg>
        </div>
        <button onClick={()=>setStep('form')} style={{width:'100%',padding:13,background:'rgba(59,130,246,0.2)',color:C.blue,border:'1px solid rgba(59,130,246,0.3)',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer'}}>
          📝 Fill Registration Form
        </button>
      </div>
      <div style={{background:C.card,borderRadius:14,padding:14,border:'1px solid #1e2d47'}}>
        <div style={{fontSize:11,fontWeight:700,color:C.muted,marginBottom:10}}>HOW IT WORKS</div>
        {['Security shows QR at gate','Visitor scans with phone','Visitor fills this form','Host approves request','Security allows entry'].map((t,i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
            <div style={{width:22,height:22,borderRadius:'50%',background:'rgba(59,130,246,0.15)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:700,color:C.blue,flexShrink:0}}>{i+1}</div>
            <div style={{fontSize:12,color:C.muted}}>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );

  return(
    <div style={{padding:16,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>setStep('qr')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:17,fontWeight:800,color:C.text}}>📝 Visitor Registration Form</div>
      </div>
      <label style={LS}>Full Name *</label>
      <input style={IS} placeholder="Enter your full name" value={name} onChange={e=>setName(e.target.value)}/>
      {errors.name&&<div style={ES}>⚠ {errors.name}</div>}
      <label style={LS}>Phone Number *</label>
      <input style={IS} placeholder="10-digit mobile number" value={phone} onChange={e=>setPhone(e.target.value)} type="tel"/>
      {errors.phone&&<div style={ES}>⚠ {errors.phone}</div>}
      <label style={LS}>Company / Organization</label>
      <input style={IS} placeholder="Your company name (optional)" value={company} onChange={e=>setCompany(e.target.value)}/>
      <label style={LS}>Purpose of Visit *</label>
      <select style={IS} value={purpose} onChange={e=>setPurpose(e.target.value)}>
        <option value="">Select purpose...</option>
        {purposes.map(p=><option key={p} value={p}>{p}</option>)}
      </select>
      {errors.purpose&&<div style={ES}>⚠ {errors.purpose}</div>}
      <label style={LS}>Host Employee *</label>
      <select style={IS} value={host} onChange={e=>setHost(e.target.value)}>
        <option value="">Select who you are meeting...</option>
        {hosts.map(h=><option key={h} value={h}>{h}</option>)}
      </select>
      {errors.host&&<div style={ES}>⚠ {errors.host}</div>}
      <label style={LS}>ID Proof Type *</label>
      <select style={IS} value={idType} onChange={e=>setIdType(e.target.value)}>
        {idTypes.map(t=><option key={t} value={t}>{t}</option>)}
      </select>
      <label style={LS}>ID Number *</label>
      <input style={IS} placeholder="Enter your ID number" value={idNumber} onChange={e=>setIdNumber(e.target.value)}/>
      {errors.idNumber&&<div style={ES}>⚠ {errors.idNumber}</div>}
      <button onClick={submit} style={{width:'100%',padding:14,background:'linear-gradient(135deg,rgba(59,130,246,0.3),rgba(16,185,129,0.3))',color:C.text,border:'1px solid rgba(59,130,246,0.4)',borderRadius:12,fontSize:15,fontWeight:800,cursor:'pointer',marginTop:20,marginBottom:20}}>
        Submit Registration →
      </button>
    </div>
  );
}