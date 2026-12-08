import { useState } from "react";

function ModalProducto({ producto, onClose, onAgregarCarrito }) {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  if (!producto) return null;

  const nombre = producto.nombre || producto.nombre_producto || "Detalle del Producto";
  const imagen = producto.imagen || "pastel.jpg";
  const precioUnitario = Number(producto.precio) || 0;
  const subtotal = (precioUnitario * cantidad).toFixed(2);

  const handleAgregar = () => {
    if (onAgregarCarrito) {
      onAgregarCarrito(producto, cantidad);
      setAgregado(true);
      setTimeout(() => {
        setAgregado(false);
        onClose();
      }, 1200);
    }
  };

  return (
    <div className="modal-backdrop-dulces" onClick={onClose}>
      <div
        className="modal-card-dulces"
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
                  e.target.src = "/imagenes/pastel.jpg";
                }}
              />
            </div>
          </div>

          {/* COLUMNA DETALLES */}
          <div className="col-md-7 p-4 p-lg-5">
            <span className="modal-tag">REPOSTERÍA CASERA • 100% ARTESANAL</span>

            <h3 className="modal-title mt-2 mb-3">{nombre}</h3>

            <p className="modal-description mb-4">
              {producto.descripcion ||
                "Delicioso postre casero preparado bajo pedido con ingredientes seleccionados y dedicación artesanal."}
            </p>

            <div className="modal-features-list mb-4">
              <div className="feature-item d-flex align-items-center gap-2 mb-2">
                <span>🥣</span>
                <small className="text-muted">Horneado fresco bajo pedido</small>
              </div>
              <div className="feature-item d-flex align-items-center gap-2">
                <span>✨</span>
                <small className="text-muted">Ingredientes de calidad garantizada</small>
              </div>
            </div>

            {/* PRECIO Y SELECTOR DE CANTIDAD */}
            <div className="modal-price-card d-flex align-items-center justify-content-between p-3 rounded-3 mb-4">
              <div>
                <span className="d-block text-muted small">Precio Unitario</span>
                <span className="modal-price">Bs. {precioUnitario.toFixed(2)}</span>
              </div>

              {/* CONTADOR DE CANTIDAD */}
              <div className="modal-qty-selector">
                <span className="d-block text-muted small mb-1">Cantidad</span>
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn-qty-modal"
                    onClick={() => setCantidad((prev) => Math.max(1, prev - 1))}
                    disabled={cantidad <= 1}
                  >
                    −
                  </button>
                  <span className="qty-modal-number">{cantidad}</span>
                  <button
                    type="button"
                    className="btn-qty-modal"
                    onClick={() => setCantidad((prev) => prev + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* BOTÓN AGREGAR AL CARRITO */}
            <div className="d-flex flex-column gap-2">
              <button
                type="button"
                className={`btn-agregar-carrito-modal ${agregado ? "agregado" : ""}`}
                onClick={handleAgregar}
                disabled={agregado}
              >
                {agregado ? (
                  <>🎉 ¡Agregado al Carrito!</>
                ) : (
                  <>🛒 Agregar al Carrito • Bs. {subtotal}</>
                )}
              </button>

              <button
                type="button"
                className="btn-modal-cerrar w-100"
                onClick={onClose}
              >
                Seguir explorando
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ModalProducto;
