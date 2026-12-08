import { useEffect, useState } from "react";
import axios from "axios";

function Referencias({ open, onClose }) {
  const [referencias, setReferencias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (open) {
      setCargando(true);
      axios
        .get("http://localhost:3001/referencias")
        .then((res) => {
          setReferencias(res.data || []);
          setCargando(false);
        })
        .catch((err) => {
          console.error("Error al cargar referencias:", err);
          setCargando(false);
        });
    }
  }, [open]);

  if (!open) return null;

  // Filtrar referencias con contenido
  const referenciasValidas = referencias.filter(
    (r) => r.nombre?.trim() || r.comentario?.trim()
  );

  // Calcular promedio de estrellas
  const promedioEstrellas =
    referenciasValidas.length > 0
      ? (
          referenciasValidas.reduce(
            (sum, r) => sum + (Number(r.estrellas) || 0),
            0
          ) / referenciasValidas.length
        ).toFixed(1)
      : "5.0";

  return (
    <div
      className="referencias-drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ref-drawer-title"
    >
      <div
        className="referencias-drawer-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* BOTÓN CERRAR SUPERIOR */}
        <button
          type="button"
          className="ref-btn-close"
          onClick={onClose}
          aria-label="Cerrar panel de referencias"
        >
          ✕
        </button>

        {/* CABECERA VISIBLE (NUNCA TAPADA POR EL NAVBAR) */}
        <div className="ref-drawer-header">
          <div className="ref-badge-top">
            <span className="ref-star-icon">⭐</span>
            <span>Opiniones Verificadas</span>
          </div>

          <h2 id="ref-drawer-title" className="ref-drawer-title">
            Experiencias de Clientes
          </h2>
          <p className="ref-drawer-subtitle">
            Descubre lo que opinan las personas que han probado nuestras creaciones artesanales.
          </p>

          {/* TARJETA RESUMEN PROMEDIO */}
          <div className="ref-resumen-pill">
            <div className="ref-resumen-score">
              <span className="score-num">{promedioEstrellas}</span>
              <span className="score-stars">★★★★★</span>
            </div>
            <span className="ref-resumen-text">
              Basado en {referenciasValidas.length} testimonios recibidos
            </span>
          </div>
        </div>

        {/* LISTADO SCROLLEABLE DE RESEÑAS */}
        <div className="ref-drawer-body">
          {cargando ? (
            <div className="ref-loading">
              <div className="ref-spinner" />
              <p>Cargando opiniones...</p>
            </div>
          ) : referenciasValidas.length === 0 ? (
            <div className="ref-empty">
              <span className="ref-empty-icon">🧁</span>
              <h4>Aún no hay referencias</h4>
              <p>¡Sé el primero en compartir tu experiencia con nosotros!</p>
            </div>
          ) : (
            <div className="ref-cards-list">
              {referenciasValidas.map((ref) => {
                const estrellas = Math.max(0, Math.min(5, Number(ref.estrellas) || 5));
                const inicial = ref.nombre?.trim() ? ref.nombre.trim().charAt(0).toUpperCase() : "U";

                return (
                  <article key={ref.id_referencia} className="ref-card-item">
                    {/* ENCABEZADO DE LA RESEÑA */}
                    <div className="ref-card-header">
                      <div className="ref-avatar-circle">
                        {inicial}
                      </div>

                      <div className="ref-author-info">
                        <strong className="ref-author-name">
                          {ref.nombre?.trim() || "Cliente Dulces Tentaciones"}
                        </strong>
                        <div className="ref-stars-display" title={`${estrellas} de 5 estrellas`}>
                          {"★".repeat(estrellas)}
                          {"☆".repeat(5 - estrellas)}
                          <span className="ref-stars-count">{estrellas}/5</span>
                        </div>
                      </div>

                      {/* IMAGEN DE CALIFICACIÓN SI EXISTE */}
                      {ref.imagen && (
                        <div className="ref-rating-img-wrap">
                          <img
                            src={`/imagenes/${ref.imagen}`}
                            alt={`Calificación ${estrellas} estrellas`}
                            className="ref-rating-img"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* COMENTARIO */}
                    <p className="ref-comment-text">
                      "{ref.comentario?.trim() || "Sin comentario adicional."}"
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* PIE DEL PANEL */}
        <div className="ref-drawer-footer">
          <button
            type="button"
            className="ref-btn-close-bottom"
            onClick={onClose}
          >
            Cerrar Referencias
          </button>
        </div>
      </div>
    </div>
  );
}

export default Referencias;
