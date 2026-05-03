// ===== STORAGE & UTILITY FUNCTIONS =====
const DB_KEY = 'contasv_data';

function loadDB() {
  try {
    const d = localStorage.getItem(DB_KEY);
    return d ? JSON.parse(d) : null;
  } catch { return null; }
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function getDB() {
  let db = loadDB();
  if (!db) {
    db = {
      empresa: { nombre:'', nit:'', nrc:'', giro:'', domicilio:'', tipo:'Sociedad mercantil', contador:'', auditor:'', marco:'NIIF para las PYMES', sistema:'Computarizado' },
      catalogo: JSON.parse(JSON.stringify(CATALOGO_DEFAULT)),
      partidas: [],
      inventario: [],
      activos: [],
      cxc: [],
      cxp: [],
      conciliaciones: [],
      planilla: [],
      cierreMensual: {},
      cierreAnual: {}
    };
    saveDB(db);
  }
  return db;
}

function genId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); }
function fmt(n) { return new Intl.NumberFormat('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 }).format(n || 0); }
function fmtDate(d) { if (!d) return ''; const dt = new Date(d + 'T00:00:00'); return dt.toLocaleDateString('es-SV'); }
function today() { return new Date().toISOString().slice(0,10); }

function toast(msg, type='info') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':type==='error'?'exclamation-circle':'info-circle'}"></i>${msg}`;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
}

function openModal(title, bodyHtml, footerHtml='') {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalFooter').innerHTML = footerHtml;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

// ===== SALDO CALCULATION =====
function calcSaldos(db) {
  const saldos = {};
  db.catalogo.forEach(c => { saldos[c.codigo] = { debe:0, haber:0, nombre:c.nombre, naturaleza:c.naturaleza, clase:c.clase, grupo:c.grupo }; });
  db.partidas.forEach(p => {
    p.lineas.forEach(l => {
      if (!saldos[l.cuenta]) saldos[l.cuenta] = { debe:0, haber:0, nombre:l.cuentaNombre||l.cuenta, naturaleza:'Débito', clase:'', grupo:'' };
      saldos[l.cuenta].debe += (l.debe||0);
      saldos[l.cuenta].haber += (l.haber||0);
    });
  });
  return saldos;
}

function getSaldo(s) {
  if (s.naturaleza === 'Débito') return s.debe - s.haber;
  return s.haber - s.debe;
}
