import React from "react";

function Footer({ onOpenModal }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-dulces">
      {/* VIDEO DE FONDO CON OVERLAY CLARO Y CÁLIDO */}
      <div className="footer-video-wrapper">
        <video
          className="footer-bg-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/imagenes/video.mp4" type="video/mp4" />
        </video>
        <div className="footer-video-overlay" />
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="footer-main">
        <div className="container">
          <div className="row g-4 g-lg-5">

            {/* COLUMNA 1 — MARCA */}
            <div className="col-12 col-md-6 col-lg-3">
              <div className="footer-brand-col">
                <div className="footer-logo-wrap">
                  <img
                    src="/imagenes/logo.png"
                    alt="Dulces Tentaciones"
                    className="footer-logo-img"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
                <h3 className="footer-brand-name">Dulces Tentaciones</h3>
                <p className="footer-brand-tagline">
                  Pastelería & repostería artesanal elaborada con ingredientes seleccionados y mucho amor 🧁
                </p>
                <button
                  type="button"
                  className="btn-compartir-exp"
                  onClick={onOpenModal}
                >
                  <span>✍️</span> Comparte tu Experiencia
                </button>
              </div>
            </div>

            {/* COLUMNA 2 — REDES SOCIALES */}
            <div className="col-12 col-md-6 col-lg-3">
              <h5 className="footer-col-title">Síguenos</h5>
              <div className="footer-social-list">

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-item"
                  aria-label="Instagram"
                >
                  <span className="footer-social-icon-wrap social-ig">
                    <img
                      src="/imagenes/ig.png"
                      alt="Instagram"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </span>
                  <span className="footer-social-label">
                    <strong>Instagram</strong>
                    <small>@dulces.tentaciones</small>
                  </span>
                </a>

                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-item"
                  aria-label="TikTok"
                >
                  <span className="footer-social-icon-wrap social-tk">
                    <img
                      src="/imagenes/tiktok.png"
                      alt="TikTok"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </span>
                  <span className="footer-social-label">
                    <strong>TikTok</strong>
                    <small>@dulcestentaciones</small>
                  </span>
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-item"
                  aria-label="Facebook"
                >
                  <span className="footer-social-icon-wrap social-fb">
                    <img
                      src="/imagenes/face.png"
                      alt="Facebook"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </span>
                  <span className="footer-social-label">
                    <strong>Facebook</strong>
                    <small>Dulces Tentaciones Bolivia</small>
                  </span>
                </a>

              </div>
            </div>

            {/* COLUMNA 3 — CONTACTO */}
            <div className="col-12 col-md-6 col-lg-3">
              <h5 className="footer-col-title">Contáctanos</h5>
              <ul className="footer-contact-list">

                <li className="footer-contact-item">
                  <span className="footer-contact-icon contact-wsp">
                    <img
                      src="/imagenes/icons8-whatsapp-480.png"
                      alt="WhatsApp"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </span>
                  <div>
                    <small className="footer-contact-label">WhatsApp Pedidos</small>
                    <a
                      href="https://wa.me/59173730201"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-contact-value"
                    >
                      +591 737 30201
                    </a>
                  </div>
                </li>

                <li className="footer-contact-item">
                  <span className="footer-contact-icon contact-tel">
                    <img
                      src="/imagenes/tel.png"
                      alt="Teléfono"
                      onError={(e) => {
                        e.target.innerText = "📞";
                      }}
                    />
                  </span>
                  <div>
                    <small className="footer-contact-label">Teléfono Fijo</small>
                    <span className="footer-contact-value">221 789 320</span>
                  </div>
                </li>

                <li className="footer-contact-item">
                  <span className="footer-contact-icon contact-ubi">
                    <img
                      src="/imagenes/ubi.png"
                      alt="Ubicación"
                      onError={(e) => {
                        e.target.innerText = "📍";
                      }}
                    />
                  </span>
                  <div>
                    <small className="footer-contact-label">Punto de Entrega</small>
                    <span className="footer-contact-value">
                      Calle 10 Candelaria #161<br />
                      Zona Villa Tunari, El Alto
                    </span>
                  </div>
                </li>

              </ul>
            </div>

            {/* COLUMNA 4 — HORARIOS Y ATENCIÓN */}
            <div className="col-12 col-md-6 col-lg-3">
              <h5 className="footer-col-title">Horario de Atención</h5>
              <ul className="footer-horario-list">
                <li>
                  <span className="horario-dia">Lunes a Viernes</span>
                  <strong className="horario-hora">08:00 – 20:00</strong>
                </li>
                <li>
                  <span className="horario-dia">Sábados</span>
                  <strong className="horario-hora">09:00 – 18:00</strong>
                </li>
                <li>
                  <span className="horario-dia">Domingos</span>
                  <strong className="horario-hora">10:00 – 16:00</strong>
                </li>
              </ul>

              <div className="footer-pedidos-badge">
                <span className="badge-reloj-icon">⏰</span>
                <div>
                  <strong>Pedidos Anticipados</strong>
                  <p>Encarga tus tortas y postres con 24 h de anticipación</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* BARRA INFERIOR — COPYRIGHT CLARA */}
      <div className="footer-bottom-bar">
        <div className="container">
          <div className="footer-bottom-inner">
            <span className="footer-copyright">
              © {year} <strong>Dulces Tentaciones</strong> — Repostería Artesanal
            </span>
            <span className="footer-made-with">
              Hecho con <span className="footer-heart">❤️</span> en Bolivia 🇧🇴
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
