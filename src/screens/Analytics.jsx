import { useState } from 'react';
const C={bg:'#0a0e1a',card:'#111827',border:'#1e2d47',blue:'#3b82f6',green:'#10b981',orange:'#f59e0b',red:'#ef4444',purple:'#8b5cf6',text:'#f1f5f9',muted:'#64748b'};
const Back=({navigate})=>(<div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}><button onClick={()=>navigate&&navigate('dashboard')} style={{width:36,height:36,borderRadius:'50%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.3)',color:'#3b82f6',fontSize:18,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button><div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:'Space Mono,monospace'}}>📈 Analytics</div></div>);
export default function Analytics({navigate}){
  const [period,setPeriod]=useState('week');
  const kpis=[{label:'Total Visitors',value:'1,284',change:'+12%',up:true,color:C.blue},{label:'Approval Rate',value:'94.2%',change:'+2.1%',up:true,color:C.green},{label:'Avg Visit Time',value:'2.4 hr',change:'-8min',up:true,color:C.purple},{label:'Rejection Rate',value:'5.8%',change:'-1.2%',up:true,color:C.orange}];
  const weekData=[40,65,45,80,55,70,85];const weekLabels=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const monthData=[180,220,195,240,280,310,270,335,290,320,350,380];const monthLabels=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const chartData=period==='week'?weekData:monthData;const chartLbls=period==='week'?weekLabels:monthLabels;const maxVal=Math.max(...chartData);
  const types=[{label:'Vendor',count:45,color:C.blue},{label:'Client',count:30,color:C.purple},{label:'Contractor',count:15,color:C.green},{label:'Auditor',count:7,color:C.orange},{label:'Other',count:3,color:C.muted}];
  const total=types.reduce((a,b)=>a+b.count,0);
  const hourly=[['9-10 AM',30],['10-11 AM',65],['11-12 PM',85],['12-1 PM',40],['2-3 PM',55],['3-4 PM',45],['4-5 PM',25]];
  return(
    <div style={{padding:14,background:C.bg,minHeight:'100%'}}>
      <Back navigate={navigate}/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
        {kpis.map(k=>(<div key={k.label} style={{background:C.card,borderRadius:14,padding:'14px 16px',border:`1px solid ${C.border}`}}><div style={{fontSize:22,fontWeight:800,color:k.color}}>{k.value}</div><div style={{fontSize:11,color:C.muted,marginTop:3}}>{k.label}</div><div style={{fontSize:11,color:k.up?C.green:C.red,marginTop:4,fontWeight:700}}>{k.up?'↑':'↓'} {k.change}</div></div>))}
      </div>
      <div style={{background:C.card,borderRadius:16,padding:14,marginBottom:14,border:`1px solid ${C.border}`}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>Visitor Trend</div>
          <div style={{display:'flex',gap:6}}>{['week','month'].map(p=>(<button key={p} onClick={()=>setPeriod(p)} style={{padding:'4px 12px',borderRadius:20,border:'none',cursor:'pointer',fontSize:11,fontWeight:700,background:period===p?C.blue:'#1e2d47',color:period===p?'#fff':C.muted}}>{p.toUpperCase()}</button>))}</div>
        </div>
        <div style={{display:'flex',gap:4,alignItems:'flex-end',height:100}}>
          {chartData.map((h,i)=>(<div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:3}}><div style={{fontSize:8,color:C.muted}}>{h}</div><div style={{width:'100%',height:(h/maxVal)*85,background:i===3?C.blue:`${C.blue}33`,borderRadius:'3px 3px 0 0'}}/><div style={{fontSize:8,color:C.muted}}>{chartLbls[i]}</div></div>))}
        </div>
      </div>
      <div style={{background:C.card,borderRadius:16,padding:14,marginBottom:14,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:12}}>Visitor Types</div>
        {types.map(v=>(<div key={v.label} style={{marginBottom:12}}><div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:5}}><span style={{color:C.text}}>{v.label}</span><span style={{fontWeight:700,color:v.color}}>{v.count} ({Math.round(v.count/total*100)}%)</span></div><div style={{height:6,background:C.border,borderRadius:3}}><div style={{height:'100%',borderRadius:3,width:(v.count/total*100)+'%',background:v.color}}/></div></div>))}
      </div>
      <div style={{background:C.card,borderRadius:16,padding:14,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:12}}>Peak Hours</div>
        {hourly.map(([h,v])=>(<div key={h} style={{marginBottom:10}}><div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:4}}><span style={{color:C.muted}}>{h}</span><span style={{fontWeight:700,color:v>=80?C.red:v>=60?C.orange:C.green}}>{v} visitors</span></div><div style={{height:6,background:C.border,borderRadius:3}}><div style={{height:'100%',borderRadius:3,width:(v/85*100)+'%',background:v>=80?C.red:v>=60?C.orange:C.blue}}/></div></div>))}
      </div>
    </div>
  );
}
