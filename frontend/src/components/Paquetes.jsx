import { useEffect, useState } from "react";
import axios from "axios";
import ModalPaquetes from "./ModalPaquetes";

function Paquetes() {
  const [paqueteSeleccionado, setPaqueteSeleccionado] = useState(null);
  const [paquetes, setPaquetes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3001/paquetes")
      .then((res) => {
        setPaquetes(res.data);
      })
      .catch((err) => {
        console.error("Error al cargar paquetes:", err);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return (
    <section id="paquetes" className="paquetes-seccion py-5">
      <div className="container">

        {/* CABECERA */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "750px" }}>
          <span className="seccion-subtitulo">CELEBRACIONES & EVENTOS</span>
          <h2 className="seccion-titulo mt-2 mb-3">
            Paquetes Especiales para Toda Ocasión
          </h2>
          <p className="seccion-descripcion">
            Combos completos diseñados para endulzar bodas, cumpleaños, bautizos,
            15 años y graduaciones con mesas de postres temáticas y montaje profesional.
          </p>
        </div>

        {/* LOADING */}
        {cargando && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-danger"
              style={{ color: "#D47A88 !important" }}
              role="status"
            >
              <span className="visually-hidden">Cargando paquetes...</span>
            </div>
            <p className="mt-3 text-muted">Cargando paquetes de celebración...</p>
          </div>
        )}

        {/* GRID DE PAQUETES */}
        {!cargando && (
          <div className="row g-4 justify-content-center">
            {paquetes.map((paquete) => {
              const id = paquete.id_paquete || paquete.id;
              const nombre = paquete.nombre_paquete || paquete.nombre;

              return (
                <div key={id} className="col-lg-4 col-md-6 d-flex">
                  <div
                    className="paquete-card h-100 d-flex flex-column"
                    onClick={() => setPaqueteSeleccionado(paquete)}
                  >
                    {/* IMAGEN DEL PAQUETE */}
                    <div className="paquete-img-wrap position-relative">
                      <img
                        src={`/imagenes/${paquete.imagen}`}
                        className="paquete-img"
                        alt={nombre}
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = "/imagenes/banner.jpg";
                        }}
                      />
                    </div>

                    {/* CONTENIDO DEL PAQUETE */}
                    <div className="paquete-body d-flex flex-column flex-grow-1 p-4">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="paquete-label">PAQUETE COMPLETO</span>
                        <span className="paquete-stars">⭐⭐⭐⭐⭐</span>
                      </div>

                      <h4 className="paquete-titulo mb-3">{nombre}</h4>

                      <p className="paquete-descripcion mb-4">
                        {paquete.descripcion}
                      </p>

                      <div className="paquete-footer mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
                        <div className="paquete-precio-wrap">
                          <span className="text-muted d-block small">Inversión</span>
                          <span className="paquete-monto">
                            Bs. {paquete.precio}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="btn-paquete-accion"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPaqueteSeleccionado(paquete);
                          }}
                        >
                          Ver Detalles
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* MODAL DETALLES DEL PAQUETE */}
        <ModalPaquetes
          paquete={paqueteSeleccionado}
          onClose={() => setPaqueteSeleccionado(null)}
        />

      </div>
    </section>
  );
}

export default Paquetes;
