// ===== ESTADOS FINANCIEROS, INVENTARIO, ACTIVOS, CXC, CXP =====

function renderEstados() {
  const db = getDB(); const saldos = calcSaldos(db);
  let actC=0,actNC=0,pasC=0,pasNC=0,pat=0,ing=0,cos=0,gas=0;
  Object.entries(saldos).forEach(([cod,s])=>{
    if(s.grupo==='Activo corriente') actC+=s.debe-s.haber;
    else if(s.grupo==='Activo no corriente') actNC+=s.debe-s.haber;
    else if(s.grupo==='Pasivo corriente') pasC+=s.haber-s.debe;
    else if(s.grupo==='Pasivo no corriente') pasNC+=s.haber-s.debe;
    else if(s.clase==='3') pat+=s.haber-s.debe;
    else if(s.clase==='4') ing+=s.haber-s.debe;
    else if(s.clase==='5') cos+=s.debe-s.haber;
    else if(s.clase==='6') gas+=s.debe-s.haber;
  });
  const util=ing-cos-gas, totalA=actC+actNC, totalP=pasC+pasNC;
  return `<div class="section-intro"><p>Estados financieros básicos: situación financiera y resultados (Sección 12).</p></div>
  <div class="tabs"><button class="tab active" onclick="showTab(this,'tab-balance')">Estado de Situación Financiera</button><button class="tab" onclick="showTab(this,'tab-resultado')">Estado de Resultados</button></div>
  <div id="tab-balance" class="tab-panel active"><div class="card"><div class="card-header"><h2><i class="fas fa-file-invoice-dollar"></i> Estado de Situación Financiera</h2></div>
    <div class="table-wrapper"><table>
      <thead><tr><th colspan="2">ACTIVOS</th></tr></thead><tbody>
      <tr><td>Activo Corriente</td><td style="text-align:right">$${fmt(actC)}</td></tr>
      <tr><td>Activo No Corriente</td><td style="text-align:right">$${fmt(actNC)}</td></tr>
      <tr style="font-weight:700;background:var(--bg-secondary)"><td>TOTAL ACTIVO</td><td style="text-align:right">$${fmt(totalA)}</td></tr>
      </tbody><thead><tr><th colspan="2">PASIVOS Y PATRIMONIO</th></tr></thead><tbody>
      <tr><td>Pasivo Corriente</td><td style="text-align:right">$${fmt(pasC)}</td></tr>
      <tr><td>Pasivo No Corriente</td><td style="text-align:right">$${fmt(pasNC)}</td></tr>
      <tr style="font-weight:700"><td>TOTAL PASIVO</td><td style="text-align:right">$${fmt(totalP)}</td></tr>
      <tr><td>Patrimonio</td><td style="text-align:right">$${fmt(pat)}</td></tr>
      <tr><td>Resultado del Ejercicio</td><td style="text-align:right">$${fmt(util)}</td></tr>
      <tr style="font-weight:700;background:var(--bg-secondary)"><td>TOTAL PASIVO + PATRIMONIO</td><td style="text-align:right">$${fmt(totalP+pat+util)}</td></tr>
    </tbody></table></div></div></div>
  <div id="tab-resultado" class="tab-panel"><div class="card"><div class="card-header"><h2><i class="fas fa-chart-line"></i> Estado de Resultados</h2></div>
    <div class="table-wrapper"><table><tbody>
      <tr><td>Ingresos</td><td style="text-align:right">$${fmt(ing)}</td></tr>
      <tr><td>(-) Costos</td><td style="text-align:right">$${fmt(cos)}</td></tr>
      <tr style="font-weight:600"><td>Utilidad Bruta</td><td style="text-align:right">$${fmt(ing-cos)}</td></tr>
      <tr><td>(-) Gastos de Operación</td><td style="text-align:right">$${fmt(gas)}</td></tr>
      <tr style="font-weight:700;background:var(--bg-secondary)"><td>UTILIDAD / PÉRDIDA NETA</td><td style="text-align:right;color:${util>=0?'var(--success)':'var(--danger)'}">$${fmt(util)}</td></tr>
    </tbody></table></div></div></div>`;
}

function showTab(btn, panelId) {
  btn.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  document.getElementById(panelId).classList.add('active');
}

function renderInventario() {
  const db = getDB();
  let rows = db.inventario.map((it,i)=>`<tr><td><code>${it.codigo}</code></td><td>${it.producto}</td><td>${fmtDate(it.fecha)}</td><td style="text-align:right">${it.entrada}</td><td style="text-align:right">${it.salida}</td><td style="text-align:right;font-weight:700">${it.existencia}</td><td style="text-align:right">$${fmt(it.costoUnit)}</td><td style="text-align:right">$${fmt(it.existencia*it.costoUnit)}</td><td><button class="btn btn-sm btn-danger" onclick="delInv(${i})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
  return `<div class="section-intro"><p>Control de inventario — Kardex con entradas, salidas, existencias y costo (Anexo 13.4).</p></div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-boxes-stacked"></i> Inventario</h2><button class="btn btn-primary btn-sm" onclick="modalInv()"><i class="fas fa-plus"></i> Agregar</button></div>
    ${rows?`<div class="table-wrapper"><table><thead><tr><th>Código</th><th>Producto</th><th>Fecha</th><th>Entrada</th><th>Salida</th><th>Existencia</th><th>Costo Unit.</th><th>Costo Total</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-boxes-stacked"></i><p>Sin productos registrados</p></div>'}
  </div>`;
}
function modalInv(){
  openModal('Nuevo Movimiento Inventario',`<div class="form-grid">
    <div class="form-group"><label>Código</label><input id="inv_cod"></div>
    <div class="form-group"><label>Producto</label><input id="inv_prod"></div>
    <div class="form-group"><label>Fecha</label><input type="date" id="inv_fecha" value="${today()}"></div>
    <div class="form-group"><label>Entrada</label><input type="number" id="inv_ent" value="0" min="0"></div>
    <div class="form-group"><label>Salida</label><input type="number" id="inv_sal" value="0" min="0"></div>
    <div class="form-group"><label>Existencia</label><input type="number" id="inv_exi" min="0"></div>
    <div class="form-group"><label>Costo Unitario US$</label><input type="number" id="inv_cu" step="0.01" min="0"></div>
  </div>`,`<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="saveInv()">Guardar</button>`);
}
function saveInv(){
  const db=getDB();
  db.inventario.push({codigo:document.getElementById('inv_cod').value,producto:document.getElementById('inv_prod').value,fecha:document.getElementById('inv_fecha').value,entrada:+document.getElementById('inv_ent').value,salida:+document.getElementById('inv_sal').value,existencia:+document.getElementById('inv_exi').value,costoUnit:+document.getElementById('inv_cu').value});
  saveDB(db);closeModal();navigateTo('inventario');toast('Inventario actualizado','success');
}
function delInv(i){if(!confirm('¿Eliminar?'))return;const db=getDB();db.inventario.splice(i,1);saveDB(db);navigateTo('inventario');toast('Eliminado','success');}

function renderActivos() {
  const db=getDB();
  let rows=db.activos.map((a,i)=>{
    const depMes=a.vidaUtil>0?a.costo/a.vidaUtil/12:0;
    const meses=Math.floor((Date.now()-new Date(a.fechaCompra+'T00:00:00').getTime())/(1000*60*60*24*30));
    const depAcum=Math.min(depMes*meses,a.costo);
    const valLibros=a.costo-depAcum;
    return `<tr><td><code>${a.codigo}</code></td><td>${a.descripcion}</td><td>${fmtDate(a.fechaCompra)}</td><td style="text-align:right">$${fmt(a.costo)}</td><td>${a.vidaUtil} años</td><td style="text-align:right">$${fmt(depMes)}</td><td style="text-align:right">$${fmt(depAcum)}</td><td style="text-align:right;font-weight:700">$${fmt(valLibros)}</td><td><button class="btn btn-sm btn-danger" onclick="delAct(${i})"><i class="fas fa-trash"></i></button></td></tr>`;
  }).join('');
  return `<div class="section-intro"><p>Control de activo fijo — Código, costo, vida útil, depreciación y valor en libros (Anexo 13.5).</p></div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-truck"></i> Activo Fijo</h2><button class="btn btn-primary btn-sm" onclick="modalAct()"><i class="fas fa-plus"></i> Agregar</button></div>
    ${rows?`<div class="table-wrapper"><table><thead><tr><th>Código</th><th>Descripción</th><th>Fecha Compra</th><th>Costo</th><th>Vida Útil</th><th>Dep. Mensual</th><th>Dep. Acumulada</th><th>Valor Libros</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-truck"></i><p>Sin activos registrados</p></div>'}
  </div>`;
}
function modalAct(){
  openModal('Nuevo Activo Fijo',`<div class="form-grid">
    <div class="form-group"><label>Código</label><input id="act_cod"></div>
    <div class="form-group"><label>Descripción</label><input id="act_desc"></div>
    <div class="form-group"><label>Fecha Compra</label><input type="date" id="act_fecha" value="${today()}"></div>
    <div class="form-group"><label>Costo US$</label><input type="number" id="act_costo" step="0.01" min="0"></div>
    <div class="form-group"><label>Vida Útil (años)</label><input type="number" id="act_vida" min="1" value="5"></div>
  </div>`,`<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="saveAct()">Guardar</button>`);
}
function saveAct(){
  const db=getDB();
  db.activos.push({codigo:document.getElementById('act_cod').value,descripcion:document.getElementById('act_desc').value,fechaCompra:document.getElementById('act_fecha').value,costo:+document.getElementById('act_costo').value,vidaUtil:+document.getElementById('act_vida').value});
  saveDB(db);closeModal();navigateTo('activos');toast('Activo registrado','success');
}
function delAct(i){if(!confirm('¿Eliminar?'))return;const db=getDB();db.activos.splice(i,1);saveDB(db);navigateTo('activos');toast('Eliminado','success');}

function renderCxC() {
  const db=getDB();
  let rows=db.cxc.map((c,i)=>{
    const dias=Math.max(0,Math.floor((Date.now()-new Date(c.vencimiento+'T00:00:00').getTime())/(1000*60*60*24)));
    return `<tr><td>${c.cliente}</td><td>${c.documento}</td><td>${fmtDate(c.fecha)}</td><td>${fmtDate(c.vencimiento)}</td><td style="text-align:right">$${fmt(c.monto)}</td><td style="text-align:right">$${fmt(c.saldo)}</td><td style="color:${dias>30?'var(--danger)':dias>0?'var(--warning)':'var(--success)'}">${dias>0?dias+' días':'Vigente'}</td><td><button class="btn btn-sm btn-danger" onclick="delCxC(${i})"><i class="fas fa-trash"></i></button></td></tr>`;
  }).join('');
  return `<div class="section-intro"><p>Control de cuentas por cobrar — Clientes, antigüedad de saldos y gestión de cobro (Anexo 13.3).</p></div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-hand-holding-dollar"></i> Cuentas por Cobrar</h2><button class="btn btn-primary btn-sm" onclick="modalCxC()"><i class="fas fa-plus"></i> Agregar</button></div>
    ${rows?`<div class="table-wrapper"><table><thead><tr><th>Cliente</th><th>Documento</th><th>Fecha</th><th>Vencimiento</th><th>Monto</th><th>Saldo</th><th>Estado</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-hand-holding-dollar"></i><p>Sin cuentas por cobrar</p></div>'}
  </div>`;
}
function modalCxC(){
  openModal('Nueva Cuenta por Cobrar',`<div class="form-grid">
    <div class="form-group"><label>Cliente</label><input id="cxc_cli"></div>
    <div class="form-group"><label>Documento</label><input id="cxc_doc"></div>
    <div class="form-group"><label>Fecha</label><input type="date" id="cxc_fecha" value="${today()}"></div>
    <div class="form-group"><label>Vencimiento</label><input type="date" id="cxc_venc"></div>
    <div class="form-group"><label>Monto US$</label><input type="number" id="cxc_monto" step="0.01"></div>
    <div class="form-group"><label>Saldo US$</label><input type="number" id="cxc_saldo" step="0.01"></div>
  </div>`,`<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="saveCxC()">Guardar</button>`);
}
function saveCxC(){const db=getDB();db.cxc.push({cliente:document.getElementById('cxc_cli').value,documento:document.getElementById('cxc_doc').value,fecha:document.getElementById('cxc_fecha').value,vencimiento:document.getElementById('cxc_venc').value,monto:+document.getElementById('cxc_monto').value,saldo:+document.getElementById('cxc_saldo').value});saveDB(db);closeModal();navigateTo('cxc');toast('Registrado','success');}
function delCxC(i){if(!confirm('¿Eliminar?'))return;const db=getDB();db.cxc.splice(i,1);saveDB(db);navigateTo('cxc');toast('Eliminado','success');}

function renderCxP() {
  const db=getDB();
  let rows=db.cxp.map((c,i)=>`<tr><td>${c.proveedor}</td><td>${c.documento}</td><td>${fmtDate(c.fecha)}</td><td>${fmtDate(c.vencimiento)}</td><td style="text-align:right">$${fmt(c.monto)}</td><td style="text-align:right">$${fmt(c.saldo)}</td><td><button class="btn btn-sm btn-danger" onclick="delCxP(${i})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
  return `<div class="section-intro"><p>Auxiliar de cuentas por pagar — Proveedores, vencimientos, pagos y retenciones (Sección 5).</p></div>
  <div class="card"><div class="card-header"><h2><i class="fas fa-file-invoice"></i> Cuentas por Pagar</h2><button class="btn btn-primary btn-sm" onclick="modalCxP()"><i class="fas fa-plus"></i> Agregar</button></div>
    ${rows?`<div class="table-wrapper"><table><thead><tr><th>Proveedor</th><th>Documento</th><th>Fecha</th><th>Vencimiento</th><th>Monto</th><th>Saldo</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-file-invoice"></i><p>Sin cuentas por pagar</p></div>'}
  </div>`;
}
function modalCxP(){
  openModal('Nueva Cuenta por Pagar',`<div class="form-grid">
    <div class="form-group"><label>Proveedor</label><input id="cxp_prov"></div>
    <div class="form-group"><label>Documento</label><input id="cxp_doc"></div>
    <div class="form-group"><label>Fecha</label><input type="date" id="cxp_fecha" value="${today()}"></div>
    <div class="form-group"><label>Vencimiento</label><input type="date" id="cxp_venc"></div>
    <div class="form-group"><label>Monto US$</label><input type="number" id="cxp_monto" step="0.01"></div>
    <div class="form-group"><label>Saldo US$</label><input type="number" id="cxp_saldo" step="0.01"></div>
  </div>`,`<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="saveCxP()">Guardar</button>`);
}
function saveCxP(){const db=getDB();db.cxp.push({proveedor:document.getElementById('cxp_prov').value,documento:document.getElementById('cxp_doc').value,fecha:document.getElementById('cxp_fecha').value,vencimiento:document.getElementById('cxp_venc').value,monto:+document.getElementById('cxp_monto').value,saldo:+document.getElementById('cxp_saldo').value});saveDB(db);closeModal();navigateTo('cxp');toast('Registrado','success');}
function delCxP(i){if(!confirm('¿Eliminar?'))return;const db=getDB();db.cxp.splice(i,1);saveDB(db);navigateTo('cxp');toast('Eliminado','success');}
