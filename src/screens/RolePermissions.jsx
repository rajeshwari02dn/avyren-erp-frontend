import { useState } from 'react';
const C = { bg:'#0a0e1a', card:'#111827', border:'#1e2d47', blue:'#3b82f6', green:'#10b981', red:'#ef4444', text:'#f1f5f9', muted:'#64748b' };

export default function RolePermissions() {
  const roles    = ['Admin','HR','Security','Employee'];
  const features = [
    ['Dashboard',        [true, true, true,  true ]],
    ['Register Visitor', [true, true, false, true ]],
    ['Approve Visitor',  [true, true, false, false]],
    ['Gate Scanner',     [true, false,true,  false]],
    ['View Employees',   [true, true, false, false]],
    ['Payroll',          [true, true, false, false]],
    ['Machine Mgmt',     [true, false,true,  false]],
    ['Reports',          [true, true, false, false]],
    ['Analytics',        [true, true, false, false]],
    ['Notifications',    [true, true, true,  true ]],
    ['Settings',         [true, false,false, false]],
  ];

  const roleColors = { Admin:C.blue, HR:'#8b5cf6', Security:'#f59e0b', Employee:C.green };

  return (
    <div style={{ padding:20, background:C.bg, minHeight:'100%' }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:20, fontWeight:800, color:C.text, fontFamily:'Space Mono, monospace' }}>🔒 Role Permissions</div>
        <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>Access control matrix by role</div>
      </div>

      {/* Role Legend */}
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        {roles.map(r=>(
          <div key={r} style={{ padding:'5px 14px', borderRadius:20, fontSize:12, fontWeight:700, background:roleColors[r]+'22', color:roleColors[r], border:`1px solid ${roleColors[r]}44` }}>
            {r}
          </div>
        ))}
      </div>

      {/* Matrix Table */}
      <div style={{ background:C.card, borderRadius:16, overflow:'hidden', border:`1px solid ${C.border}` }}>
        {/* Header */}
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', background:'#0f172a', padding:'12px 16px', borderBottom:`1px solid ${C.border}` }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1 }}>FEATURE</div>
          {roles.map(r=>(
            <div key={r} style={{ fontSize:11, fontWeight:700, color:roleColors[r], textAlign:'center' }}>{r}</div>
          ))}
        </div>

        {/* Rows */}
        {features.map(([name, access], i) => (
          <div key={i} style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', padding:'12px 16px', background:i%2?'rgba(30,45,71,0.3)':'transparent', borderBottom:`1px solid ${C.border}22` }}>
            <div style={{ fontSize:13, color:C.text, fontWeight:500 }}>{name}</div>
            {access.map((a, j) => (
              <div key={j} style={{ textAlign:'center' }}>
                <span style={{ fontSize:14, filter:a?'none':'grayscale(1) opacity(0.3)' }}>{a ? '✅' : '❌'}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Summary Cards */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:16 }}>
        {roles.map(r=>(
          <div key={r} style={{ background:C.card, borderRadius:14, padding:14, border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:13, fontWeight:700, color:roleColors[r], marginBottom:6 }}>{r}</div>
            <div style={{ fontSize:22, fontWeight:800, color:C.text }}>
              {features.filter(([,access])=>access[roles.indexOf(r)]).length}
              <span style={{ fontSize:12, color:C.muted, fontWeight:400 }}> / {features.length}</span>
            </div>
            <div style={{ fontSize:11, color:C.muted }}>features accessible</div>
          </div>
        ))}
      </div>
    </div>
  );
}
