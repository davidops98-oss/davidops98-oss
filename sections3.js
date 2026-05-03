// ===== BANCOS, IVA, PLANILLA, CIERRE =====

function renderBancos() {
  const db=getDB();
  let rows=db.conciliaciones.map((c,i)=>`<tr><td>${fmtDate(c.fecha)}</td><td style="text-align:right">$${fmt(c.saldoBanco)}</td><td style="text-align:right">$${fmt(c.depositos)}</td><td style="text-align:right">$${fmt(c.cheques)}</td><td style="text-align:right">$${fmt(c.notas)}</td><td style="text-align:right;font-weight:700">$${fmt(c.saldoBanco+c.depositos-c.cheques+c.notas)}</td><td style="text-align:right">$${fmt(c.saldoLibros)}</td><td style="text-align:right;color:${Math.abs((c.saldoBanco+c.depositos-c.cheques+c.notas)-c.saldoLibros)<0.01?'var(--success)':'var(--danger)'}">$${fmt((c.saldoBanco+c.depositos-c.cheques+c.notas)-c.saldoLibros)}</td><td><button class="btn btn-sm btn-danger" onclick="delConc(${i})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
  return `<div class="section-intro"><p>Conciliación bancaria — Saldo banco vs libros contables (Anexo 13.2).</p></div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-university"></i> Conciliación Bancaria</h2><button class="btn btn-primary btn-sm" onclick="modalConc()"><i class="fas fa-plus"></i> Nueva</button></div>
    ${rows?`<div class="table-wrapper"><table><thead><tr><th>Fecha</th><th>Saldo Banco</th><th>(+) Depósitos Tránsito</th><th>(-) Cheques Pend.</th><th>(±) Notas</th><th>Saldo Conciliado</th><th>Saldo Libros</th><th>Diferencia</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-university"></i><p>Sin conciliaciones</p></div>'}
  </div>`;
}
function modalConc(){
  openModal('Nueva Conciliación Bancaria',`<div class="form-grid">
    <div class="form-group"><label>Fecha</label><input type="date" id="conc_fecha" value="${today()}"></div>
    <div class="form-group"><label>Saldo Estado de Cuenta US$</label><input type="number" id="conc_banco" step="0.01"></div>
    <div class="form-group"><label>(+) Depósitos en Tránsito US$</label><input type="number" id="conc_dep" step="0.01" value="0"></div>
    <div class="form-group"><label>(-) Cheques/Transf. Pendientes US$</label><input type="number" id="conc_chq" step="0.01" value="0"></div>
    <div class="form-group"><label>(±) Notas Bancarias US$</label><input type="number" id="conc_notas" step="0.01" value="0"></div>
    <div class="form-group"><label>Saldo según Libros US$</label><input type="number" id="conc_libros" step="0.01"></div>
  </div>`,`<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="saveConc()">Guardar</button>`);
}
function saveConc(){const db=getDB();db.conciliaciones.push({fecha:document.getElementById('conc_fecha').value,saldoBanco:+document.getElementById('conc_banco').value,depositos:+document.getElementById('conc_dep').value,cheques:+document.getElementById('conc_chq').value,notas:+document.getElementById('conc_notas').value,saldoLibros:+document.getElementById('conc_libros').value});saveDB(db);closeModal();navigateTo('bancos');toast('Conciliación guardada','success');}
function delConc(i){if(!confirm('¿Eliminar?'))return;const db=getDB();db.conciliaciones.splice(i,1);saveDB(db);navigateTo('bancos');toast('Eliminado','success');}

function renderIva() {
  const db=getDB(), saldos=calcSaldos(db);
  const credito=saldos['110601']?saldos['110601'].debe-saldos['110601'].haber:0;
  const debito=saldos['210201']?saldos['210201'].haber-saldos['210201'].debe:0;
  const porPagar=saldos['210202']?saldos['210202'].haber-saldos['210202'].debe:0;
  const neto=debito-credito;
  return `<div class="section-intro"><p>Control de IVA — Crédito fiscal, débito fiscal y liquidación mensual. IVA 13% según Ley de IVA de El Salvador.</p></div>
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">IVA Crédito Fiscal</div><div class="stat-value">$${fmt(credito)}</div><div class="stat-sub">Compras deducibles</div></div>
    <div class="stat-card orange"><div class="stat-label">IVA Débito Fiscal</div><div class="stat-value">$${fmt(debito)}</div><div class="stat-sub">Ventas gravadas</div></div>
    <div class="stat-card ${neto>0?'red':'green'}"><div class="stat-label">IVA Neto (Débito - Crédito)</div><div class="stat-value">$${fmt(neto)}</div><div class="stat-sub">${neto>0?'Por pagar al fisco':'Crédito a favor'}</div></div>
    <div class="stat-card purple"><div class="stat-label">IVA por Pagar (Registrado)</div><div class="stat-value">$${fmt(porPagar)}</div></div>
  </div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-percent"></i> Asiento Modelo: Liquidación IVA</h2></div>
    <div class="table-wrapper"><table><thead><tr><th>Cuenta</th><th>Movimiento</th><th>Monto</th></tr></thead><tbody>
    <tr><td>IVA débito fiscal</td><td>Debe</td><td>$${fmt(debito)}</td></tr>
    <tr><td>IVA crédito fiscal</td><td>Haber</td><td>$${fmt(Math.min(credito,debito))}</td></tr>
    ${neto>0?`<tr><td>IVA por pagar</td><td>Haber</td><td>$${fmt(neto)}</td></tr>`:`<tr><td>IVA crédito fiscal (remanente)</td><td>—</td><td>$${fmt(Math.abs(neto))}</td></tr>`}
    </tbody></table></div>
    <p style="margin-top:12px;color:var(--text-muted);font-size:.85rem">Nota: Para registrar esta liquidación, cree la partida correspondiente en el Libro Diario.</p>
  </div>`;
}

function renderPlanilla() {
  const db=getDB();
  let rows=db.planilla.map((p,i)=>{
    const isss_e=Math.min(p.salario*0.03,30);
    const afp_e=p.salario*0.0725;
    const isss_p=Math.min(p.salario*0.075,75);
    const afp_p=p.salario*0.0875;
    const baseISR=p.salario-isss_e-afp_e;
    let isr=0;
    if(baseISR>472.01&&baseISR<=895.24) isr=(baseISR-472)*0.1+17.67;
    else if(baseISR>895.24&&baseISR<=2038.10) isr=(baseISR-895.24)*0.2+60;
    else if(baseISR>2038.10) isr=(baseISR-2038.10)*0.3+288.57;
    const liquido=p.salario-isss_e-afp_e-isr;
    return `<tr><td>${p.nombre}</td><td style="text-align:right">$${fmt(p.salario)}</td><td style="text-align:right">$${fmt(isss_e)}</td><td style="text-align:right">$${fmt(afp_e)}</td><td style="text-align:right">$${fmt(isr)}</td><td style="text-align:right;font-weight:700">$${fmt(liquido)}</td><td style="text-align:right">$${fmt(isss_p)}</td><td style="text-align:right">$${fmt(afp_p)}</td><td><button class="btn btn-sm btn-danger" onclick="delPlan(${i})"><i class="fas fa-trash"></i></button></td></tr>`;
  }).join('');
  return `<div class="section-intro"><p>Planilla mensual — Sueldos, ISSS, AFP, ISR retenido y cálculo de líquido (Sección 9).</p></div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-users"></i> Planilla</h2><button class="btn btn-primary btn-sm" onclick="modalPlan()"><i class="fas fa-plus"></i> Agregar Empleado</button></div>
    ${rows?`<div class="table-wrapper"><table><thead><tr><th>Empleado</th><th>Salario</th><th>ISSS Empl.</th><th>AFP Empl.</th><th>ISR Ret.</th><th>Líquido</th><th>ISSS Patr.</th><th>AFP Patr.</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-users"></i><p>Sin empleados</p></div>'}
  </div>`;
}
function modalPlan(){
  openModal('Agregar Empleado',`<div class="form-grid">
    <div class="form-group"><label>Nombre</label><input id="plan_nombre"></div>
    <div class="form-group"><label>Salario Mensual US$</label><input type="number" id="plan_salario" step="0.01"></div>
  </div>`,`<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="savePlan()">Guardar</button>`);
}
function savePlan(){const db=getDB();db.planilla.push({nombre:document.getElementById('plan_nombre').value,salario:+document.getElementById('plan_salario').value});saveDB(db);closeModal();navigateTo('planilla');toast('Empleado agregado','success');}
function delPlan(i){if(!confirm('¿Eliminar?'))return;const db=getDB();db.planilla.splice(i,1);saveDB(db);navigateTo('planilla');toast('Eliminado','success');}

function renderCierre() {
  const db=getDB();
  const mesActual=new Date().toISOString().slice(0,7);
  const anioActual=new Date().getFullYear().toString();
  if(!db.cierreMensual[mesActual]) db.cierreMensual[mesActual]=CIERRE_MENSUAL.map(()=>false);
  if(!db.cierreAnual[anioActual]) db.cierreAnual[anioActual]=CIERRE_ANUAL.map(()=>false);
  saveDB(db);
  const cmItems=CIERRE_MENSUAL.map((t,i)=>`<div class="checklist-item ${db.cierreMensual[mesActual][i]?'done':''}"><span class="checklist-step">${i+1}</span><input type="checkbox" ${db.cierreMensual[mesActual][i]?'checked':''} onchange="toggleCierre('mensual','${mesActual}',${i},this.checked)"><span class="checklist-text">${t}</span></div>`).join('');
  const caItems=CIERRE_ANUAL.map((t,i)=>`<div class="checklist-item ${db.cierreAnual[anioActual][i]?'done':''}"><span class="checklist-step">${i+1}</span><input type="checkbox" ${db.cierreAnual[anioActual][i]?'checked':''} onchange="toggleCierre('anual','${anioActual}',${i},this.checked)"><span class="checklist-text">${t}</span></div>`).join('');
  return `<div class="section-intro"><p>Checklist de cierre contable mensual y anual (Sección 11).</p></div>
  <div class="tabs"><button class="tab active" onclick="showTab(this,'tab-cm')">Cierre Mensual (${mesActual})</button><button class="tab" onclick="showTab(this,'tab-ca')">Cierre Anual (${anioActual})</button></div>
  <div id="tab-cm" class="tab-panel active"><div class="card"><div class="card-header"><h2><i class="fas fa-clipboard-check"></i> Checklist Cierre Mensual</h2></div>${cmItems}</div></div>
  <div id="tab-ca" class="tab-panel"><div class="card"><div class="card-header"><h2><i class="fas fa-clipboard-check"></i> Checklist Cierre Anual</h2></div>${caItems}</div></div>`;
}
function toggleCierre(tipo,periodo,idx,val){
  const db=getDB();
  if(tipo==='mensual') db.cierreMensual[periodo][idx]=val;
  else db.cierreAnual[periodo][idx]=val;
  saveDB(db);
}
