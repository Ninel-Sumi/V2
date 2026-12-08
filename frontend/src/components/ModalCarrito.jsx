import React from "react";

function ModalCarrito({
  isOpen,
  onClose,
  items,
  onActualizarCantidad,
  onEliminarItem,
  onVaciarCarrito,
  onProcederReserva
}) {
  if (!isOpen) return null;

  const total = items.reduce(
    (sum, item) => sum + (Number(item.precio) || 0) * (Number(item.cantidad) || 1),
    0
  );

  const anticipo40 = (total * 0.40).toFixed(2);
  const saldo60 = (total * 0.60).toFixed(2);
  const totalItems = items.reduce((sum, item) => sum + (Number(item.cantidad) || 1), 0);

  return (
    <div
      className="carrito-drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="carrito-drawer-title"
    >
      <div
        className="carrito-drawer-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* BOTÓN CERRAR SUPERIOR */}
        <button
          type="button"
          className="carrito-btn-close"
          onClick={onClose}
          aria-label="Cerrar carrito de compras"
        >
          ✕
        </button>

        {/* CABECERA DEL CARRITO */}
        <div className="carrito-drawer-header">
          <div className="carrito-badge-top">
            <span>🛒</span> Mi Carrito Dulce
          </div>
          <h2 id="carrito-drawer-title" className="carrito-drawer-title">
            Productos Seleccionados
          </h2>
          <p className="carrito-drawer-subtitle">
            {totalItems > 0
              ? `Tienes ${totalItems} unidad${totalItems > 1 ? "es" : ""} lista${totalItems > 1 ? "s" : ""} para tu reserva.`
              : "Tu carrito está actualmente vacío."}
          </p>
        </div>

        {/* LISTA DE ITEMS */}
        <div className="carrito-drawer-body">
          {items.length === 0 ? (
            <div className="carrito-vacio-state">
              <span className="carrito-vacio-icon">🧁</span>
              <h4>Tu canasta está vacía</h4>
              <p>Explora nuestras creaciones y añade tus postres favoritos.</p>
              <button
                type="button"
                className="btn-ir-catalogo"
                onClick={onClose}
              >
                Ver Menú de Postres
              </button>
            </div>
          ) : (
            <div className="carrito-items-list">
              {items.map((item) => {
                const subtotal = (Number(item.precio) || 0) * (Number(item.cantidad) || 1);
                return (
                  <div key={item.id} className="carrito-item-card">
                    <img
                      src={`/imagenes/${item.imagen || "pastel.jpg"}`}
                      alt={item.nombre}
                      className="carrito-item-img"
                      onError={(e) => {
                        e.target.src = "/imagenes/pastel.jpg";
                      }}
                    />

                    <div className="carrito-item-details">
                      <h4 className="carrito-item-nombre">{item.nombre}</h4>
                      <span className="carrito-item-precio-unit">
                        Bs. {Number(item.precio).toFixed(2)} c/u
                      </span>

                      {/* CONTROLES DE CANTIDAD */}
                      <div className="carrito-item-qty-row">
                        <div className="qty-picker">
                          <button
                            type="button"
                            className="btn-qty"
                            onClick={() => onActualizarCantidad(item.id, -1)}
                            disabled={item.cantidad <= 1}
                            title="Disminuir"
                          >
                            −
                          </button>
                          <span className="qty-value">{item.cantidad}</span>
                          <button
                            type="button"
                            className="btn-qty"
                            onClick={() => onActualizarCantidad(item.id, 1)}
                            title="Aumentar"
                          >
                            +
                          </button>
                        </div>

                        <span className="carrito-item-subtotal">
                          Bs. {subtotal.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-eliminar-item"
                      onClick={() => onEliminarItem(item.id)}
                      title="Eliminar del carrito"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* PIE DEL CARRITO CON TOTALES Y ACCIÓN */}
        {items.length > 0 && (
          <div className="carrito-drawer-footer">
            <div className="carrito-resumen-precios">
              <div className="resumen-fila">
                <span>Total de la orden:</span>
                <strong>Bs. {total.toFixed(2)}</strong>
              </div>
              <div className="resumen-fila anticipo-fila">
                <span>40% anticipo (QR):</span>
                <span className="anticipo-monto">Bs. {anticipo40}</span>
              </div>
              <div className="resumen-fila saldo-fila">
                <span>Saldo contra entrega (60%):</span>
                <span>Bs. {saldo60}</span>
              </div>
            </div>

            <div className="carrito-footer-actions">
              <button
                type="button"
                className="btn-vaciar-carrito"
                onClick={onVaciarCarrito}
              >
                Vaciar
              </button>

              <button
                type="button"
                className="btn-proceder-reserva"
                onClick={() => {
                  onClose();
                  onProcederReserva();
                }}
              >
                <span>✨ Reservar Pedido</span>
                <small>(Pagar anticipo Bs. {anticipo40})</small>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ModalCarrito;
