import React from "react";
import Grafico from "./Grafico";

function ModalGrafico({ isOpen, onClose, usuario }) {
  if (!isOpen) return null;

  const esAdmin =
    usuario &&
    (usuario.rol === "admin" || usuario.rol === "administrador");

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div
        className="admin-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-grafico-title"
      >
        {/* BOTÓN CERRAR */}
        <button
          type="button"
          className="admin-btn-close"
          onClick={onClose}
          aria-label="Cerrar ventana de estadísticas"
        >
          ✕
        </button>

        {/* CABECERA EN TONOS CLAROS Y REFINADOS */}
        <div className="admin-modal-header">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="admin-crown-badge">
              <span>👑</span> Modo Administrador
            </span>
            <span className="admin-live-badge">
              <span className="live-dot" /> En vivo
            </span>
          </div>

          <h2 id="modal-grafico-title" className="admin-modal-title">
            Panel Estadístico y Reportes
          </h2>
          <p className="admin-modal-subtitle">
            Análisis de demanda de productos y consolidado oficial de pedidos de Dulces Tentaciones.
          </p>
        </div>

        {/* CUERPO DEL MODAL */}
        <div className="admin-modal-body">
          {esAdmin ? (
            <Grafico />
          ) : (
            <div className="admin-access-denied">
              <div className="denied-icon">🔒</div>
              <h3>Acceso Restringido</h3>
              <p>
                Este módulo requiere privilegios de <strong>Administrador</strong>.
                Por favor, inicia sesión con una cuenta autorizada para visualizar las estadísticas y reportes.
              </p>
              <button
                type="button"
                className="btn-entendido-denied"
                onClick={onClose}
              >
                Cerrar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ModalGrafico;
