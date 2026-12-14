/* ===== CAMBIO DE IDIOMA ES / EN - Milton & Asociados =====
   Para corregir una traducción, edite el texto en inglés (lado derecho).
   Si cambia un texto en español en el HTML, cámbielo también aquí (lado izquierdo). */
(function () {
  // Títulos con palabras resaltadas: se reemplazan completos
  const TITULOS = {
    '.hero h1': 'Intelligent <em>Audit</em> and<br />Financial <span class="gold">Automation</span>',
    '#servicios .section-title': 'Our Professional <span>Services</span>',
    '#nosotros .section-title': 'The firm that combines<br /><span>technical rigor</span> with innovation',
    '#portafolio .section-title': 'Solutions that <span>create value</span>',
    '#tecnologias .section-title': '<span>Cutting-edge</span> tools',
    '.testimonials-bg .section-title': 'What our <span>clients</span> say',
    '#contacto .section-title': "Let's talk about your <span>project</span>"
  };

  const EN = {
    // Menú y portada
    "Auditoría · Automatización · IA": "Audit · Automation · AI",
    "Servicios": "Services",
    "Nosotros": "About us",
    "Portafolio": "Portfolio",
    "Descargas": "Downloads",
    "Tecnologías": "Technologies",
    "Contacto": "Contact",
    "Consultoría": "Consulting",
    "✦ Cusco · Perú · Firma Especializada": "✦ Cusco · Peru · Specialized Firm",
    "Transformamos procesos contables y de auditoría mediante automatización avanzada, análisis financiero y soluciones inteligentes basadas en Excel, VBA e Inteligencia Artificial.": "We transform accounting and audit processes through advanced automation, financial analysis and smart solutions built on Excel, VBA and Artificial Intelligence.",
    "⚡ Nuestros Servicios": "⚡ Our Services",
    "📋 Solicitar Consultoría": "📋 Request a Consultation",
    "Años de experiencia de los Socios": "Years of Partner experience",
    "Empresas auditadas": "Companies audited",
    "Herramientas desarrolladas": "Tools developed",
    "Compromiso profesional": "Professional commitment",

    // Servicios
    "Especialización": "Expertise",
    "Combinamos rigor técnico en auditoría con tecnología de vanguardia para entregar soluciones precisas, eficientes y de alto impacto.": "We combine technical rigor in auditing with cutting-edge technology to deliver accurate, efficient, high-impact solutions.",
    "Auditoría Financiera": "Financial Audit",
    "Exámenes independientes conforme a NIAS. Evaluación de riesgos, determinación de materialidad, papeles de trabajo y emisión de informes profesionales.": "Independent audits in accordance with ISAs. Risk assessment, materiality, working papers and professional audit reports.",
    "NIAS": "ISA",
    "Riesgos": "Risks",
    "Materialidad": "Materiality",
    "NIIF": "IFRS",
    "Solicitar servicio": "Request service",
    "Automatización VBA y Excel": "VBA and Excel Automation",
    "Desarrollo de macros profesionales, automatización de reportes, conciliaciones automáticas, cruce masivo de datos y dashboards interactivos.": "Professional macro development, report automation, automatic reconciliations, bulk data matching and interactive dashboards.",
    "Inteligencia de Datos": "Data Intelligence",
    "Dashboards financieros y gerenciales con Power BI, KPIs estratégicos, visualización avanzada de datos y modelos predictivos para la toma de decisiones.": "Financial and management dashboards with Power BI, strategic KPIs, advanced data visualization and predictive models for decision-making.",
    "Predictivos": "Predictive",
    "Control Interno y COSO": "Internal Control and COSO",
    "Implementación y evaluación de marcos de control interno bajo COSO, gestión integral de riesgos y diseño de procedimientos de control efectivos.": "Implementation and assessment of COSO internal control frameworks, enterprise risk management and design of effective control procedures.",
    "Controles": "Controls",
    "Auditoría Interna": "Internal Audit",
    "Consultoría NIIF y Tributaria": "IFRS and Tax Consulting",
    "Asesoramiento en adopción e implementación de NIIF, conversión de estados financieros, consultoría tributaria y cumplimiento regulatorio. Estamos en proceso de la Certificación ACCA.": "Advice on IFRS adoption and implementation, financial statement conversion, tax consulting and regulatory compliance. ACCA certification in progress.",
    "Tributario": "Tax",
    "Cumplimiento": "Compliance",
    "IA Aplicada a Auditoría": "AI Applied to Auditing",
    "Soluciones empresariales con inteligencia artificial para automatizar procesos de auditoría, detección de anomalías y análisis masivo de transacciones.": "Business solutions using artificial intelligence to automate audit processes, detect anomalies and analyze large volumes of transactions.",
    "IA": "AI",
    "Anomalías": "Anomalies",

    // Nosotros
    "¿Por qué elegirnos?": "Why choose us?",
    "Somos una firma especializada que combina más de 20 años de experiencia de sus asociados con tecnología de automatización e inteligencia artificial.": "We are a specialized firm combining our partners' 20+ years of experience with automation and artificial intelligence technology.",
    "+20 años de experiencia de los Socios Fundadores": "20+ years of Founding Partner experience",
    "Trayectoria probada en auditoría financiera y control interno": "Proven track record in financial audit and internal control",
    "Automatización avanzada": "Advanced automation",
    "Herramientas VBA e IA que reducen tiempos hasta un 80%": "VBA and AI tools that cut processing time by up to 80%",
    "Estándares internacionales": "International standards",
    "NIIF, NIAS y COSO aplicados con rigor metodológico": "IFRS, ISA and COSO applied with methodological rigor",
    "Soluciones a medida": "Tailored solutions",
    "Cada proyecto es diseñado según las necesidades del cliente": "Every project is designed around the client's needs",
    "Equipo certificado": "Certified team",
    "CPCCs y Maestros en Auditoría con formación internacional": "Certified Public Accountants and Audit Master's holders with international training",
    "Enfoque estratégico": "Strategic approach",
    "Informes que generan valor real para la toma de decisiones": "Reports that add real value to decision-making",
    "Años de experiencia de los socios": "Years of partner experience",
    "Empresas atendidas": "Companies served",
    "% Satisfacción": "% Satisfaction",
    "Fundación de la firma": "Firm founded",
    "— Inicio de operaciones en auditoría financiera y consultoría en Cusco, Perú.": "— Began operations in financial audit and consulting in Cusco, Peru.",
    "Incorporación tecnológica": "Technology adoption",
    "— Desarrollo de herramientas VBA y modelos financieros automatizados.": "— Development of VBA tools and automated financial models.",
    "Expansión digital": "Digital expansion",
    "— Integración de Power BI, Power Query e Inteligencia Artificial en los procesos de auditoría.": "— Power BI, Power Query and Artificial Intelligence integrated into audit processes.",
    "Hoy": "Today",
    "— Firma de referencia en automatización inteligente de auditoría en la región.": "— A leading firm in intelligent audit automation in the region.",

    // Portafolio
    "Herramientas desarrolladas para automatizar procesos de auditoría, control y análisis financiero.": "Tools built to automate audit, control and financial analysis processes.",
    "Dashboard Financiero Gerencial": "Management Financial Dashboard",
    "Panel de control con KPIs financieros en tiempo real, análisis de variaciones y alertas automáticas para la gerencia.": "Control panel with real-time financial KPIs, variance analysis and automatic alerts for management.",
    "▶ Auto_Conciliacion() — 2.847 registros procesados en 3.2s": "▶ Auto_Conciliacion() — 2,847 records processed in 3.2s",
    "Macro VBA": "VBA Macro",
    "Sistema de Conciliación Automática": "Automatic Reconciliation System",
    "Macro VBA que procesa miles de registros contables, detecta diferencias y genera reportes en segundos.": "A VBA macro that processes thousands of accounting records, detects differences and generates reports in seconds.",
    "✓ Papel de Trabajo A-01 — Riesgo: Bajo · Materialidad: $45K": "✓ Working Paper A-01 — Risk: Low · Materiality: $45K",
    "Auditoría": "Audit",
    "Sistema de Papeles de Trabajo": "Working Papers System",
    "Plantillas inteligentes de papeles de trabajo que automatizan la documentación de auditoría según NIAS.": "Smart working paper templates that automate audit documentation in line with ISAs.",
    "Modelo Financiero": "Financial Model",
    "Modelo de Análisis de Riesgos": "Risk Analysis Model",
    "Herramienta Excel con matrices de riesgo inherente y de control, completamente automatizada con VBA.": "Excel tool with inherent and control risk matrices, fully automated with VBA.",
    "IA detectó 127 anomalías — Confianza: 94.3%": "AI detected 127 anomalies — Confidence: 94.3%",
    "IA · Machine Learning": "AI · Machine Learning",
    "Detector de Anomalías Contables": "Accounting Anomaly Detector",
    "Modelo de IA que analiza transacciones masivas y detecta operaciones inusuales o potencialmente fraudulentas.": "An AI model that analyzes large volumes of transactions and flags unusual or potentially fraudulent operations.",
    "Power BI · 15 KPIs · Actualización: Tiempo real": "Power BI · 15 KPIs · Refresh: Real time",
    "Dashboard Ejecutivo de Control": "Executive Control Dashboard",
    "Tablero gerencial en Power BI con 15 KPIs estratégicos, actualización automática y alertas de desvíos.": "Power BI management dashboard with 15 strategic KPIs, automatic refresh and deviation alerts.",
    "* Las cifras mostradas en las tarjetas son ejemplos ilustrativos.": "* Figures shown on the cards are illustrative examples.",

    // Tecnologías y testimonios
    "Stack Tecnológico": "Tech Stack",
    "Dominamos las tecnologías más potentes para la automatización y análisis financiero empresarial.": "We master the most powerful technologies for business automation and financial analysis.",
    "IA / ML": "AI / ML",
    "Testimonios": "Testimonials",
    "\"Las herramientas VBA que desarrollaron redujeron el tiempo de procesar información de días a horas.\"": "\"The VBA tools they developed cut our data processing time from days to hours.\"",
    "GORE Cusco - Tesorería": "GORE Cusco - Treasury",
    "Automatización DJ SIRE - SUNAT": "DJ SIRE - SUNAT Automation",
    "\"El dashboard gerencial que implementaron nos dio visibilidad total sobre nuestros KPIs en tiempo real. Ahora tomamos decisiones basadas en datos precisos y actualizados.\"": "\"The management dashboard they implemented gave us full real-time visibility of our KPIs. We now make decisions based on accurate, up-to-date data.\"",
    "Director General · Grupo Empresarial Cusco": "General Manager · Grupo Empresarial Cusco",
    "\"Su expertise en auditoría financiera fue fundamental para nuestra Organización.\"": "\"Their financial audit expertise was essential to our Organization.\"",

    // Contacto y formulario
    "Contáctenos para una consultoría inicial sin costo. Respondemos en menos de 24 horas hábiles.": "Contact us for a free initial consultation. We reply within 24 business hours.",
    "Socios Fundadores": "Founding Partners",
    "Máster en Auditoría de Cuentas – UNIR": "Master's in Auditing – UNIR",
    "Especialista en Auditoría Financiera y Automatización, Certificado NIIF ACCA 2026": "Financial Audit and Automation Specialist, ACCA IFRS Certificate 2026",
    "Cel.: +51 957 601 844": "Mobile: +51 957 601 844",
    "Auditor Independiente": "Independent Auditor",
    "Especialista en Control Interno": "Internal Control Specialist",
    "Profesionales con más de 20 años de experiencia en auditoría financiera, control interno, consultoría empresarial y automatización de procesos contables.": "Professionals with over 20 years of experience in financial audit, internal control, business consulting and accounting process automation.",
    "Correo corporativo": "Business email",
    "Ubicación": "Location",
    "Cusco, Perú": "Cusco, Peru",
    "Solicitar consultoría": "Request a consultation",
    "Cuéntenos su caso y le proponemos la solución ideal para su empresa.": "Tell us about your case and we will propose the right solution for your company.",
    "Nombre completo *": "Full name *",
    "Empresa / Organización": "Company / Organization",
    "Correo electrónico *": "Email *",
    "Teléfono / WhatsApp": "Phone / WhatsApp",
    "Servicio de interés *": "Service of interest *",
    "Seleccione un servicio": "Select a service",
    "Consultoría NIIF / NIAS": "IFRS / ISA Consulting",
    "Inteligencia de Datos / Power BI": "Data Intelligence / Power BI",
    "Otros": "Other",
    "Descripción del proyecto *": "Project description *",
    "🚀 Enviar solicitud": "🚀 Send request",
    "Enviando...": "Sending...",
    "¡Solicitud enviada!": "Request sent!",
    "Nos comunicaremos con usted en menos de 24 horas hábiles.": "We will contact you within 24 business hours.",
    "No se pudo enviar el mensaje. Escríbanos por": "Your message could not be sent. Contact us via",
    "o a": "or at",

    // Pie de página
    "Firma especializada en auditoría financiera, automatización contable e inteligencia empresarial. Cusco, Perú.": "A firm specialized in financial audit, accounting automation and business intelligence. Cusco, Peru.",
    "📍 Cusco, Perú · milton-asoc.tech": "📍 Cusco, Peru · milton-asoc.tech",
    "Navegación": "Navigation",
    "Automatización VBA": "VBA Automation",
    "Control Interno": "Internal Control",
    "IA para Auditoría": "AI for Auditing",
    "© 2026 Milton & Asociados S.C. · +51 957 601 844 — Todos los derechos reservados": "© 2026 Milton & Asociados S.C. · +51 957 601 844 — All rights reserved",
    "Cusco · Perú · Auditoría · Automatización · IA": "Cusco · Peru · Audit · Automation · AI",

    // Atributos (ejemplos dentro de los campos)
    "Su nombre": "Your name",
    "Nombre de su empresa": "Your company name",
    "correo@empresa.com": "name@company.com",
    "Describa brevemente su necesidad o el proceso que desea automatizar / auditar...": "Briefly describe your need or the process you want to automate / audit...",
    "Menú": "Menu"
  };

  const INVERSO = {};
  Object.keys(EN).forEach(es => { INVERSO[EN[es]] = es; });

  let idioma = 'es';
  try { if (localStorage.getItem('idioma') === 'en') idioma = 'en'; } catch (e) {}

  const originales = new WeakMap();
  const limpiar = s => s.replace(/\s+/g, ' ').trim();
  const selectorTitulos = Object.keys(TITULOS).join(',');

  // El formulario debe seguir enviando el servicio en español
  document.querySelectorAll('#f-servicio option:not([value])').forEach(o => { o.value = o.textContent; });

  function traducirNodo(nodo, dinamico) {
    const padre = nodo.parentElement;
    if (!padre || padre.closest('script, style, #btn-idioma, ' + selectorTitulos)) return;
    if (!originales.has(nodo)) {
      let texto = nodo.nodeValue;
      let clave = limpiar(texto);
      // Textos que la página vuelve a escribir ya en inglés (botón del formulario)
      if (dinamico && !(clave in EN) && clave in INVERSO) {
        clave = INVERSO[clave];
        texto = clave;
      }
      if (!(clave in EN)) return;
      originales.set(nodo, { texto, clave });
    }
    const { texto, clave } = originales.get(nodo);
    nodo.nodeValue = idioma === 'en'
      ? texto.match(/^\s*/)[0] + EN[clave] + texto.match(/\s*$/)[0]
      : texto;
  }

  function traducirTodo(raiz, dinamico) {
    if (raiz.nodeType === Node.TEXT_NODE) return traducirNodo(raiz, dinamico);
    const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    while (recorrido.nextNode()) traducirNodo(recorrido.currentNode, dinamico);
  }

  // Títulos
  const titulos = Object.entries(TITULOS)
    .map(([sel, en]) => ({ el: document.querySelector(sel), en }))
    .filter(t => t.el)
    .map(t => ({ ...t, es: t.el.innerHTML }));

  // Atributos
  const atributos = [];
  ['placeholder', 'aria-label'].forEach(nombre => {
    document.querySelectorAll('[' + nombre + ']').forEach(el => {
      const es = el.getAttribute(nombre);
      if (es in EN) atributos.push({ el, nombre, es, en: EN[es] });
    });
  });
  const meta = document.querySelector('meta[name="description"]');
  if (meta) atributos.push({ el: meta, nombre: 'content', es: meta.content,
    en: 'Firm specialized in Financial Audit, VBA and Excel Automation, COSO Internal Control, IFRS/ISA and AI business solutions. Cusco, Peru.' });
  const wsp = document.querySelector('.whatsapp-btn');
  if (wsp) atributos.push({ el: wsp, nombre: 'href', es: wsp.getAttribute('href'),
    en: 'https://wa.me/51957601844?text=' + encodeURIComponent("Hello, I'm interested in learning about your services.") });
  const tituloES = document.title;

  // Botón
  const estilo = document.createElement('style');
  estilo.textContent = '#btn-idioma{margin-left:auto;margin-right:10px;background:transparent;color:var(--primary);border:1px solid var(--border);border-radius:8px;padding:7px 12px;font:700 13px var(--font);cursor:pointer}#btn-idioma:hover{background:var(--primary-d)}';
  document.head.appendChild(estilo);
  const boton = document.createElement('button');
  boton.id = 'btn-idioma';
  boton.type = 'button';
  const menu = document.getElementById('menuBtn');
  menu.parentNode.insertBefore(boton, menu);

  function aplicar() {
    const en = idioma === 'en';
    document.documentElement.lang = idioma;
    document.title = en ? 'Milton & Asociados S.C. | Intelligent Audit and Financial Automation' : tituloES;
    boton.textContent = en ? 'ES' : 'EN';
    boton.setAttribute('aria-label', en ? 'Cambiar a español' : 'Switch to English');
    titulos.forEach(t => { t.el.innerHTML = en ? t.en : t.es; });
    atributos.forEach(a => a.el.setAttribute(a.nombre, en ? a.en : a.es));
    traducirTodo(document.body, false);
  }

  boton.addEventListener('click', () => {
    idioma = idioma === 'es' ? 'en' : 'es';
    try { localStorage.setItem('idioma', idioma); } catch (e) {}
    aplicar();
  });

  aplicar();

  // Traduce los mensajes que aparecen después (envío y error del formulario)
  new MutationObserver(cambios => {
    cambios.forEach(c => c.addedNodes.forEach(n => traducirTodo(n, true)));
  }).observe(document.body, { childList: true, subtree: true });
})();
