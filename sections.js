// ===== SECTION RENDERERS =====

function renderDashboard() {
  const db = getDB();
  const saldos = calcSaldos(db);
  let totalActivo=0, totalPasivo=0, totalPatrimonio=0, totalIngresos=0, totalCostos=0, totalGastos=0;
  Object.entries(saldos).forEach(([cod, s]) => {
    const saldo = getSaldo(s);
    if (s.clase==='1') totalActivo += (s.debe - s.haber);
    else if (s.clase==='2') totalPasivo += (s.haber - s.debe);
    else if (s.clase==='3') totalPatrimonio += (s.haber - s.debe);
    else if (s.clase==='4') totalIngresos += (s.haber - s.debe);
    else if (s.clase==='5') totalCostos += (s.debe - s.haber);
    else if (s.clase==='6') totalGastos += (s.debe - s.haber);
  });
  const utilidad = totalIngresos - totalCostos - totalGastos;
  return `
    <div class="section-intro"><p><strong>Sistema Contable para Empresa Privada — El Salvador.</strong> Base de acumulación (devengo), moneda US$, marco NIIF para las PYMES. Ejercicio fiscal: 1 enero al 31 diciembre.</p></div>
    <div class="stats-grid">
      <div class="stat-card blue"><div class="stat-label">Activo Total</div><div class="stat-value">$${fmt(totalActivo)}</div><div class="stat-sub">${db.partidas.length} partidas registradas</div></div>
      <div class="stat-card red"><div class="stat-label">Pasivo Total</div><div class="stat-value">$${fmt(totalPasivo)}</div></div>
      <div class="stat-card purple"><div class="stat-label">Patrimonio</div><div class="stat-value">$${fmt(totalPatrimonio)}</div></div>
      <div class="stat-card green"><div class="stat-label">Ingresos</div><div class="stat-value">$${fmt(totalIngresos)}</div></div>
      <div class="stat-card orange"><div class="stat-label">Costos + Gastos</div><div class="stat-value">$${fmt(totalCostos + totalGastos)}</div></div>
      <div class="stat-card ${utilidad>=0?'green':'red'}"><div class="stat-label">Utilidad / Pérdida</div><div class="stat-value">$${fmt(utilidad)}</div></div>
    </div>
    <div class="card"><div class="card-header"><h2><i class="fas fa-shield-halved"></i> Controles Internos Mínimos</h2></div>
      <div class="table-wrapper"><table><thead><tr><th>Área</th><th>Control mínimo</th><th>Frecuencia</th></tr></thead><tbody>
      ${CONTROLES_INTERNOS.map(c=>`<tr><td><strong>${c.area}</strong></td><td>${c.control}</td><td>${c.freq}</td></tr>`).join('')}
      </tbody></table></div>
    </div>`;
}

function renderEmpresa() {
  const db = getDB();
  const e = db.empresa;
  return `
    <div class="section-intro"><p>Datos generales de la entidad según sección 3 del sistema contable.</p></div>
    <div class="card"><div class="card-header"><h2><i class="fas fa-building"></i> Datos de la Empresa</h2></div>
      <div class="form-grid">
        <div class="form-group"><label>Nombre o Razón Social</label><input id="emp_nombre" value="${e.nombre||''}"></div>
        <div class="form-group"><label>NIT</label><input id="emp_nit" value="${e.nit||''}"></div>
        <div class="form-group"><label>NRC</label><input id="emp_nrc" value="${e.nrc||''}"></div>
        <div class="form-group"><label>Giro Económico</label><input id="emp_giro" value="${e.giro||''}"></div>
        <div class="form-group"><label>Domicilio</label><input id="emp_domicilio" value="${e.domicilio||''}"></div>
        <div class="form-group"><label>Tipo de Entidad</label><select id="emp_tipo"><option ${e.tipo==='Sociedad mercantil'?'selected':''}>Sociedad mercantil</option><option ${e.tipo==='Comerciante individual'?'selected':''}>Comerciante individual</option><option ${e.tipo==='Otra'?'selected':''}>Otra</option></select></div>
        <div class="form-group"><label>Contador Responsable</label><input id="emp_contador" value="${e.contador||''}"></div>
        <div class="form-group"><label>Auditor Externo/Fiscal</label><input id="emp_auditor" value="${e.auditor||''}"></div>
        <div class="form-group"><label>Marco Contable</label><select id="emp_marco"><option ${e.marco==='NIIF para las PYMES'?'selected':''}>NIIF para las PYMES</option><option ${e.marco==='NIIF completas'?'selected':''}>NIIF completas</option></select></div>
        <div class="form-group"><label>Sistema de Registro</label><select id="emp_sistema"><option ${e.sistema==='Computarizado'?'selected':''}>Computarizado</option><option ${e.sistema==='Manual'?'selected':''}>Manual</option><option ${e.sistema==='Mixto'?'selected':''}>Mixto</option></select></div>
      </div>
      <div style="margin-top:20px"><button class="btn btn-primary" onclick="guardarEmpresa()"><i class="fas fa-save"></i> Guardar</button></div>
    </div>`;
}

function guardarEmpresa() {
  const db = getDB();
  ['nombre','nit','nrc','giro','domicilio','tipo','contador','auditor','marco','sistema'].forEach(f => {
    db.empresa[f] = document.getElementById('emp_'+f).value;
  });
  saveDB(db);
  document.getElementById('empresaNombre').textContent = db.empresa.nombre || 'Sin empresa';
  toast('Datos de empresa guardados', 'success');
}

function renderCatalogo() {
  const db = getDB();
  const clases = {'1':'ACTIVO','2':'PASIVO','3':'PATRIMONIO','4':'INGRESOS','5':'COSTOS','6':'GASTOS','7':'CIERRE','8':'ORDEN'};
  let rows = '';
  let lastClase = '';
  db.catalogo.forEach(c => {
    if (c.clase !== lastClase) {
      rows += `<tr style="background:var(--bg-secondary)"><td colspan="5" style="font-weight:700;color:var(--accent);padding:14px">${c.clase} — ${clases[c.clase]||''}</td></tr>`;
      lastClase = c.clase;
    }
    rows += `<tr><td><code>${c.codigo}</code></td><td>${c.nombre}</td><td>${c.naturaleza}</td><td>${c.uso}</td><td><button class="btn btn-sm btn-secondary" onclick="eliminarCuenta('${c.codigo}')"><i class="fas fa-trash"></i></button></td></tr>`;
  });
  return `
    <div class="section-intro"><p>Catálogo de cuentas codificado con cinco niveles: clase, grupo, cuenta, subcuenta y auxiliar.</p></div>
    <div class="card"><div class="card-header"><h2><i class="fas fa-list-ol"></i> Catálogo de Cuentas</h2><button class="btn btn-primary btn-sm" onclick="modalNuevaCuenta()"><i class="fas fa-plus"></i> Nueva Cuenta</button></div>
      <div class="table-wrapper"><table><thead><tr><th>Código</th><th>Nombre</th><th>Naturaleza</th><th>Uso</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>`;
}

function modalNuevaCuenta() {
  openModal('Nueva Cuenta',`
    <div class="form-grid">
      <div class="form-group"><label>Código</label><input id="nc_codigo" placeholder="Ej: 110701"></div>
      <div class="form-group"><label>Nombre</label><input id="nc_nombre"></div>
      <div class="form-group"><label>Naturaleza</label><select id="nc_nat"><option>Débito</option><option>Crédito</option><option>Variable</option></select></div>
      <div class="form-group"><label>Uso</label><input id="nc_uso"></div>
      <div class="form-group"><label>Grupo</label><input id="nc_grupo" placeholder="Ej: Activo corriente"></div>
    </div>`,
    `<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="agregarCuenta()">Agregar</button>`
  );
}

function agregarCuenta() {
  const db = getDB();
  const codigo = document.getElementById('nc_codigo').value.trim();
  if (!codigo) return toast('Ingrese código', 'error');
  if (db.catalogo.find(c=>c.codigo===codigo)) return toast('Código ya existe', 'error');
  const clase = codigo[0];
  db.catalogo.push({ codigo, nombre:document.getElementById('nc_nombre').value, naturaleza:document.getElementById('nc_nat').value, uso:document.getElementById('nc_uso').value, grupo:document.getElementById('nc_grupo').value, clase });
  db.catalogo.sort((a,b) => a.codigo.localeCompare(b.codigo));
  saveDB(db);
  closeModal();
  navigateTo('catalogo');
  toast('Cuenta agregada', 'success');
}

function eliminarCuenta(codigo) {
  if (!confirm('¿Eliminar cuenta ' + codigo + '?')) return;
  const db = getDB();
  db.catalogo = db.catalogo.filter(c => c.codigo !== codigo);
  saveDB(db);
  navigateTo('catalogo');
  toast('Cuenta eliminada', 'success');
}

function renderDiario() {
  const db = getDB();
  let rows = '';
  db.partidas.forEach((p, i) => {
    const totalD = p.lineas.reduce((s,l) => s + (l.debe||0), 0);
    const totalH = p.lineas.reduce((s,l) => s + (l.haber||0), 0);
    const bal = Math.abs(totalD - totalH) < 0.01;
    rows += `<tr>
      <td>${i+1}</td><td>${fmtDate(p.fecha)}</td><td>${p.concepto}</td>
      <td style="text-align:right">$${fmt(totalD)}</td><td style="text-align:right">$${fmt(totalH)}</td>
      <td><span class="status ${bal?'ok':'bad'}">${bal?'Cuadrada':'Descuadrada'}</span></td>
      <td><button class="btn btn-sm btn-secondary" onclick="verPartida('${p.id}')"><i class="fas fa-eye"></i></button> <button class="btn btn-sm btn-danger" onclick="eliminarPartida('${p.id}')"><i class="fas fa-trash"></i></button></td>
    </tr>`;
  });
  return `
    <div class="section-intro"><p>Libro Diario — Registro cronológico de operaciones mediante partidas con debe y haber (Sección 5).</p></div>
    <div class="card"><div class="card-header"><h2><i class="fas fa-book"></i> Libro Diario</h2><button class="btn btn-primary btn-sm" onclick="modalNuevaPartida()"><i class="fas fa-plus"></i> Nueva Partida</button></div>
      ${db.partidas.length === 0 ? '<div class="empty-state"><i class="fas fa-book"></i><p>No hay partidas registradas</p></div>' :
      `<div class="table-wrapper"><table><thead><tr><th>#</th><th>Fecha</th><th>Concepto</th><th>Debe</th><th>Haber</th><th>Estado</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`}
    </div>`;
}

function modalNuevaPartida() {
  const db = getDB();
  const opts = db.catalogo.map(c => `<option value="${c.codigo}">${c.codigo} — ${c.nombre}</option>`).join('');
  openModal('Nueva Partida Contable', `
    <div class="form-grid" style="margin-bottom:16px">
      <div class="form-group"><label>Fecha</label><input type="date" id="np_fecha" value="${today()}"></div>
      <div class="form-group"><label>Concepto / Referencia</label><input id="np_concepto" placeholder="Descripción de la operación"></div>
    </div>
    <h4 style="margin-bottom:10px;color:var(--text-secondary)">Líneas de la partida</h4>
    <div id="np_lineas"></div>
    <button class="btn btn-secondary btn-sm" onclick="agregarLineaPartida()" style="margin-top:8px"><i class="fas fa-plus"></i> Agregar Línea</button>
    <div style="margin-top:14px;display:flex;gap:20px">
      <span>Total Debe: <strong id="np_totalD">$0.00</strong></span>
      <span>Total Haber: <strong id="np_totalH">$0.00</strong></span>
    </div>`,
    `<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" onclick="guardarPartida()">Guardar Partida</button>`
  );
  agregarLineaPartida();
  agregarLineaPartida();
}

let lineaCount = 0;
function agregarLineaPartida() {
  const db = getDB();
  const opts = db.catalogo.map(c => `<option value="${c.codigo}">${c.codigo} — ${c.nombre}</option>`).join('');
  const div = document.createElement('div');
  div.className = 'form-row';
  div.style.marginBottom = '8px';
  div.innerHTML = `
    <div class="form-group" style="flex:2"><select class="np-cuenta">${opts}</select></div>
    <div class="form-group" style="flex:1"><input type="number" class="np-debe" placeholder="Debe" step="0.01" min="0" oninput="recalcPartida()"></div>
    <div class="form-group" style="flex:1"><input type="number" class="np-haber" placeholder="Haber" step="0.01" min="0" oninput="recalcPartida()"></div>
    <button class="btn btn-sm btn-danger" onclick="this.parentElement.remove();recalcPartida()"><i class="fas fa-times"></i></button>`;
  document.getElementById('np_lineas').appendChild(div);
}

function recalcPartida() {
  let d=0, h=0;
  document.querySelectorAll('.np-debe').forEach(el => d += parseFloat(el.value||0));
  document.querySelectorAll('.np-haber').forEach(el => h += parseFloat(el.value||0));
  document.getElementById('np_totalD').textContent = '$' + fmt(d);
  document.getElementById('np_totalH').textContent = '$' + fmt(h);
}

function guardarPartida() {
  const db = getDB();
  const fecha = document.getElementById('np_fecha').value;
  const concepto = document.getElementById('np_concepto').value;
  if (!fecha || !concepto) return toast('Complete fecha y concepto', 'error');
  const lineas = [];
  const rows = document.querySelectorAll('#np_lineas .form-row');
  rows.forEach(r => {
    const cuenta = r.querySelector('.np-cuenta').value;
    const debe = parseFloat(r.querySelector('.np-debe').value || 0);
    const haber = parseFloat(r.querySelector('.np-haber').value || 0);
    if (debe > 0 || haber > 0) {
      const ct = db.catalogo.find(c=>c.codigo===cuenta);
      lineas.push({ cuenta, cuentaNombre: ct?ct.nombre:cuenta, debe, haber });
    }
  });
  if (lineas.length < 2) return toast('Mínimo 2 líneas', 'error');
  const totalD = lineas.reduce((s,l)=>s+l.debe,0);
  const totalH = lineas.reduce((s,l)=>s+l.haber,0);
  if (Math.abs(totalD - totalH) > 0.01) return toast('La partida está descuadrada', 'error');
  db.partidas.push({ id: genId(), fecha, concepto, lineas });
  saveDB(db);
  closeModal();
  navigateTo('diario');
  toast('Partida registrada', 'success');
}

function verPartida(id) {
  const db = getDB();
  const p = db.partidas.find(x=>x.id===id);
  if (!p) return;
  let rows = p.lineas.map(l => `<tr><td><code>${l.cuenta}</code></td><td>${l.cuentaNombre}</td><td style="text-align:right">$${fmt(l.debe)}</td><td style="text-align:right">$${fmt(l.haber)}</td></tr>`).join('');
  const totalD = p.lineas.reduce((s,l)=>s+l.debe,0);
  const totalH = p.lineas.reduce((s,l)=>s+l.haber,0);
  rows += `<tr style="font-weight:700"><td colspan="2">TOTALES</td><td style="text-align:right">$${fmt(totalD)}</td><td style="text-align:right">$${fmt(totalH)}</td></tr>`;
  openModal(`Partida — ${fmtDate(p.fecha)}`, `<p style="margin-bottom:12px;color:var(--text-secondary)"><strong>Concepto:</strong> ${p.concepto}</p><div class="table-wrapper"><table><thead><tr><th>Código</th><th>Cuenta</th><th>Debe</th><th>Haber</th></tr></thead><tbody>${rows}</tbody></table></div>`,
    `<button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>`);
}

function eliminarPartida(id) {
  if (!confirm('¿Eliminar partida?')) return;
  const db = getDB();
  db.partidas = db.partidas.filter(p=>p.id!==id);
  saveDB(db);
  navigateTo('diario');
  toast('Partida eliminada', 'success');
}

function renderMayor() {
  const db = getDB();
  const saldos = calcSaldos(db);
  let rows = '';
  Object.entries(saldos).forEach(([cod, s]) => {
    if (s.debe === 0 && s.haber === 0) return;
    const saldo = getSaldo(s);
    rows += `<tr><td><code>${cod}</code></td><td>${s.nombre}</td><td style="text-align:right">$${fmt(s.debe)}</td><td style="text-align:right">$${fmt(s.haber)}</td><td style="text-align:right;font-weight:700">$${fmt(Math.abs(saldo))}</td><td>${saldo>=0?s.naturaleza:'Contrario'}</td></tr>`;
  });
  return `
    <div class="section-intro"><p>Libro Mayor — Acumula movimientos por cuenta y determina saldos (Sección 5).</p></div>
    <div class="card"><div class="card-header"><h2><i class="fas fa-book-open"></i> Libro Mayor</h2></div>
      ${rows?`<div class="table-wrapper"><table><thead><tr><th>Código</th><th>Cuenta</th><th>Debe</th><th>Haber</th><th>Saldo</th><th>Naturaleza</th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-book-open"></i><p>Sin movimientos. Registre partidas en el Libro Diario.</p></div>'}
    </div>`;
}

function renderBalanza() {
  const db = getDB();
  const saldos = calcSaldos(db);
  let rows = '', totalD=0, totalH=0, totalSD=0, totalSH=0;
  Object.entries(saldos).forEach(([cod, s]) => {
    if (s.debe===0 && s.haber===0) return;
    totalD += s.debe; totalH += s.haber;
    const saldo = s.debe - s.haber;
    const sd = saldo > 0 ? saldo : 0;
    const sh = saldo < 0 ? Math.abs(saldo) : 0;
    totalSD += sd; totalSH += sh;
    rows += `<tr><td><code>${cod}</code></td><td>${s.nombre}</td><td style="text-align:right">$${fmt(s.debe)}</td><td style="text-align:right">$${fmt(s.haber)}</td><td style="text-align:right">$${fmt(sd)}</td><td style="text-align:right">$${fmt(sh)}</td></tr>`;
  });
  rows += `<tr style="font-weight:700;background:var(--bg-secondary)"><td colspan="2">TOTALES</td><td style="text-align:right">$${fmt(totalD)}</td><td style="text-align:right">$${fmt(totalH)}</td><td style="text-align:right">$${fmt(totalSD)}</td><td style="text-align:right">$${fmt(totalSH)}</td></tr>`;
  const cuadra = Math.abs(totalD - totalH) < 0.01;
  return `
    <div class="section-intro"><p>Balanza de comprobación — Verifica que la suma de débitos iguale la suma de créditos.</p></div>
    <div class="card"><div class="card-header"><h2><i class="fas fa-scale-balanced"></i> Balanza de Comprobación</h2><span class="status ${cuadra?'ok':'bad'}">${cuadra?'Cuadrada':'Descuadrada'}</span></div>
      ${rows?`<div class="table-wrapper"><table><thead><tr><th>Código</th><th>Cuenta</th><th>Debe</th><th>Haber</th><th>Saldo Deudor</th><th>Saldo Acreedor</th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty-state"><i class="fas fa-scale-balanced"></i><p>Sin datos</p></div>'}
    </div>`;
}
