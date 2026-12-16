function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <img
          className="brand-logo"
          src="/brand/logo-horizontal.svg"
          alt="PS Copiers Service"
          width="500"
          height="500"
        />
      </header>

      <main id="contenido" className="intro">
        <p className="eyebrow">Soluciones de impresión para empresas</p>
        <h1>
          Tu empresa nunca debería detenerse por una <span>impresora.</span>
        </h1>
        <p className="intro-description">
          Equipos, servicio técnico e insumos para acompañar las necesidades de
          impresión de tu empresa.
        </p>
      </main>

      <footer className="site-footer">
        <p>PS Copiers</p>
        <p>Alquiler · Venta · Servicio técnico · Insumos</p>
      </footer>
    </div>
  );
}

export default App;

