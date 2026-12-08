function Banner({ onOpenPedidos }) {
  return (
    <section className="hero-section position-relative overflow-hidden">
      <div className="container py-lg-5 py-4">
        <div className="row align-items-center g-5">

          {/* COLUMNA IZQUIERDA: CONTENIDO PRINCIPAL */}
          <div className="col-lg-6 text-lg-start text-center">

            {/* BADGE DESTACADO */}
            <div className="hero-badge d-inline-flex align-items-center gap-2 mb-3">
              <span className="hero-badge-icon">🧁</span>
              <span className="hero-badge-text">REPOSTERÍA 100% ARTESANAL</span>
            </div>

            {/* TÍTULO PRINCIPAL */}
            <h1 className="hero-title mb-3">
              Endulzamos tus{" "}
              <span className="hero-title-highlight">momentos</span> más especiales
            </h1>

            {/* DESCRIPCIÓN */}
            <p className="hero-description mb-4">
              Tortas personalizadas, cupcakes, postres individuales y mesas
              dulces preparadas con dedicación, ingredientes frescos y el
              auténtico toque casero que conquista a todos.
            </p>

            {/* BOTONES DE ACCIÓN */}
            <div className="d-flex align-items-center justify-content-lg-start justify-content-center gap-3 flex-wrap mb-4">
              <a href="#productos" className="btn-hero-primario">
                🍰 Explorar Productos
              </a>
              {onOpenPedidos && (
                <button
                  type="button"
                  className="btn-hero-secundario"
                  onClick={onOpenPedidos}
                >
                  ✨ Realizar Pedido
                </button>
              )}
            </div>

            {/* ESTADÍSTICAS / SOCIAL PROOF */}
            <div className="hero-stats-row d-flex align-items-center justify-content-lg-start justify-content-center gap-4 pt-3">
              <div className="stat-item text-center text-lg-start">
                <span className="stat-number">⭐ 4.9</span>
                <span className="stat-label">Satisfacción</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item text-center text-lg-start">
                <span className="stat-number">+500</span>
                <span className="stat-label">Celebraciones</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item text-center text-lg-start">
                <span className="stat-number">100%</span>
                <span className="stat-label">Casero y Fresco</span>
              </div>
            </div>

          </div>

          {/* COLUMNA DERECHA: LOGO PRINCIPAL DESTACADO Y TARJETAS FLOTANTES */}
          <div className="col-lg-6">
            <div className="hero-image-wrapper position-relative mx-auto">

              {/* CONTENEDOR DEL LOGO PRINCIPAL */}
              <div className="hero-image-frame hero-logo-frame">
                <img
                  src="/imagenes/logo.png"
                  alt="Logo Oficial Dulces Tentaciones"
                  className="hero-main-img hero-logo-img img-fluid"
                  onError={(e) => {
                    e.target.src = "/imagenes/Imagen de WhatsApp 2025-09-29 a las 21.58.25_35a63155.jpg";
                  }}
                />
              </div>

              {/* TARJETA FLOTANTE 1: PRODUCTO ESTRELLA */}
              <div className="hero-floating-card floating-card-bottom d-flex align-items-center gap-3">
                <div className="floating-card-icon">🍰</div>
                <div>
                  <span className="floating-card-tag">El favorito de la casa</span>
                  <span className="floating-card-title d-block">
                    Pasteles & Tortas de Autor
                  </span>
                </div>
              </div>

              {/* BADGE FLOTANTE 2: HORNEADO DIARIO */}
              <div className="hero-floating-badge floating-badge-top">
                <span>✨ Fresco del día</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Banner;
