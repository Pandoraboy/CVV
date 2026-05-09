import "./App.css";

const servicios = [
  {
    titulo: "Sistemas a medida",
    texto: "Plataformas simples para ordenar clientes, pedidos e inventario.",
    icono: "bi-window-stack",
  },
  {
    titulo: "Automatización",
    texto: "Transformamos pasos manuales en flujos digitales rápidos.",
    icono: "bi-arrow-repeat",
  },
  {
    titulo: "Paneles administrativos",
    texto: "Dashboards claros para revisar datos sin planillas sueltas.",
    icono: "bi-bar-chart-line-fill",
  },
  {
    titulo: "Conexión de datos",
    texto: "Integramos formularios, bases de datos y reportes externos.",
    icono: "bi-database-fill",
  },
];

const problemas = [
  "Pedidos perdidos entre mensajes.",
  "Inventario desactualizado.",
  "Reportes hechos a mano.",
  "Datos duplicados en Excel.",
  "Procesos que dependen de una sola persona.",
];

export default function App() {
  return (
    <div className="dashboard-container">
      {/* SIDEBAR FIJO A LA IZQUIERDA */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon-box">
            <i className="bi bi-box-seam-fill"></i>
          </div>
          <div className="brand-text">
            <h1>Don Pandora</h1>
            <span>Soluciones Digitales</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="nav-item active"><i className="bi bi-house-door"></i> Inicio</a>
          <a href="#" className="nav-item"><i className="bi bi-layers"></i> Servicios</a>
          <a href="#" className="nav-item"><i className="bi bi-shield-check"></i> Proceso</a>
          <a href="#" className="nav-item"><i className="bi bi-chat-dots"></i> Contacto</a>
        </nav>

        <div className="sidebar-footer">
          <div className="mission-card">
            <small>MISIÓN</small>
            <p>Ordenar y automatizar negocios reales.</p>
          </div>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="main-content">
        <header className="main-header">
          <div>
            <span className="section-label">DASHBOARD COMERCIAL</span>
            <h2>¿Quién es Don Pandora?</h2>
          </div>
          <button className="btn-cta">
            Solicitar diagnóstico <i className="bi bi-arrow-right-short"></i>
          </button>
        </header>

        {/* HERO CARD */}
        <section className="hero-section">
          <div className="hero-content">
            <span className="pill">Tecnología humana</span>
            <h3>Soluciones simples para negocios que necesitan orden y control.</h3>
            <p>Ayudamos a pymes a transformar el caos en herramientas claras: paneles, automatizaciones y sistemas adaptados a la lógica del negocio.</p>
            <div className="hero-tags">
              <span>#Automatización</span>
              <span>#Eficiencia</span>
              <span>#Orden</span>
            </div>
          </div>
          <div className="hero-avatar">
            <div className="avatar-circle">
              <i className="bi bi-cpu-fill"></i>
            </div>
            <h4>Don Pandora</h4>
            <small>Traductor de tecnología</small>
          </div>
        </section>

        {/* ESTADÍSTICAS RÁPIDAS */}
        <div className="stats-row">
          <div className="stat-card"><strong>4</strong><span>Áreas clave</span></div>
          <div className="stat-card"><strong>100%</strong><span>Práctico</span></div>
          <div className="stat-card"><strong>1</strong><span>Base adaptable</span></div>
          <div className="stat-card"><strong>∞</strong><span>Potencial</span></div>
        </div>

        {/* GRID DE SERVICIOS Y PROBLEMAS */}
        <div className="info-grid">
          <div className="card-panel">
            <div className="card-header">
              <h3>Qué podemos construir</h3>
            </div>
            <div className="services-stack">
              {servicios.map((s) => (
                <div className="service-item" key={s.titulo}>
                  <div className="service-icon-container">
                    <i className={`bi ${s.icono}`}></i>
                  </div>
                  <div className="service-text">
                    <h4>{s.titulo}</h4>
                    <p>{s.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-panel">
            <div className="card-header">
              <h3>¿Te suena familiar?</h3>
            </div>
            <div className="problems-list">
              {problemas.map((p, i) => (
                <div className="problem-entry" key={i}>
                  <i className="bi bi-x-circle-fill"></i>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}