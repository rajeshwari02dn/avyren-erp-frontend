import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#a855f7',text:'#f1f5f9',muted:'#64748b'};

const DEMO=[
  {id:1,name:'Spindle Bearing',code:'SB-001',machine:'CNC-001',stock:3,minStock:5,unit:'pcs',supplier:'SKF India',lastOrder:'2026-02-15',price:1200},
  {id:2,name:'Hydraulic Seal Kit',code:'HS-002',machine:'PRESS-004',stock:8,minStock:4,unit:'kits',supplier:'Parker India',lastOrder:'2026-02-20',price:850},
  {id:3,name:'Drill Bit Set',code:'DB-003',machine:'DRILL-003',stock:2,minStock:6,unit:'sets',supplier:'Sandvik',lastOrder:'2026-01-30',price:2500},
  {id:4,name:'Motor Belt',code:'MB-004',machine:'LATHE-001',stock:12,minStock:4,unit:'pcs',supplier:'Gates India',lastOrder:'2026-02-10',price:450},
  {id:5,name:'Control Board',code:'CB-005',machine:'CNC-002',stock:1,minStock:2,unit:'pcs',supplier:'Siemens',lastOrder:'2026-01-15',price:15000},
  {id:6,name:'Coolant Filter',code:'CF-006',machine:'GRIND-001',stock:6,minStock:3,unit:'pcs',supplier:'Mann Filter',lastOrder:'2026-02-25',price:380},
  {id:7,name:'Welding Electrode',code:'WE-007',machine:'WELD-002',stock:0,minStock:10,unit:'kg',supplier:'ESAB India',lastOrder:'2026-02-01',price:320},
];

export default function SpareParts({navigate}){
  const [parts,setParts]=useState(DEMO);
  const [tab,setTab]=useState('inventory');
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState('all');
  const [success,setSuccess]=useState('');

  // Add part form
  const [pname,setPname]=useState('');
  const [pcode,setPcode]=useState('');
  const [pmachine,setPmachine]=useState('');
  const [pstock,setPstock]=useState('');
  const [pmin,setPmin]=useState('');
  const [punit,setPunit]=useState('pcs');
  const [psupplier,setPsupplier]=useState('');
  const [pprice,setPprice]=useState('');
  const [errors,setErrors]=useState({});

  const validate=()=>{
    const e={};
    if(!pname.trim()) e.pname='Part name required';
    if(!pcode.trim()) e.pcode='Part code required';
    if(!pmachine.trim()) e.pmachine='Machine required';
    if(!pstock||isNaN(pstock)) e.pstock='Valid stock quantity required';
    if(!pmin||isNaN(pmin)) e.pmin='Minimum stock required';
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const addPart=()=>{
    if(!validate()) return;
    const newP={id:Date.now(),name:pname,code:pcode,machine:pmachine,stock:parseInt(pstock),minStock:parseInt(pmin),unit:punit,supplier:psupplier,lastOrder:new Date().toISOString().split('T')[0],price:parseFloat(pprice)||0};
    setParts(p=>[...p,newP]);
    setSuccess(`${pname} added to inventory!`);
    setPname('');setPcode('');setPmachine('');setPstock('');setPmin('');setPunit('pcs');setPsupplier('');setPprice('');setErrors({});
    setTab('inventory');
    setTimeout(()=>setSuccess(''),4000);
  };

  const reorder=(id)=>{
    setParts(p=>p.map(x=>x.id===id?{...x,stock:x.stock+x.minStock*2,lastOrder:new Date().toISOString().split('T')[0]}:x));
    setSuccess('Reorder placed successfully!');
    setTimeout(()=>setSuccess(''),3000);
  };

  const getStatus=(p)=>{
    if(p.stock===0) return 'out';
    if(p.stock<=p.minStock) return 'low';
    return 'ok';
  };

  const statusColor={ok:C.green,low:C.orange,out:C.red};
  const statusBg={ok:'rgba(16,185,129,0.15)',low:'rgba(245,158,11,0.15)',out:'rgba(239,68,68,0.15)'};
  const statusLabel={ok:'In Stock',low:'Low Stock',out:'Out of Stock'};

  const filtered=parts.filter(p=>{
    const matchSearch=!search||p.name.toLowerCase().includes(search.toLowerCase())||p.code.toLowerCase().includes(search.toLowerCase())||p.machine.toLowerCase().includes(search.toLowerCase());
    const matchFilter=filter==='all'||(filter==='low'&&getStatus(p)==='low')||(filter==='out'&&getStatus(p)==='out')||(filter==='ok'&&getStatus(p)==='ok');
    return matchSearch&&matchFilter;
  });

  const lowCount=parts.filter(p=>getStatus(p)==='low').length;
  const outCount=parts.filter(p=>getStatus(p)==='out').length;
  const totalValue=parts.reduce((sum,p)=>sum+p.stock*p.price,0);

  const IS={display:'block',width:'100%',padding:'12px 14px',background:'#0f172a',border:'1px solid #1e2d47',borderRadius:10,color:'#f1f5f9',fontSize:14,outline:'none',boxSizing:'border-box',marginTop:4};
  const LS={fontSize:12,fontWeight:700,color:C.muted,marginTop:14,display:'block'};
  const ES={fontSize:11,color:C.red,marginTop:4};

  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:18,fontWeight:800,color:C.text}}>🔩 Spare Parts</div>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,marginBottom:14}}>
        {[
          {label:'Total Parts',val:parts.length,color:C.blue,icon:'🔩'},
          {label:'Low Stock',val:lowCount,color:C.orange,icon:'⚠️'},
          {label:'Out of Stock',val:outCount,color:C.red,icon:'❌'},
        ].map((s,i)=>(
          <div key={i} style={{background:C.card,borderRadius:12,padding:12,border:`1px solid ${C.border}`,textAlign:'center',borderTop:`3px solid ${s.color}`}}>
            <div style={{fontSize:18}}>{s.icon}</div>
            <div style={{fontSize:20,fontWeight:800,color:s.color,margin:'4px 0'}}>{s.val}</div>
            <div style={{fontSize:9,color:C.muted}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Total Value */}
      <div style={{background:`linear-gradient(135deg,rgba(59,130,246,0.15),rgba(139,92,246,0.15))`,borderRadius:12,padding:12,marginBottom:14,border:'1px solid rgba(59,130,246,0.2)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontSize:12,color:C.muted}}>Total Inventory Value</div>
        <div style={{fontSize:16,fontWeight:800,color:C.blue}}>₹{totalValue.toLocaleString('en-IN')}</div>
      </div>

      {success&&(
        <div style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.3)',borderRadius:10,padding:12,marginBottom:12,textAlign:'center',fontSize:13,color:C.green,fontWeight:700}}>✅ {success}</div>
      )}

      {/* Tabs */}
      <div style={{display:'flex',background:'#0f172a',borderRadius:12,padding:4,marginBottom:14,border:`1px solid ${C.border}`}}>
        {[{key:'inventory',label:'📦 Inventory'},{key:'add',label:'➕ Add Part'}].map(t=>(
          <button key={t.key} onClick={()=>setTab(t.key)} style={{flex:1,padding:'9px 4px',border:'none',borderRadius:9,cursor:'pointer',background:tab===t.key?'rgba(59,130,246,0.2)':'transparent',color:tab===t.key?C.blue:C.muted,fontSize:11,fontWeight:700}}>
            {t.label}
          </button>
        ))}
      </div>

      {tab==='inventory'&&(
        <div>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search parts, machines..."
            style={{width:'100%',padding:'10px 12px',background:C.card,border:`1px solid ${C.border}`,borderRadius:10,color:C.text,fontSize:13,outline:'none',boxSizing:'border-box',marginBottom:10}}/>
          <div style={{display:'flex',gap:6,marginBottom:12,overflowX:'auto',paddingBottom:4}}>
            {['all','low','out','ok'].map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{padding:'5px 12px',borderRadius:20,border:'none',cursor:'pointer',whiteSpace:'nowrap',background:filter===f?C.blue:'rgba(59,130,246,0.1)',color:filter===f?'#fff':C.muted,fontSize:11,fontWeight:700}}>
                {f==='all'?'All':f==='low'?`⚠️ Low (${lowCount})`:f==='out'?`❌ Out (${outCount})`:'✅ OK'}
              </button>
            ))}
          </div>
          {filtered.map(p=>{
            const status=getStatus(p);
            return(
              <div key={p.id} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${status==='out'?'rgba(239,68,68,0.3)':status==='low'?'rgba(245,158,11,0.3)':C.border}`}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                  <div>
                    <div style={{fontSize:14,fontWeight:800,color:C.text}}>{p.name}</div>
                    <div style={{fontSize:11,color:C.muted}}>{p.code} · {p.machine}</div>
                  </div>
                  <div style={{padding:'3px 10px',borderRadius:12,fontSize:10,fontWeight:700,height:'fit-content',background:statusBg[status],color:statusColor[status]}}>
                    {statusLabel[status]}
                  </div>
                </div>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                  <div style={{textAlign:'center'}}>
                    <div style={{fontSize:20,fontWeight:800,color:statusColor[status]}}>{p.stock}</div>
                    <div style={{fontSize:9,color:C.muted}}>Current</div>
                  </div>
                  <div style={{textAlign:'center'}}>
                    <div style={{fontSize:20,fontWeight:800,color:C.muted}}>{p.minStock}</div>
                    <div style={{fontSize:9,color:C.muted}}>Minimum</div>
                  </div>
                  <div style={{textAlign:'center'}}>
                    <div style={{fontSize:14,fontWeight:800,color:C.purple}}>₹{p.price}</div>
                    <div style={{fontSize:9,color:C.muted}}>per {p.unit}</div>
                  </div>
                  <div style={{textAlign:'center'}}>
                    <div style={{fontSize:11,fontWeight:700,color:C.text}}>{p.supplier||'—'}</div>
                    <div style={{fontSize:9,color:C.muted}}>Supplier</div>
                  </div>
                </div>
                {/* Stock bar */}
                <div style={{background:'#0f172a',borderRadius:4,height:6,marginBottom:8,overflow:'hidden'}}>
                  <div style={{height:'100%',width:`${Math.min(100,(p.stock/Math.max(p.minStock*2,1))*100)}%`,background:statusColor[status],borderRadius:4,transition:'width 0.3s'}}/>
                </div>
                {status!=='ok'&&(
                  <button onClick={()=>reorder(p.id)} style={{width:'100%',padding:9,background:'rgba(59,130,246,0.15)',color:C.blue,border:'1px solid rgba(59,130,246,0.3)',borderRadius:8,fontSize:12,fontWeight:700,cursor:'pointer'}}>
                    🛒 Place Reorder
                  </button>
                )}
              </div>
            );
          })}
          {filtered.length===0&&<div style={{textAlign:'center',color:C.muted,padding:40}}>No parts found</div>}
        </div>
      )}

      {tab==='add'&&(
        <div>
          <label style={LS}>Part Name *</label>
          <input style={IS} placeholder="e.g. Spindle Bearing" value={pname} onChange={e=>setPname(e.target.value)}/>
          {errors.pname&&<div style={ES}>⚠ {errors.pname}</div>}
          <label style={LS}>Part Code *</label>
          <input style={IS} placeholder="e.g. SB-001" value={pcode} onChange={e=>setPcode(e.target.value)}/>
          {errors.pcode&&<div style={ES}>⚠ {errors.pcode}</div>}
          <label style={LS}>Applicable Machine *</label>
          <input style={IS} placeholder="e.g. CNC-001" value={pmachine} onChange={e=>setPmachine(e.target.value)}/>
          {errors.pmachine&&<div style={ES}>⚠ {errors.pmachine}</div>}
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
            <div>
              <label style={LS}>Current Stock *</label>
              <input style={IS} placeholder="0" type="number" value={pstock} onChange={e=>setPstock(e.target.value)}/>
              {errors.pstock&&<div style={ES}>⚠ {errors.pstock}</div>}
            </div>
            <div>
              <label style={LS}>Min Stock *</label>
              <input style={IS} placeholder="0" type="number" value={pmin} onChange={e=>setPmin(e.target.value)}/>
              {errors.pmin&&<div style={ES}>⚠ {errors.pmin}</div>}
            </div>
          </div>
          <label style={LS}>Unit</label>
          <select style={IS} value={punit} onChange={e=>setPunit(e.target.value)}>
            {['pcs','kits','sets','kg','liters','meters'].map(u=><option key={u} value={u}>{u}</option>)}
          </select>
          <label style={LS}>Supplier</label>
          <input style={IS} placeholder="Supplier name" value={psupplier} onChange={e=>setPsupplier(e.target.value)}/>
          <label style={LS}>Price per Unit (₹)</label>
          <input style={IS} placeholder="0.00" type="number" value={pprice} onChange={e=>setPprice(e.target.value)}/>
          <button onClick={addPart} style={{width:'100%',padding:14,background:'linear-gradient(135deg,rgba(59,130,246,0.3),rgba(139,92,246,0.3))',color:C.text,border:'1px solid rgba(59,130,246,0.4)',borderRadius:12,fontSize:15,fontWeight:800,cursor:'pointer',marginTop:20,marginBottom:20}}>
            ➕ Add to Inventory
          </button>
        </div>
      )}
    </div>
  );
}
