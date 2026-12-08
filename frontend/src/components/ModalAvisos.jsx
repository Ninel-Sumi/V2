import React, { useState } from "react";

function ModalAvisos({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [filtro, setFiltro] = useState("todos");

  const avisos = [
    {
      id: 1,
      categoria: "entregas",
      tag: "Envíos y Rutas",
      tagClase: "tag-aviso-caramelo",
      icono: "🚚",
      titulo: "Entregas en la Zona Central",
      descripcion:
        "Se cancelan temporalmente las entregas a domicilio en el centro. Por favor coordina tu punto de entrega más cercano con nosotros vía WhatsApp.",
      fecha: "Vigente",
      importante: true,
    },
    {
      id: 2,
      categoria: "stock",
      tag: "Inventario",
      tagClase: "tag-aviso-rosa",
      icono: "🍪",
      titulo: "Galletas con chispas de chocolate",
      descripcion:
        "No contaremos con galletas con chispas durante las próximas 2 semanas debido a la renovación de nuestros chocolates importados.",
      fecha: "2 semanas",
      importante: false,
    },
    {
      id: 3,
      categoria: "equipo",
      tag: "Oportunidad Laboral",
      tagClase: "tag-aviso-menta",
      icono: "👩‍🍳",
      titulo: "¡Buscamos personal para el equipo!",
      descripcion:
        "Si tienes pasión por la repostería y atención con calidez humana, queremos conocerte. Envíanos tu información y sé parte de Dulces Tentaciones.",
      fecha: "Convocatoria abierta",
      importante: false,
      accion: {
        texto: "Contactar por WhatsApp",
        enlace: "https://wa.me/59173730201?text=Hola,%20me%20interesa%20la%20convocatoria%20laboral",
      },
    },
    {
      id: 4,
      categoria: "precios",
      tag: "Panadería del Día",
      tagClase: "tag-aviso-pan",
      icono: "🥖",
      titulo: "Pan recién horneado a 80 ctvs",
      descripcion:
        "¡Aprovecha nuestro pan artesanal recién salido del horno cada tarde a solo 80 centavos la unidad hasta agotar stock del día!",
      fecha: "Todas las tardes",
      importante: false,
    },
  ];

  const avisosFiltrados =
    filtro === "todos"
      ? avisos
      : avisos.filter((a) => a.categoria === filtro);

  return (
    <div className="avisos-backdrop" onClick={onClose}>
      <div
        className="avisos-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="avisos-modal-title"
      >
        {/* Botón Cerrar */}
        <button
          type="button"
          className="avisos-btn-close"
          onClick={onClose}
          aria-label="Cerrar modal de avisos"
        >
          ✕
        </button>

        {/* Cabecera en tonos claros */}
        <div className="avisos-modal-header">
          <div className="avisos-badge-header">
            <span className="avisos-badge-icon">📢</span>
            <span className="avisos-badge-text">Tablón de Novedades</span>
          </div>
          <h2 id="avisos-modal-title" className="avisos-modal-title">
            Avisos de la Pastelería
          </h2>
          <p className="avisos-modal-subtitle">
            Información importante sobre pedidos, disponibilidad y noticias de nuestra cocina.
          </p>

          {/* Filtros en pasteles */}
          <div className="avisos-filtros-chips">
            <button
              type="button"
              className={`chip-filtro ${filtro === "todos" ? "activo" : ""}`}
              onClick={() => setFiltro("todos")}
            >
              Todos ({avisos.length})
            </button>
            <button
              type="button"
              className={`chip-filtro ${filtro === "entregas" ? "activo" : ""}`}
              onClick={() => setFiltro("entregas")}
            >
              🚚 Entregas
            </button>
            <button
              type="button"
              className={`chip-filtro ${filtro === "stock" ? "activo" : ""}`}
              onClick={() => setFiltro("stock")}
            >
              🍪 Stock
            </button>
            <button
              type="button"
              className={`chip-filtro ${filtro === "equipo" ? "activo" : ""}`}
              onClick={() => setFiltro("equipo")}
            >
              👩‍🍳 Empleo
            </button>
            <button
              type="button"
              className={`chip-filtro ${filtro === "precios" ? "activo" : ""}`}
              onClick={() => setFiltro("precios")}
            >
              🥖 Precios
            </button>
          </div>
        </div>

        {/* Lista de Avisos */}
        <div className="avisos-modal-body">
          <div className="avisos-lista">
            {avisosFiltrados.map((aviso) => (
              <article
                key={aviso.id}
                className={`aviso-card-item ${aviso.importante ? "es-importante" : ""}`}
              >
                <div className="aviso-card-icon-wrap">
                  <span className="aviso-card-icon">{aviso.icono}</span>
                </div>

                <div className="aviso-card-content">
                  <div className="aviso-card-topbar">
                    <span className={`aviso-tag ${aviso.tagClase}`}>
                      {aviso.tag}
                    </span>
                    <span className="aviso-fecha">{aviso.fecha}</span>
                  </div>

                  <h3 className="aviso-card-title">{aviso.titulo}</h3>
                  <p className="aviso-card-desc">{aviso.descripcion}</p>

                  {aviso.accion && (
                    <a
                      href={aviso.accion.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aviso-card-action-btn"
                    >
                      <span>💬</span> {aviso.accion.texto}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Pie del modal en tonos claros */}
        <div className="avisos-modal-footer">
          <div className="avisos-footer-info">
            <span className="avisos-info-icon">💡</span>
            <span>¿Tienes consultas sobre un aviso? Contáctanos al <strong>+591 73730201</strong></span>
          </div>
          <button
            type="button"
            className="avisos-btn-entendido"
            onClick={onClose}
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalAvisos;
