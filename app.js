const STORAGE_KEY = "contaSV.state.v1";
const moneyFormatter = new Intl.NumberFormat("es-SV", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
});
const numberFormatter = new Intl.NumberFormat("es-SV", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});
const shortDateFormatter = new Intl.DateTimeFormat("es-SV", {
    year: "numeric",
    month: "short",
    day: "numeric",
});

const PAGE_TITLES = {
    dashboard: "Resumen ejecutivo",
    empresa: "Empresa y políticas",
    marco: "Marco normativo",
    catalogo: "Catálogo de cuentas",
    diario: "Libro diario",
    mayor: "Libro mayor",
    balanza: "Balanza de comprobación",
    estados: "Estados financieros",
    inventario: "Inventario y kardex",
    activos: "Activo fijo",
    cxc: "Cuentas por cobrar",
    cxp: "Cuentas por pagar",
    bancos: "Bancos y conciliaciones",
    iva: "Control de IVA",
    planilla: "Planilla y obligaciones",
    controles: "Controles internos",
    cierre: "Cierre mensual y anual",
    anexos: "Anexos y formatos",
};

const DEFAULT_ACCOUNTS = [
    { code: "1", name: "ACTIVO", nature: "", usage: "Clase principal", postable: false },
    { code: "11", name: "Activo corriente", nature: "", usage: "Grupo", postable: false },
    { code: "110101", name: "Caja general", nature: "Debito", usage: "Efectivo en caja.", postable: true },
    { code: "110102", name: "Caja chica", nature: "Debito", usage: "Fondo fijo para gastos menores.", postable: true },
    { code: "110201", name: "Bancos", nature: "Debito", usage: "Cuentas bancarias en US$.", postable: true },
    { code: "110401", name: "Clientes nacionales", nature: "Debito", usage: "Ventas al crédito pendientes.", postable: true },
    { code: "110402", name: "Documentos por cobrar", nature: "Debito", usage: "Letras, pagarés u otros documentos.", postable: true },
    { code: "110403", name: "Estimación para incobrables", nature: "Credito", usage: "Estimación de pérdida por cobro dudoso.", postable: true },
    { code: "110501", name: "Inventario de mercaderías", nature: "Debito", usage: "Bienes destinados a la venta.", postable: true },
    { code: "110601", name: "IVA crédito fiscal", nature: "Debito", usage: "IVA deducible en compras.", postable: true },
    { code: "110602", name: "Pago a cuenta ISR", nature: "Debito", usage: "Anticipo de renta.", postable: true },
    { code: "110603", name: "Retenciones ISR a favor", nature: "Debito", usage: "Retenciones sufridas acreditables.", postable: true },
    { code: "12", name: "Activo no corriente", nature: "", usage: "Grupo", postable: false },
    { code: "120101", name: "Terrenos", nature: "Debito", usage: "Terrenos propiedad de la empresa.", postable: true },
    { code: "120102", name: "Edificios", nature: "Debito", usage: "Construcciones y locales.", postable: true },
    { code: "120103", name: "Mobiliario y equipo", nature: "Debito", usage: "Muebles y equipo administrativo.", postable: true },
    { code: "120104", name: "Equipo de transporte", nature: "Debito", usage: "Vehículos de la empresa.", postable: true },
    { code: "120105", name: "Equipo de cómputo", nature: "Debito", usage: "Computadoras y periféricos.", postable: true },
    { code: "120199", name: "Depreciación acumulada PPE", nature: "Credito", usage: "Depreciación acumulada de activos fijos.", postable: true },
    { code: "2", name: "PASIVO", nature: "", usage: "Clase principal", postable: false },
    { code: "21", name: "Pasivo corriente", nature: "", usage: "Grupo", postable: false },
    { code: "210101", name: "Proveedores nacionales", nature: "Credito", usage: "Compras al crédito.", postable: true },
    { code: "210102", name: "Documentos por pagar", nature: "Credito", usage: "Obligaciones documentadas.", postable: true },
    { code: "210201", name: "IVA débito fiscal", nature: "Credito", usage: "IVA generado en ventas.", postable: true },
    { code: "210202", name: "IVA por pagar", nature: "Credito", usage: "Saldo mensual de IVA.", postable: true },
    { code: "210203", name: "ISR retenido por pagar", nature: "Credito", usage: "Retenciones de renta practicadas.", postable: true },
    { code: "210204", name: "Pago a cuenta por pagar", nature: "Credito", usage: "Pago mensual a cuenta.", postable: true },
    { code: "210301", name: "Sueldos por pagar", nature: "Credito", usage: "Remuneraciones pendientes.", postable: true },
    { code: "210302", name: "ISSS por pagar", nature: "Credito", usage: "Aportes pendientes.", postable: true },
    { code: "210303", name: "AFP por pagar", nature: "Credito", usage: "Aportes pendientes.", postable: true },
    { code: "210304", name: "Vacaciones por pagar", nature: "Credito", usage: "Provisión de vacaciones.", postable: true },
    { code: "210305", name: "Aguinaldo por pagar", nature: "Credito", usage: "Provisión de aguinaldo.", postable: true },
    { code: "22", name: "Pasivo no corriente", nature: "", usage: "Grupo", postable: false },
    { code: "220101", name: "Préstamos bancarios L/P", nature: "Credito", usage: "Deuda financiera a largo plazo.", postable: true },
    { code: "3", name: "PATRIMONIO", nature: "", usage: "Clase principal", postable: false },
    { code: "310101", name: "Capital social", nature: "Credito", usage: "Aportes de socios/accionistas.", postable: true },
    { code: "310201", name: "Reserva legal", nature: "Credito", usage: "Reserva legal mercantil.", postable: true },
    { code: "310301", name: "Utilidades retenidas", nature: "Credito", usage: "Resultados acumulados positivos.", postable: true },
    { code: "310401", name: "Pérdidas acumuladas", nature: "Debito", usage: "Resultados acumulados negativos.", postable: true },
    { code: "4", name: "INGRESOS", nature: "", usage: "Clase principal", postable: false },
    { code: "410101", name: "Ventas gravadas", nature: "Credito", usage: "Ventas sujetas a IVA.", postable: true },
    { code: "410102", name: "Ventas exentas", nature: "Credito", usage: "Ventas exentas o no sujetas según ley.", postable: true },
    { code: "410201", name: "Devoluciones sobre ventas", nature: "Debito", usage: "Reversión de ventas.", postable: true },
    { code: "420101", name: "Ingresos por servicios", nature: "Credito", usage: "Prestación de servicios.", postable: true },
    { code: "430101", name: "Otros ingresos", nature: "Credito", usage: "Ingresos no ordinarios.", postable: true },
    { code: "5", name: "COSTOS", nature: "", usage: "Clase principal", postable: false },
    { code: "510101", name: "Costo de ventas", nature: "Debito", usage: "Costo de mercadería vendida.", postable: true },
    { code: "510201", name: "Compras", nature: "Debito", usage: "Compras si se usa sistema periódico.", postable: true },
    { code: "510202", name: "Devoluciones sobre compras", nature: "Credito", usage: "Reversión de compras.", postable: true },
    { code: "6", name: "GASTOS", nature: "", usage: "Clase principal", postable: false },
    { code: "610101", name: "Sueldos administrativos", nature: "Debito", usage: "Remuneraciones administrativas.", postable: true },
    { code: "610102", name: "Alquileres", nature: "Debito", usage: "Arrendamientos.", postable: true },
    { code: "610103", name: "Servicios básicos", nature: "Debito", usage: "Energía, agua, internet, telefonía.", postable: true },
    { code: "610104", name: "Papelería y útiles", nature: "Debito", usage: "Materiales administrativos.", postable: true },
    { code: "610105", name: "Depreciación administrativa", nature: "Debito", usage: "Depreciación de activos administrativos.", postable: true },
    { code: "610106", name: "ISSS patronal", nature: "Debito", usage: "Gasto patronal de seguridad social.", postable: true },
    { code: "610107", name: "AFP patronal", nature: "Debito", usage: "Gasto patronal de pensiones.", postable: true },
    { code: "620101", name: "Sueldos de venta", nature: "Debito", usage: "Remuneraciones comerciales.", postable: true },
    { code: "620102", name: "Publicidad y promoción", nature: "Debito", usage: "Mercadeo y promoción.", postable: true },
    { code: "620103", name: "Fletes sobre ventas", nature: "Debito", usage: "Transporte por ventas.", postable: true },
    { code: "630101", name: "Intereses bancarios", nature: "Debito", usage: "Intereses de préstamos.", postable: true },
    { code: "630102", name: "Comisiones bancarias", nature: "Debito", usage: "Comisiones y cargos bancarios.", postable: true },
    { code: "7", name: "CIERRE Y ORDEN", nature: "", usage: "Clase principal", postable: false },
    { code: "710101", name: "Pérdidas y ganancias", nature: "Variable", usage: "Cuenta puente de cierre.", postable: true },
    { code: "810101", name: "Cuentas de orden deudoras", nature: "Debito", usage: "Control extracontable.", postable: true },
    { code: "820101", name: "Cuentas de orden acreedoras", nature: "Credito", usage: "Contrapartida de orden.", postable: true },
];

const LEGAL_FRAMEWORK = [
    {
        source: "Código de Comercio",
        application: "Obligación mercantil de llevar contabilidad organizada.",
        impact: "Contabilidad formal, libros, estados financieros y control mercantil.",
    },
    {
        source: "Código Tributario",
        application: "Contabilidad formal con libros autorizados, auxiliares y documentación legal suficiente.",
        impact: "Soporte fiscal, registros, inventarios, auxiliares y fiscalización.",
    },
    {
        source: "Ley de IVA",
        application: "Declaración mensual, crédito fiscal, débito fiscal y documentos tributarios.",
        impact: "Control mensual de compras, ventas, IVA, retenciones y percepciones.",
    },
    {
        source: "Ley de Impuesto sobre la Renta",
        application: "Renta imponible, deducibilidad, retenciones y pagos a cuenta.",
        impact: "Cierre anual, provisión de ISR y conciliación contable-fiscal.",
    },
    {
        source: "Resolución 462 del CVPCPA",
        application: "Ratifica NIIF completas, NIIF para PYMES y normativa profesional.",
        impact: "Marco técnico para reconocimiento, medición y presentación.",
    },
    {
        source: "Registro de Comercio / CNR",
        application: "Matrícula, depósito de estados financieros y servicios mercantiles.",
        impact: "Presentación de estados financieros y documentación legal.",
    },
    {
        source: "Normativa laboral y seguridad social",
        application: "Prestaciones, descuentos y aportes aplicables al personal.",
        impact: "Planilla, provisiones y obligaciones laborales por pagar.",
    },
];

const BOOKS_AND_RECORDS = [
    { name: "Libro Diario", content: "Registro cronológico mediante partidas con debe y haber.", owner: "Contador" },
    { name: "Libro Mayor", content: "Acumula movimientos por cuenta y determina saldos.", owner: "Contador" },
    { name: "Libro de Estados Financieros", content: "Balance, resultados, cambios en patrimonio y notas.", owner: "Contador / administración" },
    { name: "Libro de Compras IVA", content: "Compras gravadas, exentas, importaciones y crédito fiscal.", owner: "Contabilidad fiscal" },
    { name: "Libro de Ventas a Contribuyentes", content: "Ventas con CCF, notas de crédito/débito y débito fiscal.", owner: "Contabilidad fiscal" },
    { name: "Libro de Ventas a Consumidor Final", content: "Ventas al consumidor final con factura o DTE equivalente.", owner: "Contabilidad fiscal" },
    { name: "Auxiliar de bancos", content: "Movimientos por cuenta bancaria y conciliación mensual.", owner: "Tesorería / contabilidad" },
    { name: "Auxiliar de cuentas por cobrar", content: "Clientes, antigüedad de saldos, cobros y estimación.", owner: "Créditos y cobros" },
    { name: "Auxiliar de cuentas por pagar", content: "Proveedores, vencimientos, pagos y retenciones.", owner: "Compras / contabilidad" },
    { name: "Auxiliar de inventarios", content: "Entradas, salidas, costo, existencias y ajustes.", owner: "Bodega / contabilidad" },
    { name: "Auxiliar de activo fijo", content: "Código, costo, vida útil, depreciación y baja.", owner: "Contabilidad" },
    { name: "Planilla", content: "Sueldos, descuentos, aportes, vacaciones y aguinaldo.", owner: "RR. HH. / contabilidad" },
];

const ACCOUNTING_CYCLE = [
    { step: "1", activity: "Recepción o emisión del documento", control: "Factura, DTE, CCF, contrato o comprobante bancario.", result: "Operación aceptada o rechazada." },
    { step: "2", activity: "Validación documental", control: "Fecha, NIT/NRC, monto, IVA, autorización, concepto y tercero.", result: "Documento apto para registro." },
    { step: "3", activity: "Clasificación contable", control: "Cuenta, centro de costo, impuesto y forma de pago.", result: "Partida preparada." },
    { step: "4", activity: "Registro en diario", control: "Debe, haber, referencia, fecha y descripción.", result: "Asiento contable." },
    { step: "5", activity: "Mayorización", control: "Acumulación por cuenta y auxiliar.", result: "Saldos actualizados." },
    { step: "6", activity: "Conciliaciones", control: "Bancos, clientes, proveedores, inventarios, IVA, planilla e impuestos.", result: "Diferencias depuradas." },
    { step: "7", activity: "Ajustes de cierre", control: "Depreciación, provisiones, devengos, inventario y reclasificaciones.", result: "Balanza ajustada." },
    { step: "8", activity: "Estados y reportes", control: "Balance, resultados, notas y declaraciones.", result: "Información gerencial y cumplimiento." },
];

const ACCOUNT_MANUAL = [
    { key: "cash", account: "Caja y bancos", rule: "Se cargan por entradas de efectivo y se abonan por pagos, retiros, cheques, transferencias, cargos o depósitos.", control: "Arqueos, estados de cuenta y conciliaciones." },
    { key: "clients", account: "Clientes", rule: "Se carga por ventas al crédito y se abona por cobros, descuentos o notas de crédito.", control: "Auxiliar por cliente y antigüedad de saldos." },
    { key: "inventory", account: "Inventarios", rule: "Se carga por compras o entradas y se abona por costo de ventas, salidas, mermas o ajustes autorizados.", control: "Kardex, requisiciones y conteos físicos." },
    { key: "vatcredit", account: "IVA crédito fiscal", rule: "Se carga con IVA en compras deducibles y se abona al liquidarlo contra IVA débito.", control: "Libro de compras y documentos válidos." },
    { key: "ppe", account: "Propiedad, planta y equipo", rule: "Se carga por adquisiciones y mejoras capitalizables; se abona por ventas, bajas o reclasificaciones.", control: "Ficha de activo y cuadro de depreciación." },
    { key: "depreciation", account: "Depreciación acumulada", rule: "Se abona por depreciación periódica y se carga al dar de baja el activo.", control: "Cuadro de depreciación." },
    { key: "suppliers", account: "Proveedores", rule: "Se abona por compras al crédito y se carga por pagos, descuentos o notas de crédito.", control: "Auxiliar por proveedor." },
    { key: "vatdebit", account: "IVA débito fiscal", rule: "Se abona por IVA generado en ventas y se carga al liquidarlo contra IVA crédito.", control: "Libro de ventas y documentos emitidos." },
    { key: "payroll", account: "Obligaciones laborales", rule: "Se abonan por descuentos y prestaciones causadas; se cargan por pagos a empleados o instituciones.", control: "Planilla y reportes ISSS/AFP." },
    { key: "capital", account: "Capital social", rule: "Se abona por aportes y se carga por disminuciones autorizadas.", control: "Escritura, actas y recibos de aporte." },
    { key: "sales", account: "Ventas", rule: "Se abonan por ingresos ordinarios y se cargan por cierres o devoluciones.", control: "Factura/DTE, contrato u orden de compra." },
    { key: "expenses", account: "Costos y gastos", rule: "Se cargan al incurrirse y se abonan al cierre del periodo.", control: "Documento válido, autorización y relación con el giro." },
];

const INTERNAL_CONTROL_LIBRARY = [
    { id: "ctrl-caja", area: "Caja", control: "Arqueo sorpresivo, fondo fijo autorizado, comprobantes numerados y separación entre custodia y registro.", frequency: "Semanal / mensual" },
    { id: "ctrl-bancos", area: "Bancos", control: "Conciliación por cuenta, revisión de transferencias y autorización dual para pagos.", frequency: "Mensual" },
    { id: "ctrl-ventas", area: "Ventas", control: "Correlativo de DTE/facturas, corte diario de caja y notas de crédito autorizadas.", frequency: "Diario / mensual" },
    { id: "ctrl-compras", area: "Compras", control: "Orden de compra, recepción, factura válida, aprobación y registro en auxiliar.", frequency: "Por operación" },
    { id: "ctrl-inventarios", area: "Inventarios", control: "Kardex actualizado, conteos físicos, ajustes autorizados e investigación de mermas.", frequency: "Mensual / anual" },
    { id: "ctrl-clientes", area: "Clientes", control: "Límites de crédito, antigüedad de saldos, confirmaciones y gestión de cobro.", frequency: "Mensual" },
    { id: "ctrl-proveedores", area: "Proveedores", control: "Programación de pagos, conciliación de estados de cuenta y validación de retenciones.", frequency: "Mensual" },
    { id: "ctrl-planilla", area: "Planilla", control: "Expediente laboral, control de asistencia, horas extra autorizadas y cálculo de descuentos.", frequency: "Quincenal / mensual" },
    { id: "ctrl-activo", area: "Activo fijo", control: "Código por activo, acta de asignación, inventario físico, depreciación y control de bajas.", frequency: "Mensual / anual" },
    { id: "ctrl-impuestos", area: "Impuestos", control: "Conciliación libros IVA vs contabilidad, revisión de F-07, F-14, retenciones y pagos.", frequency: "Mensual" },
    { id: "ctrl-cierre", area: "Cierre contable", control: "Checklist de cierre, revisión de balanza, ajustes autorizados y respaldo documental.", frequency: "Mensual / anual" },
];

const MONTHLY_CLOSE_TEMPLATE = [
    "Conciliar ventas según DTE/facturas contra libro de ventas y cuentas de ingresos.",
    "Conciliar compras y gastos deducibles contra libro de compras, IVA crédito y auxiliares.",
    "Revisar retenciones de renta, IVA retenido/percibido, pago a cuenta y otros impuestos aplicables.",
    "Preparar y revisar declaraciones mensuales F-07 y F-14 cuando correspondan.",
    "Conciliar bancos, caja, clientes, proveedores, inventario, planilla, impuestos y activos fijos.",
    "Registrar depreciaciones, provisiones, amortizaciones, devengos y reclasificaciones.",
    "Emitir balanza de comprobación y reportes gerenciales.",
    "Archivar expediente mensual con declaraciones, acuses, comprobantes, conciliaciones y auxiliares.",
];

const ANNUAL_CLOSE_TEMPLATE = [
    "Revisar integridad de los doce cierres mensuales y sus respaldos.",
    "Realizar inventario físico y conciliación contra kardex y contabilidad.",
    "Calcular depreciación anual, provisiones laborales y ajustes contables.",
    "Preparar estados financieros completos y notas.",
    "Preparar conciliación contable-fiscal para impuesto sobre la renta.",
    "Presentar declaración anual de ISR dentro del plazo legal.",
    "Gestionar auditor externo/fiscal y depósito de estados financieros si corresponde.",
];

const IMPLEMENTATION_RECOMMENDATIONS = [
    "Aprobar formalmente el catálogo de cuentas y no modificar códigos sin autorización del contador responsable.",
    "Mantener expedientes mensuales separados: ventas, compras, bancos, planilla, impuestos, inventarios y ajustes.",
    "Usar centros de costo si hay sucursales, proyectos, departamentos o líneas de negocio.",
    "Realizar conciliaciones bancarias mensuales antes de presentar declaraciones.",
    "No registrar gastos sin documento válido, autorización y relación con la actividad económica.",
    "Controlar fechas fiscales con el calendario tributario vigente del Ministerio de Hacienda.",
    "Respaldar el sistema contable digital con copias de seguridad y control de usuarios.",
    "Solicitar revisión profesional ante auditoría fiscal, cambio de régimen, transformación, fusión o liquidación.",
];

const OFFICIAL_SOURCES = [
    { entity: "CVPCPA", document: "Resolución 462: NIIF completas y NIIF para las PYMES", url: "https://www.cvpcpa.gob.sv/download/resolucion-462/" },
    { entity: "Asamblea Legislativa", document: "Código de Comercio", url: "https://www.asamblea.gob.sv/sites/default/files/documents/decretos/171117_072920482_archivo_documento_legislativo.pdf" },
    { entity: "Ministerio de Hacienda", document: "Código Tributario", url: "https://transparencia.mh.gob.sv/downloads/pdf/DC5810.pdf" },
    { entity: "Ministerio de Hacienda", document: "Ley de IVA", url: "https://transparencia.mh.gob.sv/downloads/pdf/DC5100_LEY_DE_IMPUESTO_A_LA_TRANSFERENCIA_DE_BIENES_MUEBLES_Y_A_LA_PRESTACION_DE_SERVICIOS_-IVA.pdf" },
    { entity: "Ministerio de Hacienda", document: "Ley de Impuesto sobre la Renta", url: "https://transparencia.mh.gob.sv/downloads/pdf/DC5101_19_Ley_de_Impuesto_sobre_la_Renta.pdf" },
    { entity: "CNR / Registro de Comercio", document: "Detalle de servicios y depósito de estados financieros", url: "https://www.cnr.gob.sv/servicios/detalle-de-servicios-del-registro-de-comercio/" },
    { entity: "Ministerio de Hacienda", document: "Calendario Tributario 2026", url: "https://www.mh.gob.sv/wp-content/uploads/2025/12/Calendario-Tributario-2026.pdf" },
];

const ENTRY_TEMPLATES = [
    {
        id: "capital",
        title: "Aporte inicial de capital",
        concept: "Aporte inicial de capital en efectivo",
        reference: "AP-001",
        lines: [
            { accountCode: "110201", debit: 10000, credit: 0, thirdParty: "Socios", documentType: "Aporte", taxType: "No aplica", costCenter: "Administración" },
            { accountCode: "310101", debit: 0, credit: 10000, thirdParty: "Socios", documentType: "Aporte", taxType: "No aplica", costCenter: "Administración" },
        ],
    },
    {
        id: "compra",
        title: "Compra de mercadería al crédito",
        concept: "Compra de mercadería al crédito",
        reference: "CCF-001",
        lines: [
            { accountCode: "110501", debit: 1000, credit: 0, thirdParty: "Proveedor", documentType: "CCF", taxType: "IVA crédito", costCenter: "Bodega" },
            { accountCode: "110601", debit: 130, credit: 0, thirdParty: "Proveedor", documentType: "CCF", taxType: "IVA crédito", costCenter: "Fiscal" },
            { accountCode: "210101", debit: 0, credit: 1130, thirdParty: "Proveedor", documentType: "CCF", taxType: "IVA crédito", costCenter: "Cuentas por pagar" },
        ],
    },
    {
        id: "venta",
        title: "Venta al contado",
        concept: "Venta gravada al contado",
        reference: "FAC-001",
        lines: [
            { accountCode: "110201", debit: 1695, credit: 0, thirdParty: "Cliente contado", documentType: "Factura", taxType: "IVA débito", costCenter: "Ventas" },
            { accountCode: "410101", debit: 0, credit: 1500, thirdParty: "Cliente contado", documentType: "Factura", taxType: "IVA débito", costCenter: "Ventas" },
            { accountCode: "210201", debit: 0, credit: 195, thirdParty: "Cliente contado", documentType: "Factura", taxType: "IVA débito", costCenter: "Fiscal" },
        ],
    },
    {
        id: "costo",
        title: "Costo de mercadería vendida",
        concept: "Registro del costo de mercadería vendida",
        reference: "COS-001",
        lines: [
            { accountCode: "510101", debit: 900, credit: 0, thirdParty: "Sistema", documentType: "Ajuste", taxType: "No aplica", costCenter: "Ventas" },
            { accountCode: "110501", debit: 0, credit: 900, thirdParty: "Sistema", documentType: "Ajuste", taxType: "No aplica", costCenter: "Bodega" },
        ],
    },
    {
        id: "depreciacion",
        title: "Depreciación mensual",
        concept: "Depreciación mensual de activo fijo",
        reference: "DEP-001",
        lines: [
            { accountCode: "610105", debit: 100, credit: 0, thirdParty: "Sistema", documentType: "Ajuste", taxType: "No aplica", costCenter: "Administración" },
            { accountCode: "120199", debit: 0, credit: 100, thirdParty: "Sistema", documentType: "Ajuste", taxType: "No aplica", costCenter: "Activos" },
        ],
    },
];

let storageEnabled = true;
let state = loadState();
const ui = {
    currentSection: "dashboard",
    mayorAccount: getDefaultMayorAccount(),
    journalDraft: createJournalDraft(),
};
const refs = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
    refs.sidebar = document.getElementById("sidebar");
    refs.sidebarNav = document.getElementById("sidebarNav");
    refs.pageTitle = document.getElementById("pageTitle");
    refs.companyBadge = document.getElementById("companyBadge");
    refs.appView = document.getElementById("appView");
    refs.btnExport = document.getElementById("btnExport");
    refs.btnImport = document.getElementById("btnImport");
    refs.btnLoadDemo = document.getElementById("btnLoadDemo");
    refs.importFile = document.getElementById("importFile");
    refs.sidebarToggle = document.getElementById("sidebarToggle");
    refs.mobileMenu = document.getElementById("mobileMenu");
    refs.toastContainer = document.getElementById("toastContainer");

    refs.sidebarNav.addEventListener("click", onNavClick);
    refs.appView.addEventListener("click", onViewClick);
    refs.appView.addEventListener("submit", onViewSubmit);
    refs.appView.addEventListener("input", onViewInput);
    refs.appView.addEventListener("change", onViewChange);
    refs.btnExport.addEventListener("click", exportState);
    refs.btnImport.addEventListener("click", () => refs.importFile.click());
    refs.btnLoadDemo.addEventListener("click", handleDemoLoad);
    refs.importFile.addEventListener("change", importStateFile);
    refs.sidebarToggle.addEventListener("click", toggleSidebar);
    refs.mobileMenu.addEventListener("click", toggleSidebar);

    render();
    refreshJournalSummary();
}

function onNavClick(event) {
    const link = event.target.closest("[data-section]");
    if (!link) {
        return;
    }
    event.preventDefault();
    ui.currentSection = link.dataset.section;
    render();
    closeSidebar();
}

function onViewClick(event) {
    const actionEl = event.target.closest("[data-action]");
    if (!actionEl) {
        return;
    }

    const { action } = actionEl.dataset;

    if (action === "journal-add-line") {
        hydrateJournalDraftFromDom();
        ui.journalDraft.lines.push(createJournalLine());
        render();
        return;
    }

    if (action === "journal-remove-line") {
        hydrateJournalDraftFromDom();
        if (ui.journalDraft.lines.length > 2) {
            ui.journalDraft.lines = ui.journalDraft.lines.filter((line) => line.id !== actionEl.dataset.lineId);
            render();
        } else {
            showToast("La partida debe conservar al menos dos líneas.", "warning");
        }
        return;
    }

    if (action === "journal-clear") {
        ui.journalDraft = createJournalDraft();
        render();
        return;
    }

    if (action === "load-template") {
        const template = ENTRY_TEMPLATES.find((item) => item.id === actionEl.dataset.templateId);
        if (template) {
            ui.journalDraft = {
                date: today(),
                reference: template.reference,
                concept: template.concept,
                lines: template.lines.map((line) => ({
                    id: generateId("line"),
                    accountCode: line.accountCode,
                    debit: line.debit ? String(line.debit) : "",
                    credit: line.credit ? String(line.credit) : "",
                    thirdParty: line.thirdParty,
                    documentType: line.documentType,
                    taxType: line.taxType,
                    costCenter: line.costCenter,
                })),
            };
            render();
            showToast(`Plantilla cargada: ${template.title}.`, "success");
        }
        return;
    }

    if (action === "delete-record") {
        const { collection, id } = actionEl.dataset;
        deleteRecord(collection, id);
        return;
    }

    if (action === "restore-chart") {
        const keepCustom = state.chartOfAccounts.filter((account) => account.custom);
        const merged = [...DEFAULT_ACCOUNTS.map(cloneAccount), ...keepCustom.filter((account) => !DEFAULT_ACCOUNTS.some((base) => base.code === account.code))];
        state.chartOfAccounts = sortAccounts(merged);
        commitState("Catálogo base restaurado.");
        return;
    }

    if (action === "reset-app") {
        const confirmed = window.confirm("Se reiniciarán los datos y se conservará únicamente la estructura base del sistema. ¿Continuar?");
        if (confirmed) {
            state = createEmptyState();
            ui.journalDraft = createJournalDraft();
            ui.mayorAccount = getDefaultMayorAccount();
            persistState();
            render();
            showToast("Sistema reiniciado.", "warning");
        }
        return;
    }

    if (action === "load-demo") {
        handleDemoLoad();
        return;
    }
}

function onViewSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formType = form.dataset.form;
    if (!formType) {
        return;
    }

    switch (formType) {
    case "company":
        saveCompanyForm(form);
        break;
    case "policies":
        savePoliciesForm(form);
        break;
    case "account":
        saveAccountForm(form);
        break;
    case "journal-entry":
        saveJournalEntry(form);
        break;
    case "inventory-item":
        saveInventoryItem(form);
        break;
    case "inventory-movement":
        saveInventoryMovement(form);
        break;
    case "fixed-asset":
        saveFixedAsset(form);
        break;
    case "receivable":
        saveReceivable(form);
        break;
    case "payable":
        savePayable(form);
        break;
    case "bank-account":
        saveBankAccount(form);
        break;
    case "bank-reconciliation":
        saveBankReconciliation(form);
        break;
    case "tax-doc":
        saveTaxDocument(form);
        break;
    case "payroll":
        savePayrollRow(form);
        break;
    default:
        break;
    }
}

function onViewInput(event) {
    const input = event.target;
    if (input.closest("[data-form='journal-entry']")) {
        refreshJournalSummary();
    }

    if (input.dataset.filterTarget) {
        applyTableFilter(input.dataset.filterTarget, input.value);
    }
}

function onViewChange(event) {
    const field = event.target;

    if (field.dataset.ui === "mayorAccount") {
        ui.mayorAccount = field.value;
        render();
        return;
    }

    if (field.dataset.controlToggle) {
        const control = state.internalControls.find((item) => item.id === field.dataset.controlToggle);
        if (control) {
            control.implemented = field.checked;
            persistState();
            render();
        }
        return;
    }

    if (field.dataset.controlNote) {
        const control = state.internalControls.find((item) => item.id === field.dataset.controlNote);
        if (control) {
            control.notes = field.value.trim();
            persistState();
            render();
        }
        return;
    }

    if (field.dataset.checkScope && field.dataset.checkId) {
        const list = state.closingChecklists[field.dataset.checkScope];
        const item = list?.find((entry) => entry.id === field.dataset.checkId);
        if (item) {
            if (field.type === "checkbox") {
                item.completed = field.checked;
            } else {
                item.notes = field.value.trim();
            }
            persistState();
            render();
        }
    }
}

function toggleSidebar() {
    refs.sidebar.classList.toggle("open");
}

function closeSidebar() {
    refs.sidebar.classList.remove("open");
}

function render() {
    refs.pageTitle.textContent = PAGE_TITLES[ui.currentSection] || "ContaSV";
    refs.companyBadge.textContent = state.company.legalName || "Sin empresa configurada";

    const navLinks = refs.sidebarNav.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === ui.currentSection);
    });

    refs.appView.innerHTML = renderCurrentSection();
    refreshJournalSummary();
}

function renderCurrentSection() {
    switch (ui.currentSection) {
    case "dashboard":
        return renderDashboard();
    case "empresa":
        return renderCompanySection();
    case "marco":
        return renderMarcoSection();
    case "catalogo":
        return renderCatalogSection();
    case "diario":
        return renderJournalSection();
    case "mayor":
        return renderLedgerSection();
    case "balanza":
        return renderTrialBalanceSection();
    case "estados":
        return renderStatementsSection();
    case "inventario":
        return renderInventorySection();
    case "activos":
        return renderAssetsSection();
    case "cxc":
        return renderReceivablesSection();
    case "cxp":
        return renderPayablesSection();
    case "bancos":
        return renderBanksSection();
    case "iva":
        return renderVatSection();
    case "planilla":
        return renderPayrollSection();
    case "controles":
        return renderControlsSection();
    case "cierre":
        return renderClosingSection();
    case "anexos":
        return renderAnnexesSection();
    default:
        return renderDashboard();
    }
}

function renderDashboard() {
    const trial = buildTrialBalance();
    const income = buildIncomeStatement();
    const balanceSheet = buildBalanceSheet();
    const vatSummary = computeVatSummary();
    const receivableSummary = summarizeBalances(state.receivables, "balance");
    const payableSummary = summarizeBalances(state.payables, "balance");
    const overdueReceivables = state.receivables.filter((item) => getDaysOverdue(item.dueDate) > 0 && toNumber(item.balance) > 0).length;
    const overduePayables = state.payables.filter((item) => getDaysOverdue(item.dueDate) > 0 && toNumber(item.balance) > 0).length;
    const controlProgress = completionRate(state.internalControls.filter((item) => item.implemented).length, state.internalControls.length);
    const monthlyProgress = completionRate(state.closingChecklists.monthly.filter((item) => item.completed).length, state.closingChecklists.monthly.length);

    return `
        <section class="hero-card">
            <p class="eyebrow">Objetivo y alcance</p>
            <h3 class="hero-title">Sistema contable base para registrar, clasificar, resumir y presentar operaciones económicas en El Salvador.</h3>
            <p>La aplicación cubre empresa, políticas, marco legal, catálogo codificado, libro diario, mayor, balanza, estados financieros, IVA, inventario, activo fijo, CxC, CxP, conciliaciones bancarias, planilla, controles internos, cierres y anexos de control.</p>
            <div class="hero-actions">
                <button class="primary-btn" type="button" data-action="load-demo">Cargar demostración</button>
                <button class="secondary-btn" type="button" data-action="reset-app">Reiniciar sistema</button>
            </div>
            <div class="hero-stats">
                ${renderMetricCard("Activos", formatMoney(balanceSheet.totalAssets), "Situación financiera")}
                ${renderMetricCard("Pasivos", formatMoney(balanceSheet.totalLiabilities), "Obligaciones registradas")}
                ${renderMetricCard("Utilidad del período", formatMoney(income.netIncome), "Resultado acumulado")}
                ${renderMetricCard("IVA neto", formatMoney(vatSummary.netVat), vatSummary.netVat >= 0 ? "Pendiente de pago" : "Crédito fiscal a favor")}
            </div>
        </section>

        <section class="grid four-col">
            ${renderMetricCard("Partidas registradas", String(state.journalEntries.length), "Libro diario")}
            ${renderMetricCard("Cuentas activas", String(trial.rows.filter((row) => row.debit !== 0 || row.credit !== 0).length), "Balanza")}
            ${renderMetricCard("CxC pendientes", formatMoney(receivableSummary), `${overdueReceivables} vencidas`)}
            ${renderMetricCard("CxP pendientes", formatMoney(payableSummary), `${overduePayables} vencidas`)}
        </section>

        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Perfil de la entidad</h3>
                        <p>Datos generales, base técnica y parámetros contables del sistema.</p>
                    </div>
                </div>
                <div class="detail-grid">
                    ${renderDetailTile("Razón social", state.company.legalName || "Pendiente")}
                    ${renderDetailTile("Giro", state.company.activity || "Pendiente")}
                    ${renderDetailTile("NIT / NRC", [state.company.nit || "NIT pendiente", state.company.nrc || "NRC pendiente"].join(" · "))}
                    ${renderDetailTile("Marco", state.company.framework)}
                    ${renderDetailTile("Período", `${formatDate(state.company.exerciseStart)} al ${formatDate(state.company.exerciseEnd)}`)}
                    ${renderDetailTile("Sistema", state.company.systemType)}
                </div>
                <div class="pill-list">
                    <span class="soft-pill">Base contable: ${escapeHtml(state.policies.accountingBasis)}</span>
                    <span class="soft-pill">Moneda: ${escapeHtml(state.company.currency)}</span>
                    <span class="soft-pill">Inventario: ${escapeHtml(state.policies.inventoryMethod)}</span>
                </div>
            </article>

            <article class="pill-box">
                <h4>Estado de cumplimiento</h4>
                <div class="pill-list">
                    <span class="tag">Controles internos ${controlProgress}%</span>
                    <span class="tag">Cierre mensual ${monthlyProgress}%</span>
                    <span class="tag">Libros base ${BOOKS_AND_RECORDS.length}</span>
                    <span class="tag">Fuentes oficiales ${OFFICIAL_SOURCES.length}</span>
                </div>
                <div class="timeline">
                    ${ACCOUNTING_CYCLE.slice(0, 4).map((step) => `
                        <div class="timeline-item">
                            <strong>${step.step}. ${escapeHtml(step.activity)}</strong>
                            <small>${escapeHtml(step.control)}</small>
                        </div>
                    `).join("")}
                </div>
            </article>
        </section>

        <section class="grid two-col">
            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Reportes y registros cubiertos</h3>
                        <p>El sistema responde al flujo del documento base y mantiene auxiliares clave.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Registro</th>
                                <th>Contenido mínimo</th>
                                <th>Responsable</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${BOOKS_AND_RECORDS.slice(0, 6).map((row) => `
                                <tr>
                                    <td>${escapeHtml(row.name)}</td>
                                    <td>${escapeHtml(row.content)}</td>
                                    <td>${escapeHtml(row.owner)}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="notice-card">
                <h3>Notas de operación</h3>
                <p>Este sistema se diseñó como base académica y operativa. Puedes adaptarlo por giro, tamaño, régimen tributario, sucursal, centro de costo o exigencias del contador responsable.</p>
                <div class="button-row">
                    <span class="tag">Devengo</span>
                    <span class="tag">NIIF para PYMES</span>
                    <span class="tag">IVA 13%</span>
                    <span class="tag">Cierres mensuales</span>
                    <span class="tag">Estados anuales</span>
                </div>
                ${storageEnabled ? "" : `<p class="muted" style="margin-top:1rem;">No se pudo usar almacenamiento local; la sesión actual trabaja en memoria.</p>`}
            </article>
        </section>
    `;
}

function renderCompanySection() {
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Datos generales de la entidad</h3>
                        <p>Configura la empresa, el período fiscal y el responsable contable.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="company">
                    ${renderInput("legalName", "Razón social", state.company.legalName)}
                    ${renderInput("tradeName", "Nombre comercial", state.company.tradeName)}
                    ${renderSelect("entityType", "Tipo de entidad", ["Sociedad mercantil", "Comerciante individual", "Otra"], state.company.entityType)}
                    ${renderInput("domicile", "Domicilio", state.company.domicile)}
                    ${renderInput("activity", "Actividad económica principal", state.company.activity)}
                    ${renderInput("nit", "NIT", state.company.nit)}
                    ${renderInput("nrc", "NRC", state.company.nrc)}
                    ${renderInput("registry", "Matrícula de empresa", state.company.registry)}
                    ${renderInput("accountant", "Contador responsable", state.company.accountant)}
                    ${renderInput("auditor", "Auditor externo / fiscal", state.company.auditor)}
                    ${renderSelect("framework", "Marco contable adoptado", ["NIIF para las PYMES", "NIIF completas"], state.company.framework)}
                    ${renderSelect("systemType", "Sistema de registro", ["Computarizado", "Manual", "Mixto"], state.company.systemType)}
                    ${renderInput("currency", "Moneda funcional", state.company.currency)}
                    ${renderInput("fiscalYear", "Ejercicio fiscal", state.company.fiscalYear)}
                    ${renderInput("exerciseStart", "Fecha inicial", state.company.exerciseStart, "date")}
                    ${renderInput("exerciseEnd", "Fecha final", state.company.exerciseEnd, "date")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar empresa</button>
                    </div>
                </form>
            </article>

            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Políticas contables generales</h3>
                        <p>Las políticas del documento quedan parametrizadas para consulta y notas a los estados.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="policies">
                    ${renderSelect("accountingBasis", "Base contable", ["Devengo o acumulación", "Caja"], state.policies.accountingBasis)}
                    ${renderInput("periodPolicy", "Período contable", state.policies.periodPolicy)}
                    ${renderInput("materiality", "Materialidad", state.policies.materiality)}
                    ${renderSelect("inventoryMethod", "Inventarios", ["Promedio ponderado", "PEPS"], state.policies.inventoryMethod)}
                    ${renderInput("ppePolicy", "Propiedad, planta y equipo", state.policies.ppePolicy)}
                    ${renderInput("revenueRecognition", "Reconocimiento de ingresos", state.policies.revenueRecognition)}
                    ${renderInput("costRecognition", "Costos y gastos", state.policies.costRecognition)}
                    ${renderInput("taxPolicy", "Impuestos", state.policies.taxPolicy)}
                    ${renderInput("estimatesPolicy", "Estimaciones y provisiones", state.policies.estimatesPolicy)}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar políticas</button>
                    </div>
                </form>
            </article>
        </section>

        <section class="grid two-col">
            <article class="pill-box">
                <h4>Objetivo general</h4>
                <p>Establecer un sistema contable base para registrar, clasificar, resumir y presentar operaciones económicas de forma ordenada, comprobable y compatible con la normativa mercantil, tributaria y técnica aplicable.</p>
            </article>

            <article class="pill-box">
                <h4>Alcance</h4>
                <p>Aplica a empresas privadas de comercio, servicios o actividad mixta. Incluye documentación legal de respaldo, libros, auxiliares, estados financieros y reportes tributarios.</p>
            </article>
        </section>
    `;
}

function renderMarcoSection() {
    return `
        <section class="grid two-col">
            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Base legal y técnica</h3>
                        <p>Normativa y efectos operativos en el sistema contable.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Norma o fuente</th>
                                <th>Aplicación principal</th>
                                <th>Impacto en el sistema</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${LEGAL_FRAMEWORK.map((row) => `
                                <tr>
                                    <td>${escapeHtml(row.source)}</td>
                                    <td>${escapeHtml(row.application)}</td>
                                    <td>${escapeHtml(row.impact)}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Libros, registros y documentos soporte</h3>
                        <p>El sistema está alineado con los registros mínimos del documento.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Registro</th>
                                <th>Contenido mínimo</th>
                                <th>Responsable</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${BOOKS_AND_RECORDS.map((row) => `
                                <tr>
                                    <td>${escapeHtml(row.name)}</td>
                                    <td>${escapeHtml(row.content)}</td>
                                    <td>${escapeHtml(row.owner)}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Flujo del ciclo contable</h3>
                    <p>Desde la validación documental hasta el cierre y la emisión de estados.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Paso</th>
                            <th>Actividad</th>
                            <th>Control mínimo</th>
                            <th>Resultado</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ACCOUNTING_CYCLE.map((row) => `
                            <tr>
                                <td>${escapeHtml(row.step)}</td>
                                <td>${escapeHtml(row.activity)}</td>
                                <td>${escapeHtml(row.control)}</td>
                                <td>${escapeHtml(row.result)}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderCatalogSection() {
    const rows = sortAccounts(state.chartOfAccounts);
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Agregar cuenta</h3>
                        <p>Puedes ampliar el catálogo conservando la codificación base.</p>
                    </div>
                    <button class="tiny-btn" type="button" data-action="restore-chart">Restaurar base</button>
                </div>
                <form class="form-grid" data-form="account">
                    ${renderInput("code", "Código", "", "text", "Ej. 110604")}
                    ${renderInput("name", "Nombre de cuenta")}
                    ${renderSelect("nature", "Naturaleza", ["Debito", "Credito", "Variable"], "Debito")}
                    ${renderInput("usage", "Uso o descripción")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Agregar cuenta</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Codificación y uso</h4>
                <p>La estructura parte de clase, grupo y cuenta. El sistema usa el catálogo para validar partidas, generar libro mayor, balanza y estados financieros.</p>
                <div class="pill-list">
                    <span class="tag">Total cuentas: ${rows.length}</span>
                    <span class="tag">Posteables: ${rows.filter((row) => row.postable).length}</span>
                    <span class="tag">Custom: ${rows.filter((row) => row.custom).length}</span>
                </div>
                <div style="margin-top: 1rem;">
                    <label class="field-label" for="catalogSearch">Buscar cuenta</label>
                    <input class="search-input" id="catalogSearch" data-filter-target="catalogTable" type="search" placeholder="Código, nombre o uso">
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Catálogo codificado</h3>
                    <p>Clasificado conforme al documento base y listo para ampliarse por sucursal, proyecto o centro de costo.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table id="catalogTable">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Cuenta</th>
                            <th>Naturaleza</th>
                            <th>Uso</th>
                            <th>Nivel</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.map((row) => `
                            <tr>
                                <td class="code-cell">${escapeHtml(row.code)}</td>
                                <td class="indent-${getAccountLevel(row.code)}">${escapeHtml(row.name)}</td>
                                <td>${row.nature ? escapeHtml(row.nature) : "—"}</td>
                                <td>${escapeHtml(row.usage)}</td>
                                <td>${row.postable ? "Posteable" : "Encabezado"}</td>
                                <td>
                                    ${row.custom ? `<button class="tiny-btn" type="button" data-action="delete-record" data-collection="chartOfAccounts" data-id="${row.code}">Eliminar</button>` : "Base"}
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderJournalSection() {
    const totals = summarizeDraft(ui.journalDraft);
    const entries = [...state.journalEntries].sort((a, b) => new Date(b.date) - new Date(a.date));
    const accountOptions = getPostableAccounts()
        .map((account) => `<option value="${account.code}">${account.code} · ${escapeHtml(account.name)}</option>`)
        .join("");

    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Nueva partida contable</h3>
                        <p>Validación de doble partida, referencia y detalle documental.</p>
                    </div>
                </div>
                <form data-form="journal-entry">
                    <div class="form-grid">
                        ${renderInput("entryDate", "Fecha", ui.journalDraft.date, "date")}
                        ${renderInput("reference", "Referencia", ui.journalDraft.reference)}
                        ${renderInput("concept", "Concepto", ui.journalDraft.concept)}
                    </div>

                    <div class="table-scroll" style="padding-left:0;padding-right:0;margin-top:1rem;">
                        <table class="line-table">
                            <thead>
                                <tr>
                                    <th>Cuenta</th>
                                    <th>Tercero</th>
                                    <th>Documento</th>
                                    <th>Impuesto</th>
                                    <th>Centro costo</th>
                                    <th>Debe</th>
                                    <th>Haber</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                ${ui.journalDraft.lines.map((line) => `
                                    <tr data-line-row data-line-id="${line.id}">
                                        <td>
                                            <select class="line-input" name="accountCode">
                                                <option value="">Selecciona cuenta</option>
                                                ${accountOptions.replace(`value="${line.accountCode}"`, `value="${line.accountCode}" selected`)}
                                            </select>
                                        </td>
                                        <td><input class="line-input" name="thirdParty" value="${escapeAttribute(line.thirdParty)}" placeholder="Cliente o proveedor"></td>
                                        <td><input class="line-input" name="documentType" value="${escapeAttribute(line.documentType)}" placeholder="Factura, CCF, DTE"></td>
                                        <td><input class="line-input" name="taxType" value="${escapeAttribute(line.taxType)}" placeholder="IVA crédito"></td>
                                        <td><input class="line-input" name="costCenter" value="${escapeAttribute(line.costCenter)}" placeholder="Administración"></td>
                                        <td><input class="line-input numeric" name="debit" value="${escapeAttribute(line.debit)}" type="number" step="0.01" min="0"></td>
                                        <td><input class="line-input numeric" name="credit" value="${escapeAttribute(line.credit)}" type="number" step="0.01" min="0"></td>
                                        <td><button class="tiny-btn" type="button" data-action="journal-remove-line" data-line-id="${line.id}">Quitar</button></td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>

                    <div class="summary-bar">
                        <span class="metric-pill" id="draftDebitTotal">Debe: ${formatMoney(totals.debit)}</span>
                        <span class="metric-pill" id="draftCreditTotal">Haber: ${formatMoney(totals.credit)}</span>
                        <span class="metric-pill ${Math.abs(totals.diff) > 0.005 ? "alert" : ""}" id="draftDifference">Diferencia: ${formatMoney(totals.diff)}</span>
                        <span class="metric-pill" id="draftStatus">${Math.abs(totals.diff) <= 0.005 ? "Partida balanceada" : "Partida pendiente de balance"}</span>
                    </div>

                    <div class="form-footer">
                        <button class="secondary-btn" type="button" data-action="journal-add-line">Agregar línea</button>
                        <button class="secondary-btn" type="button" data-action="journal-clear">Limpiar borrador</button>
                        <button class="primary-btn" type="submit">Registrar partida</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Asientos modelo</h4>
                <p>Plantillas tomadas del documento para acelerar el registro y servir como ejemplo académico.</p>
                <div class="card-stack" style="margin-top:1rem;">
                    ${ENTRY_TEMPLATES.map((template) => `
                        <div class="timeline-item">
                            <strong>${escapeHtml(template.title)}</strong>
                            <small>${escapeHtml(template.concept)}</small>
                            <div class="button-row" style="margin-top:0.2rem;">
                                <button class="tiny-btn" type="button" data-action="load-template" data-template-id="${template.id}">Cargar plantilla</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Libro diario</h3>
                    <p>Histórico de partidas registradas con referencias y control de doble partida.</p>
                </div>
                <div style="width:min(280px, 100%);">
                    <input class="search-input" data-filter-target="journalTable" type="search" placeholder="Filtrar por fecha, referencia o concepto">
                </div>
            </div>
            <div class="table-scroll">
                <table id="journalTable">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Referencia</th>
                            <th>Concepto</th>
                            <th>Líneas</th>
                            <th>Total</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${entries.length ? entries.map((entry) => `
                            <tr>
                                <td>${formatDate(entry.date)}</td>
                                <td>${escapeHtml(entry.reference)}</td>
                                <td>${escapeHtml(entry.concept)}</td>
                                <td>${entry.lines.length}</td>
                                <td class="numeric">${formatMoney(sumEntryAmount(entry))}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="journalEntries" data-id="${entry.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `
                            <tr>
                                <td colspan="6"><div class="empty-state">Aún no hay partidas registradas.</div></td>
                            </tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderLedgerSection() {
    const account = getAccount(ui.mayorAccount) || getPostableAccounts()[0];
    const ledger = buildLedgerForAccount(account.code);
    const rule = findManualRule(account);

    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Libro mayor</h3>
                        <p>Selecciona una cuenta para ver cargos, abonos y saldo acumulado.</p>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="form-field">
                        <label for="mayorAccount">Cuenta</label>
                        <select id="mayorAccount" data-ui="mayorAccount">
                            ${getPostableAccounts().map((item) => `<option value="${item.code}" ${item.code === account.code ? "selected" : ""}>${item.code} · ${escapeHtml(item.name)}</option>`).join("")}
                        </select>
                    </div>
                </div>
                <div class="summary-bar">
                    <span class="metric-pill">Debe: ${formatMoney(ledger.totalDebit)}</span>
                    <span class="metric-pill">Haber: ${formatMoney(ledger.totalCredit)}</span>
                    <span class="metric-pill">Saldo: ${formatMoney(Math.abs(ledger.balance))} ${ledger.balance >= 0 ? (isDebitClass(account.code) ? "Deudor" : "Acreedor") : (isDebitClass(account.code) ? "Acreedor" : "Deudor")}</span>
                </div>
            </article>

            <article class="pill-box">
                <h4>Manual de aplicación</h4>
                <p><strong>${escapeHtml(rule.account)}</strong></p>
                <p>${escapeHtml(rule.rule)}</p>
                <div class="tag-list">
                    <span class="tag">${escapeHtml(rule.control)}</span>
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Movimientos de la cuenta</h3>
                    <p>${escapeHtml(account.code)} · ${escapeHtml(account.name)}</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Referencia</th>
                            <th>Concepto</th>
                            <th>Debe</th>
                            <th>Haber</th>
                            <th>Saldo</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ledger.rows.length ? ledger.rows.map((row) => `
                            <tr>
                                <td>${formatDate(row.date)}</td>
                                <td>${escapeHtml(row.reference)}</td>
                                <td>${escapeHtml(row.concept)}</td>
                                <td class="numeric">${formatMoney(row.debit)}</td>
                                <td class="numeric">${formatMoney(row.credit)}</td>
                                <td class="numeric">${formatMoney(Math.abs(row.balance))}</td>
                            </tr>
                        `).join("") : `
                            <tr><td colspan="6"><div class="empty-state">La cuenta seleccionada no posee movimientos todavía.</div></td></tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderTrialBalanceSection() {
    const trial = buildTrialBalance();
    return `
        <section class="grid three-col">
            ${renderMetricCard("Total debe", formatMoney(trial.totalDebit), "Balanza")}
            ${renderMetricCard("Total haber", formatMoney(trial.totalCredit), "Balanza")}
            ${renderMetricCard("Diferencia", formatMoney(trial.totalDebit - trial.totalCredit), Math.abs(trial.totalDebit - trial.totalCredit) <= 0.005 ? "Cuadrada" : "Revisar partidas")}
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Balanza de comprobación</h3>
                    <p>Concentrado por cuenta con saldos deudores y acreedores.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Cuenta</th>
                            <th>Debe</th>
                            <th>Haber</th>
                            <th>Saldo deudor</th>
                            <th>Saldo acreedor</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${trial.rows.map((row) => `
                            <tr>
                                <td class="code-cell">${escapeHtml(row.code)}</td>
                                <td>${escapeHtml(row.name)}</td>
                                <td class="numeric">${formatMoney(row.debit)}</td>
                                <td class="numeric">${formatMoney(row.credit)}</td>
                                <td class="numeric">${formatMoney(row.debitBalance)}</td>
                                <td class="numeric">${formatMoney(row.creditBalance)}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderStatementsSection() {
    const balance = buildBalanceSheet();
    const income = buildIncomeStatement();
    const equity = buildEquityStatement();
    const cashFlow = buildCashFlowStatement();

    return `
        <section class="grid four-col">
            ${renderMetricCard("Activos corrientes", formatMoney(balance.currentAssetsTotal), "Estado de situación")}
            ${renderMetricCard("Pasivos corrientes", formatMoney(balance.currentLiabilitiesTotal), "Estado de situación")}
            ${renderMetricCard("Patrimonio", formatMoney(balance.equityTotal + income.netIncome), "Incluye resultado")}
            ${renderMetricCard("Flujo neto", formatMoney(cashFlow.netChange), "Caja y bancos")}
        </section>

        <section class="grid two-col">
            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Estado de situación financiera</h3>
                        <p>Presentación por activos, pasivos y patrimonio.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Concepto</th>
                                <th>Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><th colspan="2">Activo corriente</th></tr>
                            ${balance.currentAssetsRows.map(renderStatementRow).join("")}
                            <tr><th>Total activo corriente</th><th class="numeric">${formatMoney(balance.currentAssetsTotal)}</th></tr>
                            <tr><th colspan="2">Activo no corriente</th></tr>
                            ${balance.nonCurrentAssetsRows.map(renderStatementRow).join("")}
                            <tr><th>Total activo no corriente</th><th class="numeric">${formatMoney(balance.nonCurrentAssetsTotal)}</th></tr>
                            <tr><th>Total activos</th><th class="numeric">${formatMoney(balance.totalAssets)}</th></tr>
                            <tr><th colspan="2">Pasivo corriente</th></tr>
                            ${balance.currentLiabilitiesRows.map(renderStatementRow).join("")}
                            <tr><th>Total pasivo corriente</th><th class="numeric">${formatMoney(balance.currentLiabilitiesTotal)}</th></tr>
                            <tr><th colspan="2">Pasivo no corriente</th></tr>
                            ${balance.nonCurrentLiabilitiesRows.map(renderStatementRow).join("")}
                            <tr><th>Total pasivo no corriente</th><th class="numeric">${formatMoney(balance.nonCurrentLiabilitiesTotal)}</th></tr>
                            <tr><th colspan="2">Patrimonio</th></tr>
                            ${balance.equityRows.map(renderStatementRow).join("")}
                            <tr><th>Resultado del período</th><th class="numeric">${formatMoney(income.netIncome)}</th></tr>
                            <tr><th>Total pasivo + patrimonio</th><th class="numeric">${formatMoney(balance.totalLiabilities + balance.equityTotal + income.netIncome)}</th></tr>
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Estado de resultados</h3>
                        <p>Ingresos, costos, gastos y utilidad o pérdida del período.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Concepto</th>
                                <th>Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><th colspan="2">Ingresos</th></tr>
                            ${income.revenueRows.map(renderStatementRow).join("")}
                            <tr><th>Total ingresos</th><th class="numeric">${formatMoney(income.totalRevenue)}</th></tr>
                            <tr><th colspan="2">Costos</th></tr>
                            ${income.costRows.map(renderStatementRow).join("")}
                            <tr><th>Total costos</th><th class="numeric">${formatMoney(income.totalCost)}</th></tr>
                            <tr><th colspan="2">Gastos</th></tr>
                            ${income.expenseRows.map(renderStatementRow).join("")}
                            <tr><th>Total gastos</th><th class="numeric">${formatMoney(income.totalExpense)}</th></tr>
                            <tr><th>Utilidad / pérdida</th><th class="numeric">${formatMoney(income.netIncome)}</th></tr>
                        </tbody>
                    </table>
                </div>
            </article>
        </section>

        <section class="grid two-col">
            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Estado de cambios en el patrimonio</h3>
                        <p>Capital, reservas, utilidades acumuladas y resultado del período.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Concepto</th>
                                <th>Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${equity.rows.map(renderStatementRow).join("")}
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Estado de flujos de efectivo</h3>
                        <p>Resumen clasificado por operación, inversión y financiación.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Actividad</th>
                                <th>Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>Operación</td><td class="numeric">${formatMoney(cashFlow.operation)}</td></tr>
                            <tr><td>Inversión</td><td class="numeric">${formatMoney(cashFlow.investment)}</td></tr>
                            <tr><td>Financiación</td><td class="numeric">${formatMoney(cashFlow.financing)}</td></tr>
                            <tr><th>Variación neta</th><th class="numeric">${formatMoney(cashFlow.netChange)}</th></tr>
                            <tr><th>Saldo final en caja y bancos</th><th class="numeric">${formatMoney(cashFlow.endingCash)}</th></tr>
                        </tbody>
                    </table>
                </div>
            </article>
        </section>

        <section class="card">
            <div class="section-heading">
                <div>
                    <h3>Notas básicas a los estados financieros</h3>
                    <p>Resumen automático de políticas contables aplicables.</p>
                </div>
            </div>
            <div class="pill-list">
                <span class="soft-pill">Base contable: ${escapeHtml(state.policies.accountingBasis)}</span>
                <span class="soft-pill">Moneda funcional: ${escapeHtml(state.company.currency)}</span>
                <span class="soft-pill">Inventarios: ${escapeHtml(state.policies.inventoryMethod)}</span>
                <span class="soft-pill">Ingresos: ${escapeHtml(state.policies.revenueRecognition)}</span>
                <span class="soft-pill">Costos y gastos: ${escapeHtml(state.policies.costRecognition)}</span>
                <span class="soft-pill">Impuestos: ${escapeHtml(state.policies.taxPolicy)}</span>
            </div>
        </section>
    `;
}

function renderInventorySection() {
    const snapshot = buildInventorySnapshot();
    const movements = buildInventoryKardex();
    const totalValue = snapshot.reduce((sum, item) => sum + item.total, 0);
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Nuevo producto</h3>
                        <p>Crea el maestro de inventario para luego registrar entradas y salidas.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="inventory-item">
                    ${renderInput("code", "Código")}
                    ${renderInput("name", "Producto")}
                    ${renderInput("unit", "Unidad", "Unidad")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar producto</button>
                    </div>
                </form>
            </article>

            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Movimiento de kardex</h3>
                        <p>Control permanente según el documento base.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="inventory-movement">
                    ${renderInput("date", "Fecha", today(), "date")}
                    ${renderSelect("itemCode", "Producto", snapshot.map((item) => ({ value: item.code, label: `${item.code} · ${item.name}` })), "")}
                    ${renderSelect("type", "Tipo", ["Entrada", "Salida", "Ajuste"], "Entrada")}
                    ${renderInput("quantity", "Cantidad", "", "number")}
                    ${renderInput("unitCost", "Costo unitario", "", "number")}
                    ${renderInput("reference", "Referencia")}
                    ${renderInput("notes", "Observaciones")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Registrar movimiento</button>
                    </div>
                </form>
            </article>
        </section>

        <section class="grid three-col">
            ${renderMetricCard("Productos", String(snapshot.length), "Maestro")}
            ${renderMetricCard("Existencias", numberFormatter.format(snapshot.reduce((sum, item) => sum + item.stock, 0)), "Unidades totales")}
            ${renderMetricCard("Valor inventario", formatMoney(totalValue), "Kardex permanente")}
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Control de inventario</h3>
                    <p>Formato alineado al anexo 13.4 del documento.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Producto</th>
                            <th>Existencia</th>
                            <th>Costo unitario</th>
                            <th>Costo total</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${snapshot.length ? snapshot.map((item) => `
                            <tr>
                                <td class="code-cell">${escapeHtml(item.code)}</td>
                                <td>${escapeHtml(item.name)}</td>
                                <td class="numeric">${numberFormatter.format(item.stock)}</td>
                                <td class="numeric">${formatMoney(item.unitCost)}</td>
                                <td class="numeric">${formatMoney(item.total)}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="inventoryItems" data-id="${item.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `
                            <tr><td colspan="6"><div class="empty-state">Agrega productos y movimientos para generar el kardex.</div></td></tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Kardex de movimientos</h3>
                    <p>Entradas, salidas, existencias y costos.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Código</th>
                            <th>Producto</th>
                            <th>Entrada</th>
                            <th>Salida</th>
                            <th>Existencia</th>
                            <th>Costo unitario</th>
                            <th>Costo total</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${movements.length ? movements.map((row) => `
                            <tr>
                                <td>${formatDate(row.date)}</td>
                                <td class="code-cell">${escapeHtml(row.code)}</td>
                                <td>${escapeHtml(row.name)}</td>
                                <td class="numeric">${row.entry ? numberFormatter.format(row.entry) : "—"}</td>
                                <td class="numeric">${row.exit ? numberFormatter.format(row.exit) : "—"}</td>
                                <td class="numeric">${numberFormatter.format(row.stock)}</td>
                                <td class="numeric">${formatMoney(row.unitCost)}</td>
                                <td class="numeric">${formatMoney(row.total)}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="inventoryMovements" data-id="${row.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `
                            <tr><td colspan="9"><div class="empty-state">No hay movimientos registrados.</div></td></tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderAssetsSection() {
    const assets = buildFixedAssetsSnapshot();
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Nuevo activo fijo</h3>
                        <p>Control de costo, vida útil, depreciación y valor en libros.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="fixed-asset">
                    ${renderInput("code", "Código")}
                    ${renderInput("description", "Descripción")}
                    ${renderInput("purchaseDate", "Fecha de compra", today(), "date")}
                    ${renderInput("cost", "Costo", "", "number")}
                    ${renderInput("usefulLifeYears", "Vida útil (años)", "", "number")}
                    ${renderInput("residualValue", "Valor residual", "0", "number")}
                    ${renderInput("assignedTo", "Asignado a")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar activo</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Política de PPE</h4>
                <p>${escapeHtml(state.policies.ppePolicy)}</p>
                <div class="tag-list">
                    <span class="tag">Activos: ${assets.length}</span>
                    <span class="tag">Depreciación mensual total: ${formatMoney(assets.reduce((sum, item) => sum + item.monthlyDepreciation, 0))}</span>
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Auxiliar de activo fijo</h3>
                    <p>Formato alineado al anexo 13.5 del documento.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Descripción</th>
                            <th>Fecha compra</th>
                            <th>Costo</th>
                            <th>Vida útil</th>
                            <th>Dep. mensual</th>
                            <th>Dep. acumulada</th>
                            <th>Valor libros</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${assets.length ? assets.map((asset) => `
                            <tr>
                                <td class="code-cell">${escapeHtml(asset.code)}</td>
                                <td>${escapeHtml(asset.description)}</td>
                                <td>${formatDate(asset.purchaseDate)}</td>
                                <td class="numeric">${formatMoney(asset.cost)}</td>
                                <td>${asset.usefulLifeYears} años</td>
                                <td class="numeric">${formatMoney(asset.monthlyDepreciation)}</td>
                                <td class="numeric">${formatMoney(asset.accumulatedDepreciation)}</td>
                                <td class="numeric">${formatMoney(asset.bookValue)}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="fixedAssets" data-id="${asset.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `
                            <tr><td colspan="9"><div class="empty-state">No hay activos fijos registrados.</div></td></tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderReceivablesSection() {
    const rows = state.receivables;
    const outstanding = summarizeBalances(rows, "balance");
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Nueva cuenta por cobrar</h3>
                        <p>Cliente, documento, vencimiento y acción de cobro.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="receivable">
                    ${renderInput("client", "Cliente")}
                    ${renderInput("document", "Documento")}
                    ${renderInput("date", "Fecha", today(), "date")}
                    ${renderInput("dueDate", "Vencimiento", today(), "date")}
                    ${renderInput("amount", "Monto", "", "number")}
                    ${renderInput("balance", "Saldo", "", "number")}
                    ${renderInput("action", "Acción de cobro")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar cuenta por cobrar</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Antigüedad de saldos</h4>
                <p>Controla clientes, vencimientos y acciones según el auxiliar exigido por el documento.</p>
                <div class="tag-list">
                    <span class="tag">Registros: ${rows.length}</span>
                    <span class="tag">Saldo pendiente: ${formatMoney(outstanding)}</span>
                    <span class="tag warning">Vencidas: ${rows.filter((item) => getDaysOverdue(item.dueDate) > 0 && toNumber(item.balance) > 0).length}</span>
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Control de cuentas por cobrar</h3>
                    <p>Formato alineado al anexo 13.3.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Documento</th>
                            <th>Fecha</th>
                            <th>Vencimiento</th>
                            <th>Monto</th>
                            <th>Saldo</th>
                            <th>Días vencidos</th>
                            <th>Acción</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows.map((item) => `
                            <tr>
                                <td>${escapeHtml(item.client)}</td>
                                <td>${escapeHtml(item.document)}</td>
                                <td>${formatDate(item.date)}</td>
                                <td>${formatDate(item.dueDate)}</td>
                                <td class="numeric">${formatMoney(toNumber(item.amount))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.balance))}</td>
                                <td class="numeric">${getDaysOverdue(item.dueDate)}</td>
                                <td>${escapeHtml(item.action)}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="receivables" data-id="${item.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `<tr><td colspan="9"><div class="empty-state">No hay cuentas por cobrar registradas.</div></td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderPayablesSection() {
    const rows = state.payables;
    const outstanding = summarizeBalances(rows, "balance");
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Nueva cuenta por pagar</h3>
                        <p>Proveedor, vencimiento y control de pagos o retenciones.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="payable">
                    ${renderInput("supplier", "Proveedor")}
                    ${renderInput("document", "Documento")}
                    ${renderInput("date", "Fecha", today(), "date")}
                    ${renderInput("dueDate", "Vencimiento", today(), "date")}
                    ${renderInput("amount", "Monto", "", "number")}
                    ${renderInput("balance", "Saldo", "", "number")}
                    ${renderInput("notes", "Observaciones")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar cuenta por pagar</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Seguimiento a proveedores</h4>
                <p>Usa este auxiliar para conciliación de estados de cuenta, programación de pagos y control de retenciones.</p>
                <div class="tag-list">
                    <span class="tag">Registros: ${rows.length}</span>
                    <span class="tag">Saldo pendiente: ${formatMoney(outstanding)}</span>
                    <span class="tag warning">Vencidas: ${rows.filter((item) => getDaysOverdue(item.dueDate) > 0 && toNumber(item.balance) > 0).length}</span>
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Auxiliar de cuentas por pagar</h3>
                    <p>Proveedores, vencimientos, pagos y retenciones.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Proveedor</th>
                            <th>Documento</th>
                            <th>Fecha</th>
                            <th>Vencimiento</th>
                            <th>Monto</th>
                            <th>Saldo</th>
                            <th>Días vencidos</th>
                            <th>Notas</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows.map((item) => `
                            <tr>
                                <td>${escapeHtml(item.supplier)}</td>
                                <td>${escapeHtml(item.document)}</td>
                                <td>${formatDate(item.date)}</td>
                                <td>${formatDate(item.dueDate)}</td>
                                <td class="numeric">${formatMoney(toNumber(item.amount))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.balance))}</td>
                                <td class="numeric">${getDaysOverdue(item.dueDate)}</td>
                                <td>${escapeHtml(item.notes)}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="payables" data-id="${item.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `<tr><td colspan="9"><div class="empty-state">No hay cuentas por pagar registradas.</div></td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderBanksSection() {
    const bankBalance = getAccountNetBalance("110201");
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Cuenta bancaria</h3>
                        <p>Registro maestro de bancos para conciliaciones y seguimiento.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="bank-account">
                    ${renderInput("institution", "Institución financiera")}
                    ${renderInput("name", "Nombre de la cuenta")}
                    ${renderInput("number", "Número de cuenta")}
                    ${renderInput("currency", "Moneda", "USD")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar cuenta</button>
                    </div>
                </form>
            </article>

            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Conciliación bancaria</h3>
                        <p>Formato alineado al anexo 13.2.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="bank-reconciliation">
                    ${renderSelect("bankAccountId", "Cuenta", state.bankAccounts.map((item) => ({ value: item.id, label: `${item.institution} / ${item.name}` })), "")}
                    ${renderInput("period", "Período", today().slice(0, 7))}
                    ${renderInput("statementBalance", "Saldo según estado de cuenta", "", "number")}
                    ${renderInput("depositsInTransit", "Depósitos en tránsito", "0", "number")}
                    ${renderInput("pendingTransfers", "Cheques o transferencias pendientes", "0", "number")}
                    ${renderInput("bankNotes", "Notas bancarias no registradas (+/-)", "0", "number")}
                    ${renderInput("bookBalance", "Saldo según libros", bankBalance.toFixed(2), "number")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Registrar conciliación</button>
                    </div>
                </form>
            </article>
        </section>

        <section class="grid three-col">
            ${renderMetricCard("Cuentas bancarias", String(state.bankAccounts.length), "Maestro")}
            ${renderMetricCard("Saldo libro bancos", formatMoney(bankBalance), "Cuenta 110201")}
            ${renderMetricCard("Conciliaciones", String(state.bankReconciliations.length), "Histórico")}
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Histórico de conciliaciones</h3>
                    <p>Diferencias depuradas y saldo conciliado.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Período</th>
                            <th>Cuenta</th>
                            <th>Saldo banco</th>
                            <th>Saldo libros</th>
                            <th>Saldo conciliado</th>
                            <th>Diferencia</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.bankReconciliations.length ? state.bankReconciliations.map((item) => `
                            <tr>
                                <td>${escapeHtml(item.period)}</td>
                                <td>${escapeHtml(resolveBankName(item.bankAccountId))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.statementBalance))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.bookBalance))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.reconciledBalance))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.difference))}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="bankReconciliations" data-id="${item.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `<tr><td colspan="7"><div class="empty-state">No hay conciliaciones registradas.</div></td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderVatSection() {
    const vat = computeVatSummary();
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Documento tributario</h3>
                        <p>Control de compras y ventas para IVA crédito y débito fiscal.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="tax-doc">
                    ${renderSelect("kind", "Tipo", ["Compra", "Venta"], "Compra")}
                    ${renderInput("date", "Fecha", today(), "date")}
                    ${renderInput("party", "Proveedor / cliente")}
                    ${renderInput("documentType", "Documento", "CCF")}
                    ${renderInput("netAmount", "Monto neto", "", "number")}
                    ${renderInput("ivaAmount", "IVA 13%", "", "number")}
                    ${renderInput("totalAmount", "Total", "", "number")}
                    ${renderInput("withholding", "Retención / percepción", "0", "number")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar documento</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Resumen de IVA</h4>
                <p>El sistema separa IVA crédito fiscal e IVA débito fiscal, permitiendo control mensual y conciliación con contabilidad.</p>
                <div class="tag-list">
                    <span class="tag">IVA crédito: ${formatMoney(vat.purchaseVat)}</span>
                    <span class="tag">IVA débito: ${formatMoney(vat.salesVat)}</span>
                    <span class="tag ${vat.netVat >= 0 ? "warning" : ""}">Neto: ${formatMoney(vat.netVat)}</span>
                </div>
                <div class="detail-grid">
                    ${renderDetailTile("Contabilidad IVA crédito", formatMoney(getAccountNetBalance("110601")))}
                    ${renderDetailTile("Contabilidad IVA débito", formatMoney(getAccountNetBalance("210201")))}
                    ${renderDetailTile("Documentos controlados", String(state.taxDocuments.length))}
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Libro de compras y ventas IVA</h3>
                    <p>Base para revisión de F-07 y conciliación contabilidad fiscal.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Tipo</th>
                            <th>Tercero</th>
                            <th>Documento</th>
                            <th>Neto</th>
                            <th>IVA</th>
                            <th>Total</th>
                            <th>Retención</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.taxDocuments.length ? state.taxDocuments.map((item) => `
                            <tr>
                                <td>${formatDate(item.date)}</td>
                                <td>${escapeHtml(item.kind)}</td>
                                <td>${escapeHtml(item.party)}</td>
                                <td>${escapeHtml(item.documentType)}</td>
                                <td class="numeric">${formatMoney(toNumber(item.netAmount))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.ivaAmount))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.totalAmount))}</td>
                                <td class="numeric">${formatMoney(toNumber(item.withholding))}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="taxDocuments" data-id="${item.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `<tr><td colspan="9"><div class="empty-state">No hay documentos tributarios registrados.</div></td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderPayrollSection() {
    const totals = summarizePayroll();
    return `
        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Registro de planilla</h3>
                        <p>Sueldos, ISSS, AFP, ISR y neto a pagar.</p>
                    </div>
                </div>
                <form class="form-grid" data-form="payroll">
                    ${renderInput("period", "Período", today().slice(0, 7))}
                    ${renderInput("employee", "Empleado")}
                    ${renderInput("area", "Área", "Administración")}
                    ${renderInput("gross", "Sueldo bruto", "", "number")}
                    ${renderInput("isssEmployee", "ISSS empleado", "", "number")}
                    ${renderInput("afpEmployee", "AFP empleado", "", "number")}
                    ${renderInput("isr", "ISR retenido", "", "number")}
                    ${renderInput("isssEmployer", "ISSS patronal", "", "number")}
                    ${renderInput("afpEmployer", "AFP patronal", "", "number")}
                    ${renderInput("netPay", "Neto a pagar", "", "number")}
                    <div class="form-footer" style="grid-column: 1 / -1;">
                        <button class="primary-btn" type="submit">Guardar planilla</button>
                    </div>
                </form>
            </article>

            <article class="pill-box">
                <h4>Planilla mensual simplificada</h4>
                <p>El sistema genera el concentrado para obligaciones laborales y el asiento sugerido del mes.</p>
                <div class="tag-list">
                    <span class="tag">Bruto: ${formatMoney(totals.gross)}</span>
                    <span class="tag">ISSS patronal: ${formatMoney(totals.isssEmployer)}</span>
                    <span class="tag">AFP patronal: ${formatMoney(totals.afpEmployer)}</span>
                    <span class="tag">Neto a pagar: ${formatMoney(totals.netPay)}</span>
                </div>
            </article>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Detalle de planilla</h3>
                    <p>Control por empleado y período.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Período</th>
                            <th>Empleado</th>
                            <th>Área</th>
                            <th>Bruto</th>
                            <th>ISSS</th>
                            <th>AFP</th>
                            <th>ISR</th>
                            <th>Neto</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.payrollRows.length ? state.payrollRows.map((row) => `
                            <tr>
                                <td>${escapeHtml(row.period)}</td>
                                <td>${escapeHtml(row.employee)}</td>
                                <td>${escapeHtml(row.area)}</td>
                                <td class="numeric">${formatMoney(toNumber(row.gross))}</td>
                                <td class="numeric">${formatMoney(toNumber(row.isssEmployee) + toNumber(row.isssEmployer))}</td>
                                <td class="numeric">${formatMoney(toNumber(row.afpEmployee) + toNumber(row.afpEmployer))}</td>
                                <td class="numeric">${formatMoney(toNumber(row.isr))}</td>
                                <td class="numeric">${formatMoney(toNumber(row.netPay))}</td>
                                <td><button class="tiny-btn" type="button" data-action="delete-record" data-collection="payrollRows" data-id="${row.id}">Eliminar</button></td>
                            </tr>
                        `).join("") : `<tr><td colspan="9"><div class="empty-state">No hay registros de planilla.</div></td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>

        <section class="table-card">
            <div class="table-card-header">
                <div>
                    <h3>Asiento sugerido de planilla</h3>
                    <p>Concentrado orientativo con base en los registros existentes.</p>
                </div>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Cuenta</th>
                            <th>Debe</th>
                            <th>Haber</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${renderPayrollEntryRows(totals)}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderControlsSection() {
    const completed = state.internalControls.filter((item) => item.implemented).length;
    return `
        <section class="grid three-col">
            ${renderMetricCard("Controles definidos", String(state.internalControls.length), "Matriz")}
            ${renderMetricCard("Implementados", String(completed), "Seguimiento")}
            ${renderMetricCard("Cumplimiento", `${completionRate(completed, state.internalControls.length)}%`, "Autoevaluación")}
        </section>

        <section class="control-grid">
            ${state.internalControls.map((control) => `
                <article class="control-item">
                    <div class="control-head">
                        <div>
                            <strong>${escapeHtml(control.area)}</strong>
                            <small>${escapeHtml(control.control)}</small>
                        </div>
                        <div class="control-actions">
                            <span class="tag">${escapeHtml(control.frequency)}</span>
                            <label><input type="checkbox" data-control-toggle="${control.id}" ${control.implemented ? "checked" : ""}> Implementado</label>
                        </div>
                    </div>
                    <textarea class="inline-note" data-control-note="${control.id}" placeholder="Evidencia o comentario">${escapeHtml(control.notes || "")}</textarea>
                </article>
            `).join("")}
        </section>
    `;
}

function renderClosingSection() {
    const monthlyDone = state.closingChecklists.monthly.filter((item) => item.completed).length;
    const annualDone = state.closingChecklists.annual.filter((item) => item.completed).length;

    return `
        <section class="grid three-col">
            ${renderMetricCard("Cierre mensual", `${completionRate(monthlyDone, state.closingChecklists.monthly.length)}%`, `${monthlyDone}/${state.closingChecklists.monthly.length}`)}
            ${renderMetricCard("Cierre anual", `${completionRate(annualDone, state.closingChecklists.annual.length)}%`, `${annualDone}/${state.closingChecklists.annual.length}`)}
            ${renderMetricCard("Partidas de ajuste", String(state.journalEntries.filter((entry) => entry.reference.toUpperCase().startsWith("DEP") || entry.reference.toUpperCase().startsWith("AJ")).length), "Control de cierre")}
        </section>

        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Checklist mensual</h3>
                        <p>Validaciones previas a declaraciones, conciliaciones y reportes.</p>
                    </div>
                </div>
                <div class="check-grid">
                    ${state.closingChecklists.monthly.map((item, index) => `
                        <div class="check-item">
                            <div class="check-head">
                                <div>
                                    <strong>Paso ${index + 1}</strong>
                                    <small>${escapeHtml(item.label)}</small>
                                </div>
                                <div class="check-actions">
                                    <label><input type="checkbox" data-check-scope="monthly" data-check-id="${item.id}" ${item.completed ? "checked" : ""}> Completado</label>
                                </div>
                            </div>
                            <textarea class="inline-note" data-check-scope="monthly" data-check-id="${item.id}" placeholder="Observaciones">${escapeHtml(item.notes || "")}</textarea>
                        </div>
                    `).join("")}
                </div>
            </article>

            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Checklist anual</h3>
                        <p>Controles para estados financieros, ISR y auditoría.</p>
                    </div>
                </div>
                <div class="check-grid">
                    ${state.closingChecklists.annual.map((item, index) => `
                        <div class="check-item">
                            <div class="check-head">
                                <div>
                                    <strong>Paso ${index + 1}</strong>
                                    <small>${escapeHtml(item.label)}</small>
                                </div>
                                <div class="check-actions">
                                    <label><input type="checkbox" data-check-scope="annual" data-check-id="${item.id}" ${item.completed ? "checked" : ""}> Completado</label>
                                </div>
                            </div>
                            <textarea class="inline-note" data-check-scope="annual" data-check-id="${item.id}" placeholder="Observaciones">${escapeHtml(item.notes || "")}</textarea>
                        </div>
                    `).join("")}
                </div>
            </article>
        </section>
    `;
}

function renderAnnexesSection() {
    const firstReceivable = state.receivables[0];
    const firstInventory = buildInventorySnapshot()[0];
    const firstAsset = buildFixedAssetsSnapshot()[0];
    const firstBank = state.bankReconciliations[0];
    return `
        <section class="grid two-col">
            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Formato de partida contable</h3>
                        <p>Anexo 13.1.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Código</th>
                                <th>Cuenta</th>
                                <th>Debe</th>
                                <th>Haber</th>
                                <th>Referencia</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${(state.journalEntries[0]?.lines || [{}, {}]).slice(0, 2).map((line, index) => `
                                <tr>
                                    <td>${formatDate(state.journalEntries[0]?.date || today())}</td>
                                    <td>${escapeHtml(line.accountCode || "")}</td>
                                    <td>${escapeHtml(getAccount(line.accountCode)?.name || "")}</td>
                                    <td class="numeric">${line.debit ? formatMoney(toNumber(line.debit)) : ""}</td>
                                    <td class="numeric">${line.credit ? formatMoney(toNumber(line.credit)) : ""}</td>
                                    <td>${escapeHtml(state.journalEntries[0]?.reference || `Línea ${index + 1}`)}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Formato de conciliación bancaria</h3>
                        <p>Anexo 13.2.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <tbody>
                            <tr><th>Concepto</th><th>Monto US$</th></tr>
                            <tr><td>Saldo según estado de cuenta bancario</td><td class="numeric">${formatMoney(toNumber(firstBank?.statementBalance))}</td></tr>
                            <tr><td>Más: depósitos en tránsito</td><td class="numeric">${formatMoney(toNumber(firstBank?.depositsInTransit))}</td></tr>
                            <tr><td>Menos: cheques o transferencias pendientes</td><td class="numeric">${formatMoney(toNumber(firstBank?.pendingTransfers))}</td></tr>
                            <tr><td>Más/Menos: notas bancarias no registradas</td><td class="numeric">${formatMoney(toNumber(firstBank?.bankNotes))}</td></tr>
                            <tr><td>Saldo conciliado banco</td><td class="numeric">${formatMoney(toNumber(firstBank?.reconciledBalance))}</td></tr>
                            <tr><td>Saldo según libros contables</td><td class="numeric">${formatMoney(toNumber(firstBank?.bookBalance))}</td></tr>
                            <tr><td>Diferencia por investigar</td><td class="numeric">${formatMoney(toNumber(firstBank?.difference))}</td></tr>
                        </tbody>
                    </table>
                </div>
            </article>
        </section>

        <section class="grid three-col">
            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Control de CxC</h3>
                        <p>Anexo 13.3.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Documento</th>
                                <th>Saldo</th>
                                <th>Días vencidos</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${escapeHtml(firstReceivable?.client || "")}</td>
                                <td>${escapeHtml(firstReceivable?.document || "")}</td>
                                <td class="numeric">${formatMoney(toNumber(firstReceivable?.balance))}</td>
                                <td class="numeric">${firstReceivable ? getDaysOverdue(firstReceivable.dueDate) : 0}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Control de inventario</h3>
                        <p>Anexo 13.4.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Producto</th>
                                <th>Existencia</th>
                                <th>Costo total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${escapeHtml(firstInventory?.code || "")}</td>
                                <td>${escapeHtml(firstInventory?.name || "")}</td>
                                <td class="numeric">${numberFormatter.format(firstInventory?.stock || 0)}</td>
                                <td class="numeric">${formatMoney(firstInventory?.total || 0)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Control de activo fijo</h3>
                        <p>Anexo 13.5.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Descripción</th>
                                <th>Dep. acumulada</th>
                                <th>Valor libros</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${escapeHtml(firstAsset?.code || "")}</td>
                                <td>${escapeHtml(firstAsset?.description || "")}</td>
                                <td class="numeric">${formatMoney(firstAsset?.accumulatedDepreciation || 0)}</td>
                                <td class="numeric">${formatMoney(firstAsset?.bookValue || 0)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </article>
        </section>

        <section class="grid two-col">
            <article class="card">
                <div class="section-heading">
                    <div>
                        <h3>Recomendaciones de implementación</h3>
                        <p>Prácticas sugeridas por el documento para operación y control.</p>
                    </div>
                </div>
                <div class="timeline">
                    ${IMPLEMENTATION_RECOMMENDATIONS.map((item) => `
                        <div class="timeline-item">
                            <strong>Recomendación</strong>
                            <small>${escapeHtml(item)}</small>
                        </div>
                    `).join("")}
                </div>
            </article>

            <article class="table-card">
                <div class="table-card-header">
                    <div>
                        <h3>Fuentes oficiales consultadas</h3>
                        <p>Referencias incluidas en el archivo fuente.</p>
                    </div>
                </div>
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Entidad</th>
                                <th>Documento</th>
                                <th>URL</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${OFFICIAL_SOURCES.map((item) => `
                                <tr>
                                    <td>${escapeHtml(item.entity)}</td>
                                    <td>${escapeHtml(item.document)}</td>
                                    <td><a href="${item.url}" target="_blank" rel="noreferrer">${escapeHtml(item.url)}</a></td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </article>
        </section>
    `;
}

function saveCompanyForm(form) {
    const data = new FormData(form);
    state.company = {
        ...state.company,
        legalName: data.get("legalName").trim(),
        tradeName: data.get("tradeName").trim(),
        entityType: data.get("entityType"),
        domicile: data.get("domicile").trim(),
        activity: data.get("activity").trim(),
        nit: data.get("nit").trim(),
        nrc: data.get("nrc").trim(),
        registry: data.get("registry").trim(),
        accountant: data.get("accountant").trim(),
        auditor: data.get("auditor").trim(),
        framework: data.get("framework"),
        systemType: data.get("systemType"),
        currency: data.get("currency").trim() || "USD",
        fiscalYear: data.get("fiscalYear").trim(),
        exerciseStart: data.get("exerciseStart"),
        exerciseEnd: data.get("exerciseEnd"),
    };
    commitState("Datos de la empresa actualizados.");
}

function savePoliciesForm(form) {
    const data = new FormData(form);
    state.policies = {
        ...state.policies,
        accountingBasis: data.get("accountingBasis"),
        periodPolicy: data.get("periodPolicy").trim(),
        materiality: data.get("materiality").trim(),
        inventoryMethod: data.get("inventoryMethod"),
        ppePolicy: data.get("ppePolicy").trim(),
        revenueRecognition: data.get("revenueRecognition").trim(),
        costRecognition: data.get("costRecognition").trim(),
        taxPolicy: data.get("taxPolicy").trim(),
        estimatesPolicy: data.get("estimatesPolicy").trim(),
    };
    commitState("Políticas contables guardadas.");
}

function saveAccountForm(form) {
    const data = new FormData(form);
    const code = data.get("code").trim();
    const name = data.get("name").trim();
    if (!code || !name) {
        showToast("Código y nombre son obligatorios.", "warning");
        return;
    }
    if (state.chartOfAccounts.some((account) => account.code === code)) {
        showToast("Ese código ya existe en el catálogo.", "error");
        return;
    }
    state.chartOfAccounts.push({
        code,
        name,
        nature: data.get("nature"),
        usage: data.get("usage").trim(),
        postable: true,
        custom: true,
    });
    state.chartOfAccounts = sortAccounts(state.chartOfAccounts);
    commitState("Cuenta agregada al catálogo.");
}

function saveJournalEntry(form) {
    const draft = readJournalDraftFromDom(form);
    const validation = validateJournalDraft(draft);
    if (!validation.ok) {
        showToast(validation.message, "error");
        return;
    }

    state.journalEntries.push({
        id: generateId("entry"),
        date: draft.date,
        reference: draft.reference.trim(),
        concept: draft.concept.trim(),
        lines: draft.lines.map((line) => ({
            accountCode: line.accountCode,
            debit: round2(toNumber(line.debit)),
            credit: round2(toNumber(line.credit)),
            thirdParty: line.thirdParty.trim(),
            documentType: line.documentType.trim(),
            taxType: line.taxType.trim(),
            costCenter: line.costCenter.trim(),
        })),
    });

    ui.journalDraft = createJournalDraft();
    commitState("Partida contable registrada.");
}

function saveInventoryItem(form) {
    const data = new FormData(form);
    const code = data.get("code").trim();
    if (!code || !data.get("name").trim()) {
        showToast("Código y producto son obligatorios.", "warning");
        return;
    }
    if (state.inventoryItems.some((item) => item.code === code)) {
        showToast("Ese código de inventario ya existe.", "error");
        return;
    }
    state.inventoryItems.push({
        id: generateId("inv"),
        code,
        name: data.get("name").trim(),
        unit: data.get("unit").trim() || "Unidad",
    });
    commitState("Producto de inventario guardado.");
}

function saveInventoryMovement(form) {
    const data = new FormData(form);
    const code = String(data.get("itemCode") || "").trim();
    if (!code) {
        showToast("Selecciona un producto para registrar el movimiento.", "warning");
        return;
    }
    state.inventoryMovements.push({
        id: generateId("mov"),
        itemCode: code,
        date: data.get("date"),
        type: data.get("type"),
        quantity: round2(toNumber(data.get("quantity"))),
        unitCost: round2(toNumber(data.get("unitCost"))),
        reference: data.get("reference").trim(),
        notes: data.get("notes").trim(),
    });
    commitState("Movimiento de inventario registrado.");
}

function saveFixedAsset(form) {
    const data = new FormData(form);
    const code = data.get("code").trim();
    const description = data.get("description").trim();
    if (!code || !description) {
        showToast("Código y descripción son obligatorios.", "warning");
        return;
    }
    state.fixedAssets.push({
        id: generateId("asset"),
        code,
        description,
        purchaseDate: data.get("purchaseDate"),
        cost: round2(toNumber(data.get("cost"))),
        usefulLifeYears: toNumber(data.get("usefulLifeYears")),
        residualValue: round2(toNumber(data.get("residualValue"))),
        assignedTo: data.get("assignedTo").trim(),
    });
    commitState("Activo fijo guardado.");
}

function saveReceivable(form) {
    const data = new FormData(form);
    state.receivables.push({
        id: generateId("cxc"),
        client: data.get("client").trim(),
        document: data.get("document").trim(),
        date: data.get("date"),
        dueDate: data.get("dueDate"),
        amount: round2(toNumber(data.get("amount"))),
        balance: round2(toNumber(data.get("balance"))),
        action: data.get("action").trim(),
    });
    commitState("Cuenta por cobrar guardada.");
}

function savePayable(form) {
    const data = new FormData(form);
    state.payables.push({
        id: generateId("cxp"),
        supplier: data.get("supplier").trim(),
        document: data.get("document").trim(),
        date: data.get("date"),
        dueDate: data.get("dueDate"),
        amount: round2(toNumber(data.get("amount"))),
        balance: round2(toNumber(data.get("balance"))),
        notes: data.get("notes").trim(),
    });
    commitState("Cuenta por pagar guardada.");
}

function saveBankAccount(form) {
    const data = new FormData(form);
    state.bankAccounts.push({
        id: generateId("bank"),
        institution: data.get("institution").trim(),
        name: data.get("name").trim(),
        number: data.get("number").trim(),
        currency: data.get("currency").trim() || "USD",
    });
    commitState("Cuenta bancaria guardada.");
}

function saveBankReconciliation(form) {
    const data = new FormData(form);
    const bankAccountId = String(data.get("bankAccountId") || "").trim();
    if (!bankAccountId) {
        showToast("Selecciona una cuenta bancaria.", "warning");
        return;
    }
    const statementBalance = round2(toNumber(data.get("statementBalance")));
    const depositsInTransit = round2(toNumber(data.get("depositsInTransit")));
    const pendingTransfers = round2(toNumber(data.get("pendingTransfers")));
    const bankNotes = round2(toNumber(data.get("bankNotes")));
    const bookBalance = round2(toNumber(data.get("bookBalance")));
    const reconciledBalance = round2(statementBalance + depositsInTransit - pendingTransfers + bankNotes);
    const difference = round2(reconciledBalance - bookBalance);
    state.bankReconciliations.push({
        id: generateId("rec"),
        bankAccountId,
        period: data.get("period"),
        statementBalance,
        depositsInTransit,
        pendingTransfers,
        bankNotes,
        bookBalance,
        reconciledBalance,
        difference,
    });
    commitState("Conciliación bancaria registrada.");
}

function saveTaxDocument(form) {
    const data = new FormData(form);
    state.taxDocuments.push({
        id: generateId("tax"),
        kind: data.get("kind"),
        date: data.get("date"),
        party: data.get("party").trim(),
        documentType: data.get("documentType").trim(),
        netAmount: round2(toNumber(data.get("netAmount"))),
        ivaAmount: round2(toNumber(data.get("ivaAmount"))),
        totalAmount: round2(toNumber(data.get("totalAmount"))),
        withholding: round2(toNumber(data.get("withholding"))),
    });
    commitState("Documento tributario registrado.");
}

function savePayrollRow(form) {
    const data = new FormData(form);
    state.payrollRows.push({
        id: generateId("pay"),
        period: data.get("period").trim(),
        employee: data.get("employee").trim(),
        area: data.get("area").trim(),
        gross: round2(toNumber(data.get("gross"))),
        isssEmployee: round2(toNumber(data.get("isssEmployee"))),
        afpEmployee: round2(toNumber(data.get("afpEmployee"))),
        isr: round2(toNumber(data.get("isr"))),
        isssEmployer: round2(toNumber(data.get("isssEmployer"))),
        afpEmployer: round2(toNumber(data.get("afpEmployer"))),
        netPay: round2(toNumber(data.get("netPay"))),
    });
    commitState("Registro de planilla guardado.");
}

function handleDemoLoad() {
    const shouldLoad = window.confirm("Se cargarán datos de demostración. Si ya tienes registros, se reemplazarán. ¿Continuar?");
    if (!shouldLoad) {
        return;
    }
    state = createDemoState();
    ui.journalDraft = createJournalDraft();
    ui.mayorAccount = getDefaultMayorAccount();
    persistState();
    render();
    showToast("Datos de demostración cargados.", "success");
}

function deleteRecord(collection, id) {
    if (collection === "chartOfAccounts") {
        state.chartOfAccounts = state.chartOfAccounts.filter((item) => item.code !== id);
        commitState("Cuenta eliminada.");
        return;
    }

    if (!Array.isArray(state[collection])) {
        return;
    }
    state[collection] = state[collection].filter((item) => item.id !== id);
    commitState("Registro eliminado.");
}

function exportState() {
    const filename = `contasv-${today()}.json`;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
    showToast("Datos exportados en JSON.", "success");
}

function importStateFile(event) {
    const file = event.target.files?.[0];
    if (!file) {
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const parsed = JSON.parse(String(reader.result));
            state = normalizeState(parsed);
            ui.mayorAccount = getDefaultMayorAccount();
            ui.journalDraft = createJournalDraft();
            persistState();
            render();
            showToast("Datos importados correctamente.", "success");
        } catch (error) {
            showToast("No se pudo importar el archivo JSON.", "error");
        } finally {
            refs.importFile.value = "";
        }
    };
    reader.readAsText(file);
}

function readJournalDraftFromDom(form) {
    const safeForm = form || refs.appView.querySelector("[data-form='journal-entry']");
    if (!safeForm) {
        return structuredClone(ui.journalDraft);
    }
    const lines = [...safeForm.querySelectorAll("[data-line-row]")].map((row) => ({
        id: row.dataset.lineId,
        accountCode: row.querySelector("[name='accountCode']").value,
        thirdParty: row.querySelector("[name='thirdParty']").value,
        documentType: row.querySelector("[name='documentType']").value,
        taxType: row.querySelector("[name='taxType']").value,
        costCenter: row.querySelector("[name='costCenter']").value,
        debit: row.querySelector("[name='debit']").value,
        credit: row.querySelector("[name='credit']").value,
    }));
    return {
        date: safeForm.querySelector("[name='entryDate']").value || today(),
        reference: safeForm.querySelector("[name='reference']").value || "",
        concept: safeForm.querySelector("[name='concept']").value || "",
        lines,
    };
}

function hydrateJournalDraftFromDom() {
    ui.journalDraft = readJournalDraftFromDom();
}

function validateJournalDraft(draft) {
    if (!draft.date || !draft.reference.trim() || !draft.concept.trim()) {
        return { ok: false, message: "Fecha, referencia y concepto son obligatorios." };
    }
    if (draft.lines.length < 2) {
        return { ok: false, message: "La partida debe tener al menos dos líneas." };
    }
    const invalidLine = draft.lines.find((line) => !line.accountCode || (toNumber(line.debit) === 0 && toNumber(line.credit) === 0) || (toNumber(line.debit) > 0 && toNumber(line.credit) > 0));
    if (invalidLine) {
        return { ok: false, message: "Cada línea debe tener cuenta y valor en debe o haber, pero no en ambos." };
    }
    const totals = summarizeDraft(draft);
    if (Math.abs(totals.diff) > 0.005) {
        return { ok: false, message: "La partida no está balanceada." };
    }
    return { ok: true };
}

function refreshJournalSummary() {
    const debitEl = document.getElementById("draftDebitTotal");
    const creditEl = document.getElementById("draftCreditTotal");
    const diffEl = document.getElementById("draftDifference");
    const statusEl = document.getElementById("draftStatus");
    if (!debitEl || !creditEl || !diffEl || !statusEl) {
        return;
    }
    const draft = readJournalDraftFromDom();
    const totals = summarizeDraft(draft);
    debitEl.textContent = `Debe: ${formatMoney(totals.debit)}`;
    creditEl.textContent = `Haber: ${formatMoney(totals.credit)}`;
    diffEl.textContent = `Diferencia: ${formatMoney(totals.diff)}`;
    diffEl.classList.toggle("alert", Math.abs(totals.diff) > 0.005);
    statusEl.textContent = Math.abs(totals.diff) <= 0.005 ? "Partida balanceada" : "Partida pendiente de balance";
    ui.journalDraft = draft;
}

function applyTableFilter(tableId, query) {
    const table = document.getElementById(tableId);
    if (!table) {
        return;
    }
    const normalized = query.trim().toLowerCase();
    [...table.querySelectorAll("tbody tr")].forEach((row) => {
        if (!normalized) {
            row.hidden = false;
            return;
        }
        row.hidden = !row.textContent.toLowerCase().includes(normalized);
    });
}

function buildTrialBalance() {
    const movements = getMovementsByAccount();
    const rows = getPostableAccounts().map((account) => {
        const entry = movements.get(account.code) || { debit: 0, credit: 0 };
        const signed = getSignedBalance(account.code, entry.debit, entry.credit);
        const debitBalance = signed > 0 && isDebitClass(account.code) ? signed : signed < 0 && !isDebitClass(account.code) ? Math.abs(signed) : 0;
        const creditBalance = signed > 0 && !isDebitClass(account.code) ? signed : signed < 0 && isDebitClass(account.code) ? Math.abs(signed) : 0;
        return {
            code: account.code,
            name: account.name,
            debit: round2(entry.debit),
            credit: round2(entry.credit),
            debitBalance: round2(debitBalance),
            creditBalance: round2(creditBalance),
        };
    }).filter((row) => row.debit || row.credit || row.debitBalance || row.creditBalance);

    return {
        rows,
        totalDebit: round2(rows.reduce((sum, row) => sum + row.debit, 0)),
        totalCredit: round2(rows.reduce((sum, row) => sum + row.credit, 0)),
    };
}

function buildLedgerForAccount(accountCode) {
    let running = 0;
    const rows = [];
    let totalDebit = 0;
    let totalCredit = 0;
    const sortedEntries = [...state.journalEntries].sort((a, b) => new Date(a.date) - new Date(b.date));
    sortedEntries.forEach((entry) => {
        entry.lines.forEach((line) => {
            if (line.accountCode !== accountCode) {
                return;
            }
            totalDebit += toNumber(line.debit);
            totalCredit += toNumber(line.credit);
            running += isDebitClass(accountCode) ? toNumber(line.debit) - toNumber(line.credit) : toNumber(line.credit) - toNumber(line.debit);
            rows.push({
                date: entry.date,
                reference: entry.reference,
                concept: entry.concept,
                debit: toNumber(line.debit),
                credit: toNumber(line.credit),
                balance: round2(running),
            });
        });
    });
    return {
        rows,
        totalDebit: round2(totalDebit),
        totalCredit: round2(totalCredit),
        balance: round2(running),
    };
}

function buildIncomeStatement() {
    const revenueRows = buildRowsByPrefix("4");
    const costRows = buildRowsByPrefix("5");
    const expenseRows = buildRowsByPrefix("6");
    const totalRevenue = round2(revenueRows.reduce((sum, row) => sum + row.amount, 0));
    const totalCost = round2(costRows.reduce((sum, row) => sum + row.amount, 0));
    const totalExpense = round2(expenseRows.reduce((sum, row) => sum + row.amount, 0));
    return {
        revenueRows,
        costRows,
        expenseRows,
        totalRevenue,
        totalCost,
        totalExpense,
        netIncome: round2(totalRevenue - totalCost - totalExpense),
    };
}

function buildBalanceSheet() {
    const currentAssetsRows = buildRowsByPrefix("11");
    const nonCurrentAssetsRows = buildRowsByPrefix("12");
    const currentLiabilitiesRows = buildRowsByPrefix("21");
    const nonCurrentLiabilitiesRows = buildRowsByPrefix("22");
    const equityRows = buildRowsByPrefix("3");
    const currentAssetsTotal = sumAmounts(currentAssetsRows);
    const nonCurrentAssetsTotal = sumAmounts(nonCurrentAssetsRows);
    const currentLiabilitiesTotal = sumAmounts(currentLiabilitiesRows);
    const nonCurrentLiabilitiesTotal = sumAmounts(nonCurrentLiabilitiesRows);
    const equityTotal = sumAmounts(equityRows);
    return {
        currentAssetsRows,
        nonCurrentAssetsRows,
        currentLiabilitiesRows,
        nonCurrentLiabilitiesRows,
        equityRows,
        currentAssetsTotal,
        nonCurrentAssetsTotal,
        currentLiabilitiesTotal,
        nonCurrentLiabilitiesTotal,
        equityTotal,
        totalAssets: round2(currentAssetsTotal + nonCurrentAssetsTotal),
        totalLiabilities: round2(currentLiabilitiesTotal + nonCurrentLiabilitiesTotal),
    };
}

function buildEquityStatement() {
    const income = buildIncomeStatement();
    return {
        rows: [
            ...buildRowsByPrefix("3"),
            { label: "Resultado del período", amount: income.netIncome },
            { label: "Patrimonio total", amount: round2(buildRowsByPrefix("3").reduce((sum, row) => sum + row.amount, 0) + income.netIncome) },
        ],
    };
}

function buildCashFlowStatement() {
    const cashCodes = new Set(["110101", "110102", "110201"]);
    let operation = 0;
    let investment = 0;
    let financing = 0;

    state.journalEntries.forEach((entry) => {
        const cashLines = entry.lines.filter((line) => cashCodes.has(line.accountCode));
        if (!cashLines.length) {
            return;
        }
        const netCash = cashLines.reduce((sum, line) => sum + toNumber(line.debit) - toNumber(line.credit), 0);
        const nonCashLines = entry.lines.filter((line) => !cashCodes.has(line.accountCode));
        const classes = [...new Set(nonCashLines.map((line) => String(line.accountCode).charAt(0)))];
        if (classes.includes("3") || classes.includes("2") && nonCashLines.some((line) => String(line.accountCode).startsWith("22"))) {
            financing += netCash;
        } else if (nonCashLines.some((line) => String(line.accountCode).startsWith("12"))) {
            investment += netCash;
        } else {
            operation += netCash;
        }
    });

    return {
        operation: round2(operation),
        investment: round2(investment),
        financing: round2(financing),
        netChange: round2(operation + investment + financing),
        endingCash: round2(getAccountNetBalance("110101") + getAccountNetBalance("110102") + getAccountNetBalance("110201")),
    };
}

function buildInventorySnapshot() {
    const rows = state.inventoryItems.map((item) => ({
        ...item,
        stock: 0,
        unitCost: 0,
        total: 0,
    }));
    const map = new Map(rows.map((row) => [row.code, row]));
    buildInventoryKardex().forEach((movement) => {
        const row = map.get(movement.code);
        if (!row) {
            return;
        }
        row.stock = movement.stock;
        row.unitCost = movement.unitCost;
        row.total = movement.total;
    });
    return rows;
}

function buildInventoryKardex() {
    const stateByItem = new Map();
    const itemMap = new Map(state.inventoryItems.map((item) => [item.code, item]));
    return [...state.inventoryMovements]
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .map((movement) => {
            const previous = stateByItem.get(movement.itemCode) || { stock: 0, unitCost: toNumber(movement.unitCost) };
            const quantity = toNumber(movement.quantity);
            const unitCost = toNumber(movement.unitCost) || previous.unitCost || 0;
            let stock = previous.stock;

            if (movement.type === "Entrada") {
                stock += quantity;
            } else if (movement.type === "Salida") {
                stock -= quantity;
            } else {
                stock += quantity;
            }

            const snapshot = { stock, unitCost };
            stateByItem.set(movement.itemCode, snapshot);
            const item = itemMap.get(movement.itemCode);
            return {
                id: movement.id,
                date: movement.date,
                code: movement.itemCode,
                name: item?.name || movement.itemCode,
                entry: movement.type === "Entrada" ? quantity : 0,
                exit: movement.type === "Salida" ? quantity : 0,
                stock: round2(stock),
                unitCost: round2(unitCost),
                total: round2(stock * unitCost),
            };
        });
}

function buildFixedAssetsSnapshot() {
    return state.fixedAssets.map((asset) => {
        const cost = toNumber(asset.cost);
        const residualValue = toNumber(asset.residualValue);
        const usefulLifeMonths = Math.max(1, toNumber(asset.usefulLifeYears) * 12);
        const monthlyDepreciation = round2((cost - residualValue) / usefulLifeMonths);
        const monthsElapsed = monthDiff(asset.purchaseDate, today());
        const accumulatedDepreciation = round2(Math.min(monthlyDepreciation * Math.max(monthsElapsed, 0), cost - residualValue));
        return {
            ...asset,
            cost,
            residualValue,
            monthlyDepreciation,
            accumulatedDepreciation,
            bookValue: round2(cost - accumulatedDepreciation),
        };
    });
}

function summarizePayroll() {
    return state.payrollRows.reduce((acc, row) => {
        acc.gross += toNumber(row.gross);
        acc.isssEmployee += toNumber(row.isssEmployee);
        acc.afpEmployee += toNumber(row.afpEmployee);
        acc.isr += toNumber(row.isr);
        acc.isssEmployer += toNumber(row.isssEmployer);
        acc.afpEmployer += toNumber(row.afpEmployer);
        acc.netPay += toNumber(row.netPay);
        return acc;
    }, {
        gross: 0,
        isssEmployee: 0,
        afpEmployee: 0,
        isr: 0,
        isssEmployer: 0,
        afpEmployer: 0,
        netPay: 0,
    });
}

function computeVatSummary() {
    return state.taxDocuments.reduce((acc, item) => {
        const vat = toNumber(item.ivaAmount);
        const net = toNumber(item.netAmount);
        if (item.kind === "Compra") {
            acc.purchaseNet += net;
            acc.purchaseVat += vat;
        } else {
            acc.salesNet += net;
            acc.salesVat += vat;
        }
        acc.withholding += toNumber(item.withholding);
        return acc;
    }, {
        purchaseNet: 0,
        purchaseVat: 0,
        salesNet: 0,
        salesVat: 0,
        withholding: 0,
        get netVat() {
            return round2(this.salesVat - this.purchaseVat - this.withholding);
        },
    });
}

function commitState(message) {
    persistState();
    render();
    showToast(message, "success");
}

function persistState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        storageEnabled = true;
    } catch (error) {
        storageEnabled = false;
    }
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return createEmptyState();
        }
        return normalizeState(JSON.parse(raw));
    } catch (error) {
        storageEnabled = false;
        return createEmptyState();
    }
}

function normalizeState(parsed) {
    const base = createEmptyState();
    return {
        ...base,
        ...parsed,
        company: { ...base.company, ...(parsed.company || {}) },
        policies: { ...base.policies, ...(parsed.policies || {}) },
        chartOfAccounts: Array.isArray(parsed.chartOfAccounts) && parsed.chartOfAccounts.length ? sortAccounts(parsed.chartOfAccounts) : base.chartOfAccounts,
        journalEntries: Array.isArray(parsed.journalEntries) ? parsed.journalEntries : [],
        inventoryItems: Array.isArray(parsed.inventoryItems) ? parsed.inventoryItems : [],
        inventoryMovements: Array.isArray(parsed.inventoryMovements) ? parsed.inventoryMovements : [],
        fixedAssets: Array.isArray(parsed.fixedAssets) ? parsed.fixedAssets : [],
        receivables: Array.isArray(parsed.receivables) ? parsed.receivables : [],
        payables: Array.isArray(parsed.payables) ? parsed.payables : [],
        bankAccounts: Array.isArray(parsed.bankAccounts) ? parsed.bankAccounts : [],
        bankReconciliations: Array.isArray(parsed.bankReconciliations) ? parsed.bankReconciliations : [],
        taxDocuments: Array.isArray(parsed.taxDocuments) ? parsed.taxDocuments : [],
        payrollRows: Array.isArray(parsed.payrollRows) ? parsed.payrollRows : [],
        internalControls: mergeControls(parsed.internalControls),
        closingChecklists: {
            monthly: mergeChecklist(parsed.closingChecklists?.monthly, MONTHLY_CLOSE_TEMPLATE, "mclose"),
            annual: mergeChecklist(parsed.closingChecklists?.annual, ANNUAL_CLOSE_TEMPLATE, "aclose"),
        },
    };
}

function createEmptyState() {
    const year = String(new Date().getFullYear());
    return {
        company: {
            legalName: "",
            tradeName: "",
            entityType: "Sociedad mercantil",
            domicile: "",
            activity: "",
            nit: "",
            nrc: "",
            registry: "",
            accountant: "",
            auditor: "",
            framework: "NIIF para las PYMES",
            systemType: "Computarizado",
            currency: "USD",
            fiscalYear: year,
            exerciseStart: `${year}-01-01`,
            exerciseEnd: `${year}-12-31`,
        },
        policies: {
            accountingBasis: "Devengo o acumulación",
            periodPolicy: "Ejercicio anual del 1 de enero al 31 de diciembre, con cierres mensuales.",
            materiality: "Las diferencias se evalúan según el impacto en estados financieros, declaraciones fiscales y decisiones de usuarios.",
            inventoryMethod: "Promedio ponderado",
            ppePolicy: "Se reconocen activos con beneficios económicos futuros y medición fiable; se deprecian según su vida útil.",
            revenueRecognition: "Se reconoce cuando se transfiere el bien o se presta el servicio con documento tributario válido.",
            costRecognition: "Se registra con respaldo documental válido y vínculo con el giro económico.",
            taxPolicy: "IVA crédito y débito se controlan separadamente; ISR, retenciones y pagos a cuenta se registran como anticipos u obligaciones.",
            estimatesPolicy: "Se reconocen provisiones por obligaciones presentes estimables, incluyendo vacaciones y aguinaldo.",
        },
        chartOfAccounts: DEFAULT_ACCOUNTS.map(cloneAccount),
        journalEntries: [],
        inventoryItems: [],
        inventoryMovements: [],
        fixedAssets: [],
        receivables: [],
        payables: [],
        bankAccounts: [],
        bankReconciliations: [],
        taxDocuments: [],
        payrollRows: [],
        internalControls: INTERNAL_CONTROL_LIBRARY.map((control) => ({ ...control, implemented: false, notes: "" })),
        closingChecklists: {
            monthly: MONTHLY_CLOSE_TEMPLATE.map((label, index) => ({ id: `mclose-${index + 1}`, label, completed: false, notes: "" })),
            annual: ANNUAL_CLOSE_TEMPLATE.map((label, index) => ({ id: `aclose-${index + 1}`, label, completed: false, notes: "" })),
        },
    };
}

function createDemoState() {
    const demo = createEmptyState();
    demo.company = {
        legalName: "Comercial Central de Occidente, S.A. de C.V.",
        tradeName: "Central Comercial SV",
        entityType: "Sociedad mercantil",
        domicile: "San Salvador, El Salvador",
        activity: "Comercio al por mayor y detalle de productos tecnológicos",
        nit: "0614-250124-101-3",
        nrc: "312456-7",
        registry: "M-123456-2026",
        accountant: "Lic. Andrea Martínez",
        auditor: "Despacho Fiscal Integral",
        framework: "NIIF para las PYMES",
        systemType: "Computarizado",
        currency: "USD",
        fiscalYear: "2026",
        exerciseStart: "2026-01-01",
        exerciseEnd: "2026-12-31",
    };
    demo.journalEntries = [
        createEntry("2026-01-02", "AP-001", "Aporte inicial de capital", [
            line("110201", 10000, 0, "Socios", "Aporte"),
            line("310101", 0, 10000, "Socios", "Aporte"),
        ]),
        createEntry("2026-01-04", "CCF-002", "Compra de mercadería al crédito", [
            line("110501", 2000, 0, "Importadora Litoral", "CCF", "IVA crédito", "Bodega"),
            line("110601", 260, 0, "Importadora Litoral", "CCF", "IVA crédito", "Fiscal"),
            line("210101", 0, 2260, "Importadora Litoral", "CCF", "IVA crédito", "Cuentas por pagar"),
        ]),
        createEntry("2026-01-08", "FAC-010", "Venta gravada al contado", [
            line("110201", 1695, 0, "Cliente contado", "Factura", "IVA débito", "Ventas"),
            line("410101", 0, 1500, "Cliente contado", "Factura", "IVA débito", "Ventas"),
            line("210201", 0, 195, "Cliente contado", "Factura", "IVA débito", "Fiscal"),
        ]),
        createEntry("2026-01-08", "COS-010", "Costo de la venta al contado", [
            line("510101", 900, 0, "Sistema", "Ajuste", "No aplica", "Ventas"),
            line("110501", 0, 900, "Sistema", "Ajuste", "No aplica", "Bodega"),
        ]),
        createEntry("2026-01-12", "CCF-011", "Venta gravada a crédito", [
            line("110401", 904, 0, "Tecnología del Centro, S.A.", "CCF", "IVA débito", "Ventas"),
            line("410101", 0, 800, "Tecnología del Centro, S.A.", "CCF", "IVA débito", "Ventas"),
            line("210201", 0, 104, "Tecnología del Centro, S.A.", "CCF", "IVA débito", "Fiscal"),
        ]),
        createEntry("2026-01-12", "COS-011", "Costo de la venta a crédito", [
            line("510101", 480, 0, "Sistema", "Ajuste", "No aplica", "Ventas"),
            line("110501", 0, 480, "Sistema", "Ajuste", "No aplica", "Bodega"),
        ]),
        createEntry("2026-01-16", "CH-003", "Pago parcial a proveedor", [
            line("210101", 500, 0, "Importadora Litoral", "Cheque", "No aplica", "Tesorería"),
            line("110201", 0, 500, "Importadora Litoral", "Cheque", "No aplica", "Tesorería"),
        ]),
        createEntry("2026-01-20", "AF-001", "Compra de equipo de cómputo", [
            line("120105", 1200, 0, "CompuCenter", "Factura", "No aplica", "Activos"),
            line("110201", 0, 1200, "CompuCenter", "Factura", "No aplica", "Tesorería"),
        ]),
        createEntry("2026-01-31", "DEP-001", "Depreciación mensual de equipo de cómputo", [
            line("610105", 25, 0, "Sistema", "Ajuste", "No aplica", "Administración"),
            line("120199", 0, 25, "Sistema", "Ajuste", "No aplica", "Activos"),
        ]),
    ];
    demo.inventoryItems = [{ id: generateId("inv"), code: "TEC-001", name: "Laptop empresarial", unit: "Unidad" }];
    demo.inventoryMovements = [
        { id: generateId("mov"), itemCode: "TEC-001", date: "2026-01-04", type: "Entrada", quantity: 100, unitCost: 20, reference: "CCF-002", notes: "" },
        { id: generateId("mov"), itemCode: "TEC-001", date: "2026-01-08", type: "Salida", quantity: 45, unitCost: 20, reference: "COS-010", notes: "" },
        { id: generateId("mov"), itemCode: "TEC-001", date: "2026-01-12", type: "Salida", quantity: 24, unitCost: 20, reference: "COS-011", notes: "" },
    ];
    demo.fixedAssets = [
        { id: generateId("asset"), code: "AF-001", description: "Equipo de cómputo administrativo", purchaseDate: "2026-01-20", cost: 1200, usefulLifeYears: 4, residualValue: 0, assignedTo: "Administración" },
    ];
    demo.receivables = [
        { id: generateId("cxc"), client: "Tecnología del Centro, S.A.", document: "CCF-011", date: "2026-01-12", dueDate: "2026-02-11", amount: 904, balance: 904, action: "Seguimiento telefónico y visita comercial" },
    ];
    demo.payables = [
        { id: generateId("cxp"), supplier: "Importadora Litoral", document: "CCF-002", date: "2026-01-04", dueDate: "2026-02-03", amount: 2260, balance: 1760, notes: "Pago parcial realizado el 16 de enero" },
    ];
    demo.bankAccounts = [
        { id: "bank-demo-1", institution: "Banco Agrícola", name: "Cuenta operativa", number: "0101-2026-8899", currency: "USD" },
    ];
    demo.bankReconciliations = [
        {
            id: generateId("rec"),
            bankAccountId: "bank-demo-1",
            period: "2026-01",
            statementBalance: 10015,
            depositsInTransit: 120,
            pendingTransfers: 140,
            bankNotes: 0,
            bookBalance: 9995,
            reconciledBalance: 9995,
            difference: 0,
        },
    ];
    demo.taxDocuments = [
        { id: generateId("tax"), kind: "Compra", date: "2026-01-04", party: "Importadora Litoral", documentType: "CCF", netAmount: 2000, ivaAmount: 260, totalAmount: 2260, withholding: 0 },
        { id: generateId("tax"), kind: "Venta", date: "2026-01-08", party: "Cliente contado", documentType: "Factura", netAmount: 1500, ivaAmount: 195, totalAmount: 1695, withholding: 0 },
        { id: generateId("tax"), kind: "Venta", date: "2026-01-12", party: "Tecnología del Centro, S.A.", documentType: "CCF", netAmount: 800, ivaAmount: 104, totalAmount: 904, withholding: 0 },
    ];
    demo.payrollRows = [
        { id: generateId("pay"), period: "2026-01", employee: "Alicia Romero", area: "Administración", gross: 900, isssEmployee: 27, afpEmployee: 65.25, isr: 40, isssEmployer: 67.5, afpEmployer: 78.75, netPay: 767.75 },
    ];
    demo.internalControls = INTERNAL_CONTROL_LIBRARY.map((control, index) => ({
        ...control,
        implemented: index < 6,
        notes: index < 6 ? "Control en operación con evidencia documental." : "",
    }));
    demo.closingChecklists = {
        monthly: MONTHLY_CLOSE_TEMPLATE.map((label, index) => ({ id: `mclose-${index + 1}`, label, completed: index < 5, notes: index < 5 ? "Ejecutado en enero 2026." : "" })),
        annual: ANNUAL_CLOSE_TEMPLATE.map((label, index) => ({ id: `aclose-${index + 1}`, label, completed: false, notes: "" })),
    };
    return demo;
}

function mergeControls(savedControls) {
    const incoming = Array.isArray(savedControls) ? savedControls : [];
    return INTERNAL_CONTROL_LIBRARY.map((control) => {
        const found = incoming.find((item) => item.id === control.id);
        return {
            ...control,
            implemented: Boolean(found?.implemented),
            notes: found?.notes || "",
        };
    });
}

function mergeChecklist(savedList, template, prefix) {
    const incoming = Array.isArray(savedList) ? savedList : [];
    return template.map((label, index) => {
        const id = `${prefix}-${index + 1}`;
        const found = incoming.find((item) => item.id === id || item.label === label);
        return {
            id,
            label,
            completed: Boolean(found?.completed),
            notes: found?.notes || "",
        };
    });
}

function getMovementsByAccount() {
    const map = new Map();
    state.journalEntries.forEach((entry) => {
        entry.lines.forEach((line) => {
            const existing = map.get(line.accountCode) || { debit: 0, credit: 0 };
            existing.debit += toNumber(line.debit);
            existing.credit += toNumber(line.credit);
            map.set(line.accountCode, existing);
        });
    });
    return map;
}

function getAccount(code) {
    return state.chartOfAccounts.find((account) => account.code === code);
}

function getPostableAccounts() {
    return sortAccounts(state.chartOfAccounts.filter((account) => account.postable));
}

function getSignedBalance(code, debit, credit) {
    return isDebitClass(code) ? round2(debit - credit) : round2(credit - debit);
}

function getAccountNetBalance(code) {
    const movements = getMovementsByAccount().get(code) || { debit: 0, credit: 0 };
    return getSignedBalance(code, movements.debit, movements.credit);
}

function buildRowsByPrefix(prefix) {
    return getPostableAccounts()
        .filter((account) => account.code.startsWith(prefix))
        .map((account) => ({
            label: `${account.code} · ${account.name}`,
            amount: round2(getAccountNetBalance(account.code)),
        }))
        .filter((row) => Math.abs(row.amount) > 0.005);
}

function summarizeDraft(draft) {
    const debit = round2(draft.lines.reduce((sum, line) => sum + toNumber(line.debit), 0));
    const credit = round2(draft.lines.reduce((sum, line) => sum + toNumber(line.credit), 0));
    return {
        debit,
        credit,
        diff: round2(debit - credit),
    };
}

function renderMetricCard(label, value, caption) {
    return `
        <article class="metric-card">
            <p>${escapeHtml(label)}</p>
            <strong>${escapeHtml(value)}</strong>
            <p>${escapeHtml(caption)}</p>
        </article>
    `;
}

function renderDetailTile(label, value) {
    return `
        <div class="detail-tile">
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
        </div>
    `;
}

function renderInput(name, label, value = "", type = "text", placeholder = "") {
    return `
        <div class="form-field">
            <label for="${name}">${escapeHtml(label)}</label>
            <input id="${name}" name="${name}" type="${type}" value="${escapeAttribute(value)}" placeholder="${escapeAttribute(placeholder)}">
        </div>
    `;
}

function renderSelect(name, label, options, selected) {
    const normalizedOptions = options.map((option) => {
        if (typeof option === "object" && option !== null) {
            return {
                value: String(option.value ?? ""),
                label: String(option.label ?? option.value ?? ""),
            };
        }
        const clean = String(option);
        return { value: clean, label: clean };
    });
    return `
        <div class="form-field">
            <label for="${name}">${escapeHtml(label)}</label>
            <select id="${name}" name="${name}">
                <option value="">Selecciona</option>
                ${normalizedOptions.map((option) => {
                    return `<option value="${escapeAttribute(option.value)}" ${option.value === selected ? "selected" : ""}>${escapeHtml(option.label)}</option>`;
                }).join("")}
            </select>
        </div>
    `;
}

function renderStatementRow(row) {
    return `<tr><td>${escapeHtml(row.label)}</td><td class="numeric">${formatMoney(row.amount)}</td></tr>`;
}

function renderPayrollEntryRows(totals) {
    const rows = [
        ["610101 · Sueldos administrativos", totals.gross, 0],
        ["610106 · ISSS patronal", totals.isssEmployer, 0],
        ["610107 · AFP patronal", totals.afpEmployer, 0],
        ["210301 · Sueldos por pagar", 0, totals.netPay],
        ["210302 · ISSS por pagar", 0, totals.isssEmployee + totals.isssEmployer],
        ["210303 · AFP por pagar", 0, totals.afpEmployee + totals.afpEmployer],
        ["210203 · ISR retenido por pagar", 0, totals.isr],
    ];
    return rows.map((row) => `
        <tr>
            <td>${escapeHtml(row[0])}</td>
            <td class="numeric">${row[1] ? formatMoney(row[1]) : ""}</td>
            <td class="numeric">${row[2] ? formatMoney(row[2]) : ""}</td>
        </tr>
    `).join("");
}

function findManualRule(account) {
    const name = account.name.toLowerCase();
    if (name.includes("caja") || name.includes("banco")) return ACCOUNT_MANUAL.find((row) => row.key === "cash");
    if (name.includes("cliente")) return ACCOUNT_MANUAL.find((row) => row.key === "clients");
    if (name.includes("inventario")) return ACCOUNT_MANUAL.find((row) => row.key === "inventory");
    if (name.includes("iva crédito")) return ACCOUNT_MANUAL.find((row) => row.key === "vatcredit");
    if (name.includes("iva débito")) return ACCOUNT_MANUAL.find((row) => row.key === "vatdebit");
    if (name.includes("depreciación acumulada")) return ACCOUNT_MANUAL.find((row) => row.key === "depreciation");
    if (name.includes("equipo") || name.includes("edificio") || name.includes("terreno")) return ACCOUNT_MANUAL.find((row) => row.key === "ppe");
    if (name.includes("proveedor")) return ACCOUNT_MANUAL.find((row) => row.key === "suppliers");
    if (name.includes("sueldo") || name.includes("isss") || name.includes("afp")) return ACCOUNT_MANUAL.find((row) => row.key === "payroll");
    if (name.includes("capital")) return ACCOUNT_MANUAL.find((row) => row.key === "capital");
    if (name.includes("venta") || name.includes("ingreso")) return ACCOUNT_MANUAL.find((row) => row.key === "sales");
    return ACCOUNT_MANUAL.find((row) => row.key === "expenses");
}

function resolveBankName(bankId) {
    const found = state.bankAccounts.find((item) => item.id === bankId);
    return found ? `${found.institution} / ${found.name}` : bankId;
}

function getDefaultMayorAccount() {
    return DEFAULT_ACCOUNTS.find((account) => account.postable)?.code || "110201";
}

function createJournalDraft() {
    return {
        date: today(),
        reference: "",
        concept: "",
        lines: [createJournalLine(), createJournalLine()],
    };
}

function createJournalLine() {
    return {
        id: generateId("line"),
        accountCode: "",
        thirdParty: "",
        documentType: "",
        taxType: "",
        costCenter: "",
        debit: "",
        credit: "",
    };
}

function createEntry(date, reference, concept, linesData) {
    return { id: generateId("entry"), date, reference, concept, lines: linesData };
}

function line(accountCode, debit, credit, thirdParty = "", documentType = "", taxType = "", costCenter = "") {
    return { accountCode, debit, credit, thirdParty, documentType, taxType, costCenter };
}

function sumEntryAmount(entry) {
    return entry.lines.reduce((sum, lineItem) => sum + toNumber(lineItem.debit), 0);
}

function summarizeBalances(rows, field) {
    return round2(rows.reduce((sum, row) => sum + toNumber(row[field]), 0));
}

function sumAmounts(rows) {
    return round2(rows.reduce((sum, row) => sum + row.amount, 0));
}

function completionRate(done, total) {
    if (!total) return 0;
    return Math.round((done / total) * 100);
}

function getDaysOverdue(dateString) {
    if (!dateString) return 0;
    const target = parseDateInput(dateString);
    const now = parseDateInput(today());
    if (!target || !now) {
        return 0;
    }
    target.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    if (target >= now) {
        return 0;
    }
    return Math.floor((now - target) / (1000 * 60 * 60 * 24));
}

function monthDiff(startDate, endDate) {
    const start = parseDateInput(startDate);
    const end = parseDateInput(endDate);
    if (!start || !end) {
        return 0;
    }
    return Math.max(0, (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()));
}

function sortAccounts(accounts) {
    return [...accounts].sort((a, b) => a.code.localeCompare(b.code, "es"));
}

function cloneAccount(account) {
    return { ...account };
}

function isDebitClass(code) {
    return ["1", "5", "6", "8"].includes(String(code).charAt(0));
}

function getAccountLevel(code) {
    if (code.length <= 1) return 0;
    if (code.length === 2) return 1;
    if (code.length <= 4) return 2;
    return 3;
}

function parseDateInput(dateString) {
    if (!dateString) {
        return null;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        const [year, month, day] = dateString.split("-").map(Number);
        return new Date(year, month - 1, day);
    }
    const parsed = new Date(dateString);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function today() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function formatMoney(value) {
    return moneyFormatter.format(toNumber(value));
}

function formatDate(dateString) {
    const date = parseDateInput(dateString);
    return date ? shortDateFormatter.format(date) : "—";
}

function toNumber(value) {
    const result = Number(value);
    return Number.isFinite(result) ? result : 0;
}

function round2(value) {
    return Math.round(toNumber(value) * 100) / 100;
}

function generateId(prefix) {
    return `${prefix}-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36).slice(-4)}`;
}

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll("\"", "&quot;")
        .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
    return escapeHtml(value).replaceAll("`", "&#96;");
}

function showToast(message, tone = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${tone}`;
    toast.textContent = message;
    refs.toastContainer.appendChild(toast);
    window.setTimeout(() => {
        toast.remove();
    }, 3200);
}
