function ModalPaquetes({ paquete, onClose }) {
  if (!paquete) return null;

  const nombre = paquete.nombre_paquete || paquete.nombre || "Paquete Especial";
  const imagen = paquete.imagen || "banner.jpg";

  return (
    <div className="modal-backdrop-dulces" onClick={onClose}>
      <div
        className="modal-card-dulces modal-card-paquete"
        onClick={(e) => e.stopPropagation()}
      >
        {/* BOTÓN CERRAR FLOTANTE */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          ✕
        </button>

        <div className="row g-0 align-items-center">

          {/* COLUMNA FOTO */}
          <div className="col-md-5">
            <div className="modal-img-wrap">
              <img
                src={`/imagenes/${imagen}`}
                alt={nombre}
                className="modal-img img-fluid"
                onError={(e) => {
                  e.target.src = "/imagenes/banner.jpg";
                }}
              />
            </div>
          </div>

          {/* COLUMNA DETALLES */}
          <div className="col-md-7 p-4 p-lg-5">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="modal-tag">PAQUETE DE EVENTO • CELEBRACIÓN</span>
              <span>⭐⭐⭐⭐⭐</span>
            </div>

            <h3 className="modal-title mb-3">Paquete {nombre}</h3>

            <p className="modal-description mb-4">
              {paquete.descripcion}
            </p>

            <div className="modal-features-list mb-4">
              <div className="feature-item d-flex align-items-center gap-2 mb-2">
                <span>🎂</span>
                <small className="text-muted">Pastel principal con diseño temático</small>
              </div>
              <div className="feature-item d-flex align-items-center gap-2 mb-2">
                <span>🧁</span>
                <small className="text-muted">Mesa dulce variada (cupcakes, galletas, macarons)</small>
              </div>
              <div className="feature-item d-flex align-items-center gap-2">
                <span>✨</span>
                <small className="text-muted">Montaje y presentación profesional para el evento</small>
              </div>
            </div>

            {/* PRECIO */}
            <div className="modal-price-card d-flex align-items-center justify-content-between p-3 rounded-3 mb-4">
              <div>
                <span className="d-block text-muted small">Costo Total del Paquete</span>
                <span className="modal-price">Bs. {paquete.precio}</span>
              </div>
              <span className="badge-disponible">Servicio Completo</span>
            </div>

            <div>
              <button
                type="button"
                className="btn-modal-cerrar w-100"
                onClick={onClose}
              >
                Volver a la selección de paquetes
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ModalPaquetes;
