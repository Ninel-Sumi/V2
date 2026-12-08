import { useState } from "react";
import axios from "axios";

function ModalExperiencia({ isOpen, onClose }) {

  const [form, setForm] = useState({
    nombre: "",
    comentario: "",
    estrellas: 5,
    imagen: "cinco.jpg"
  });

  const [hoveredStar, setHoveredStar] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [exito, setExito] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const imagenPorEstrellas = (n) => {
    const mapa = { 1: "uno.jpg", 2: "dos.jpg", 3: "tres.jpg", 4: "cuatro.jpg", 5: "cinco.jpg" };
    return mapa[n] || "cinco.jpg";
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const seleccionarEstrellas = (n) => {
    setForm({ ...form, estrellas: n, imagen: imagenPorEstrellas(n) });
    setError("");
  };

  const labelEstrellas = (n) => {
    const labels = { 1: "Mala", 2: "Regular", 3: "Buena", 4: "Muy buena", 5: "¡Excelente!" };
    return labels[n] || "";
  };

  const colorEstrellas = (n) => {
    if (n <= 2) return "#e74c3c";
    if (n === 3) return "#f39c12";
    return "#f1c40f";
  };

  const enviar = () => {
    if (!form.nombre.trim()) {
      setError("Por favor ingresa tu nombre.");
      return;
    }
    if (!form.comentario.trim()) {
      setError("Por favor escribe tu experiencia.");
      return;
    }

    setCargando(true);
    setError("");

    axios.post("http://localhost:3001/referencias", {
      ...form,
      imagen: imagenPorEstrellas(form.estrellas)
    })
    .then(() => {
      setCargando(false);
      setExito(true);
      setTimeout(() => {
        setExito(false);
        setForm({ nombre: "", comentario: "", estrellas: 5, imagen: "cinco.jpg" });
        onClose();
        window.location.reload();
      }, 2000);
    })
    .catch((err) => {
      console.log(err);
      setCargando(false);
      setError("Ocurrió un error al guardar tu experiencia. Intenta de nuevo.");
    });
  };

  const estrellasActivas = hoveredStar ?? form.estrellas;

  return (
    <div className="exp-backdrop" onClick={onClose}>
      <div
        className="exp-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button className="exp-btn-close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>

        {/* Cabecera decorativa */}
        <div className="exp-header">
          <div className="exp-header-icon">🌟</div>
          <h3 className="exp-titulo">Comparte tu Experiencia</h3>
          <p className="exp-subtitulo">
            Tu opinión nos ayuda a mejorar y a llegar a más personas 💛
          </p>
        </div>

        {/* Estado de éxito */}
        {exito && (
          <div className="exp-exito-banner">
            <span className="exp-exito-icon">🎉</span>
            <div>
              <strong>¡Gracias por tu reseña!</strong>
              <p>Tu experiencia ha sido registrada exitosamente.</p>
            </div>
          </div>
        )}

        {!exito && (
          <div className="exp-form-body">

            {/* Campo nombre */}
            <div className="exp-field-group">
              <label className="exp-label">
                <span className="exp-label-icon">👤</span> Nombre completo
              </label>
              <input
                type="text"
                className="exp-input"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej: María González"
                maxLength={80}
              />
            </div>

            {/* Selector de estrellas interactivo */}
            <div className="exp-field-group">
              <label className="exp-label">
                <span className="exp-label-icon">⭐</span> Tu calificación
              </label>

              <div className="exp-stars-row">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`exp-star-btn ${n <= estrellasActivas ? "active" : ""}`}
                    style={n <= estrellasActivas
                      ? { color: colorEstrellas(estrellasActivas) }
                      : {}
                    }
                    onMouseEnter={() => setHoveredStar(n)}
                    onMouseLeave={() => setHoveredStar(null)}
                    onClick={() => seleccionarEstrellas(n)}
                    aria-label={`${n} estrella${n > 1 ? "s" : ""}`}
                  >
                    ★
                  </button>
                ))}
                <span
                  className="exp-stars-label"
                  style={{ color: colorEstrellas(estrellasActivas) }}
                >
                  {labelEstrellas(estrellasActivas)}
                </span>
              </div>
            </div>

            {/* Comentario */}
            <div className="exp-field-group">
              <label className="exp-label">
                <span className="exp-label-icon">✍️</span> Tu experiencia
              </label>
              <textarea
                className="exp-input exp-textarea"
                name="comentario"
                value={form.comentario}
                onChange={handleChange}
                rows={4}
                placeholder="Cuéntanos cómo fue tu pedido, el sabor, la presentación..."
                maxLength={500}
              />
              <small className="exp-char-count">
                {form.comentario.length}/500 caracteres
              </small>
            </div>

            {/* Error inline */}
            {error && (
              <div className="exp-error-msg">
                ⚠️ {error}
              </div>
            )}

            {/* Botón enviar */}
            <button
              className="exp-btn-enviar"
              onClick={enviar}
              disabled={cargando}
            >
              {cargando
                ? <><span className="exp-spinner" /> Enviando...</>
                : "✨ Enviar mi Experiencia"
              }
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default ModalExperiencia;
