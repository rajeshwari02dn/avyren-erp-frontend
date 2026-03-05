import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#a855f7',text:'#f1f5f9',muted:'#64748b'};

const EMPLOYEES=[
  {id:1,name:'Ravi Kumar',dept:'Production',designation:'Machine Operator',bank:'SBI',account:'12345678901',ifsc:'SBIN0001234',
   salary:{basic:18000,hra:7200,transport:1600,medical:1250,special:2000},
   deductions:{pf:2160,esi:338,tax:0,advance:0},
   attendance:{present:26,absent:0,halfDay:0,leaves:4},status:'paid'},
  {id:2,name:'Priya Mehta',dept:'HR',designation:'HR Executive',bank:'HDFC',account:'98765432101',ifsc:'HDFC0001234',
   salary:{basic:25000,hra:10000,transport:1600,medical:1250,special:3000},
   deductions:{pf:3000,esi:0,tax:1200,advance:0},
   attendance:{present:28,absent:1,halfDay:0,leaves:1},status:'paid'},
  {id:3,name:'John Doe',dept:'Quality',designation:'QC Inspector',bank:'ICICI',account:'11223344556',ifsc:'ICIC0001234',
   salary:{basic:22000,hra:8800,transport:1600,medical:1250,special:2500},
   deductions:{pf:2640,esi:416,tax:0,advance:2000},
   attendance:{present:24,absent:2,halfDay:1,leaves:3},status:'pending'},
  {id:4,name:'Sana Sheikh',dept:'Security',designation:'Security Guard',bank:'PNB',account:'55667788991',ifsc:'PUNB0001234',
   salary:{basic:15000,hra:6000,transport:1600,medical:1250,special:1500},
   deductions:{pf:1800,esi:281,tax:0,advance:0},
   attendance:{present:27,absent:0,halfDay:1,leaves:2},status:'pending'},
  {id:5,name:'Anjali Singh',dept:'Admin',designation:'Admin Executive',bank:'Axis',account:'44556677881',ifsc:'UTIB0001234',
   salary:{basic:20000,hra:8000,transport:1600,medical:1250,special:2000},
   deductions:{pf:2400,esi:0,tax:800,advance:0},
   attendance:{present:28,absent:0,halfDay:0,leaves:2},status:'processing'},
];

const MONTHS=['January 2026','February 2026','March 2026'];

export default function Payroll({navigate}){
  const [month,setMonth]=useState('March 2026');
  const [employees,setEmployees]=useState(EMPLOYEES);
  const [selected,setSelected]=useState(null);
  const [tab,setTab]=useState('list');
  const [success,setSuccess]=useState('');

  const grossSalary=(e)=>Object.values(e.salary).reduce((a,b)=>a+b,0);
  const totalDeductions=(e)=>Object.values(e.deductions).reduce((a,b)=>a+b,0);
  const netPay=(e)=>{
    const workDays=e.attendance.present+(e.attendance.halfDay*0.5);
    const totalDays=30;
    const gross=grossSalary(e);
    const perDay=gross/totalDays;
    const absentDeduction=e.attendance.absent*perDay;
    return Math.round(gross-totalDeductions(e)-absentDeduction);
  };

  const totalPayroll=employees.reduce((sum,e)=>sum+netPay(e),0);
  const paidCount=employees.filter(e=>e.status==='paid').length;
  const pendingCount=employees.filter(e=>e.status==='pending').length;

  const markPaid=(id)=>{
    setEmployees(e=>e.map(x=>x.id===id?{...x,status:'paid'}:x));
    setSuccess('Marked as paid!');
    setTimeout(()=>setSuccess(''),2000);
  };

  const markAllPaid=()=>{
    setEmployees(e=>e.map(x=>({...x,status:'paid'})));
    setSuccess('All employees marked as paid!');
    setTimeout(()=>setSuccess(''),3000);
  };

  const statusColor={paid:C.green,pending:C.orange,processing:C.blue};
  const statusBg={paid:'rgba(16,185,129,0.15)',pending:'rgba(245,158,11,0.15)',processing:'rgba(59,130,246,0.15)'};

  // Payslip view
  if(selected) return(
    <div style={{padding:16,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>setSelected(null)} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:17,fontWeight:800,color:C.text}}>📄 Payslip</div>
      </div>

      {/* Payslip Card */}
      <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,overflow:'hidden',marginBottom:14}}>
        {/* Header */}
        <div style={{background:'linear-gradient(135deg,rgba(59,130,246,0.2),rgba(139,92,246,0.2))',padding:16,borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:14,fontWeight:800,color:C.text}}>🏭 AVYREN TECHNOLOGIES</div>
          <div style={{fontSize:11,color:C.muted}}>Salary Slip · {month}</div>
          <div style={{marginTop:10,display:'flex',justifyContent:'space-between'}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:C.text}}>{selected.name}</div>
              <div style={{fontSize:11,color:C.muted}}>{selected.designation}</div>
              <div style={{fontSize:11,color:C.muted}}>{selected.dept}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:11,color:C.muted}}>Bank: {selected.bank}</div>
              <div style={{fontSize:11,color:C.muted}}>A/C: {selected.account}</div>
              <div style={{fontSize:11,color:C.muted}}>IFSC: {selected.ifsc}</div>
            </div>
          </div>
        </div>

        {/* Attendance */}
        <div style={{padding:'10px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:16}}>
          {[['Present',selected.attendance.present,C.green],['Absent',selected.attendance.absent,C.red],['Half Day',selected.attendance.halfDay,C.orange],['Leaves',selected.attendance.leaves,C.blue]].map(([l,v,c])=>(
            <div key={l} style={{textAlign:'center',flex:1}}>
              <div style={{fontSize:16,fontWeight:800,color:c}}>{v}</div>
              <div style={{fontSize:9,color:C.muted}}>{l}</div>
            </div>
          ))}
        </div>

        {/* Earnings */}
        <div style={{padding:'12px 16px',borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:11,fontWeight:700,color:C.green,marginBottom:8}}>EARNINGS</div>
          {[['Basic Salary',selected.salary.basic],['HRA',selected.salary.hra],['Transport Allowance',selected.salary.transport],['Medical Allowance',selected.salary.medical],['Special Allowance',selected.salary.special]].map(([l,v])=>(
            <div key={l} style={{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:12}}>
              <span style={{color:C.muted}}>{l}</span>
              <span style={{color:C.text,fontWeight:600}}>₹{v.toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={{display:'flex',justifyContent:'space-between',paddingTop:8,borderTop:`1px solid ${C.border}`,fontSize:13,fontWeight:800}}>
            <span style={{color:C.text}}>Gross Salary</span>
            <span style={{color:C.green}}>₹{grossSalary(selected).toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Deductions */}
        <div style={{padding:'12px 16px',borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:11,fontWeight:700,color:C.red,marginBottom:8}}>DEDUCTIONS</div>
          {[['Provident Fund (PF)',selected.deductions.pf],['ESI',selected.deductions.esi],['Income Tax (TDS)',selected.deductions.tax],['Advance Recovery',selected.deductions.advance]].map(([l,v])=>(
            <div key={l} style={{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:12}}>
              <span style={{color:C.muted}}>{l}</span>
              <span style={{color:v>0?C.red:C.muted,fontWeight:600}}>₹{v.toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={{display:'flex',justifyContent:'space-between',paddingTop:8,borderTop:`1px solid ${C.border}`,fontSize:13,fontWeight:800}}>
            <span style={{color:C.text}}>Total Deductions</span>
            <span style={{color:C.red}}>₹{totalDeductions(selected).toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Net Pay */}
        <div style={{padding:16,background:'linear-gradient(135deg,rgba(16,185,129,0.1),rgba(59,130,246,0.1))'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <div style={{fontSize:12,color:C.muted}}>NET PAY</div>
              <div style={{fontSize:11,color:C.muted}}>After all deductions</div>
            </div>
            <div style={{fontSize:24,fontWeight:800,color:C.green}}>₹{netPay(selected).toLocaleString('en-IN')}</div>
          </div>
        </div>
      </div>

      {selected.status!=='paid'&&(
        <button onClick={()=>{markPaid(selected.id);setSelected(null);}} style={{width:'100%',padding:14,background:'rgba(16,185,129,0.2)',color:C.green,border:'1px solid rgba(16,185,129,0.3)',borderRadius:12,fontSize:14,fontWeight:700,cursor:'pointer'}}>
          ✅ Mark as Paid
        </button>
      )}
    </div>
  );

  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
        <button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:C.blue,fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
        <div style={{fontSize:18,fontWeight:800,color:C.text}}>💰 Payroll</div>
      </div>

      {/* Month selector */}
      <select value={month} onChange={e=>setMonth(e.target.value)}
        style={{width:'100%',padding:'10px 14px',background:C.card,border:`1px solid ${C.border}`,borderRadius:10,color:C.text,fontSize:13,outline:'none',marginBottom:14,cursor:'pointer'}}>
        {MONTHS.map(m=><option key={m} value={m}>{m}</option>)}
      </select>

      {/* Summary */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,marginBottom:14}}>
        {[
          {label:'Total Payroll',val:`₹${(totalPayroll/1000).toFixed(0)}K`,color:C.blue},
          {label:'Paid',val:paidCount,color:C.green},
          {label:'Pending',val:pendingCount,color:C.orange},
        ].map((s,i)=>(
          <div key={i} style={{background:C.card,borderRadius:12,padding:12,border:`1px solid ${C.border}`,textAlign:'center',borderTop:`3px solid ${s.color}`}}>
            <div style={{fontSize:18,fontWeight:800,color:s.color}}>{s.val}</div>
            <div style={{fontSize:9,color:C.muted,marginTop:2}}>{s.label}</div>
          </div>
        ))}
      </div>

      {success&&(
        <div style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.3)',borderRadius:10,padding:12,marginBottom:12,textAlign:'center',fontSize:13,color:C.green,fontWeight:700}}>✅ {success}</div>
      )}

      {/* Mark All Paid */}
      {pendingCount>0&&(
        <button onClick={markAllPaid} style={{width:'100%',padding:11,background:'rgba(16,185,129,0.1)',color:C.green,border:'1px solid rgba(16,185,129,0.3)',borderRadius:10,fontSize:13,fontWeight:700,cursor:'pointer',marginBottom:14}}>
          ✅ Mark All as Paid
        </button>
      )}

      {/* Employee List */}
      {employees.map(e=>(
        <div key={e.id} style={{background:C.card,borderRadius:14,padding:14,marginBottom:10,border:`1px solid ${C.border}`}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
            <div>
              <div style={{fontSize:14,fontWeight:800,color:C.text}}>{e.name}</div>
              <div style={{fontSize:11,color:C.muted}}>{e.designation} · {e.dept}</div>
            </div>
            <div style={{padding:'3px 10px',borderRadius:12,fontSize:10,fontWeight:700,height:'fit-content',background:statusBg[e.status],color:statusColor[e.status],textTransform:'capitalize'}}>
              {e.status}
            </div>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:13,fontWeight:700,color:C.green}}>₹{grossSalary(e).toLocaleString('en-IN')}</div>
              <div style={{fontSize:9,color:C.muted}}>Gross</div>
            </div>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:13,fontWeight:700,color:C.red}}>-₹{totalDeductions(e).toLocaleString('en-IN')}</div>
              <div style={{fontSize:9,color:C.muted}}>Deductions</div>
            </div>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:15,fontWeight:800,color:C.blue}}>₹{netPay(e).toLocaleString('en-IN')}</div>
              <div style={{fontSize:9,color:C.muted}}>Net Pay</div>
            </div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button onClick={()=>setSelected(e)} style={{flex:1,padding:9,background:'rgba(59,130,246,0.15)',color:C.blue,border:'1px solid rgba(59,130,246,0.3)',borderRadius:8,fontSize:12,fontWeight:700,cursor:'pointer'}}>
              📄 View Payslip
            </button>
            {e.status!=='paid'&&(
              <button onClick={()=>markPaid(e.id)} style={{flex:1,padding:9,background:'rgba(16,185,129,0.15)',color:C.green,border:'1px solid rgba(16,185,129,0.3)',borderRadius:8,fontSize:12,fontWeight:700,cursor:'pointer'}}>
                ✅ Mark Paid
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
