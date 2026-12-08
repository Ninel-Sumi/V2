import { useEffect, useState } from "react";
import axios from "axios";
import ModalProducto from "./ModalProducto";

function Productos({ onAgregarCarrito }) {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [itemAgregadoId, setItemAgregadoId] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3001/productos")
      .then((res) => {
        setProductos(res.data);
      })
      .catch((error) => {
        console.error("Error al cargar productos:", error);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  const handleAgregarRapido = (e, producto) => {
    e.stopPropagation();
    if (onAgregarCarrito) {
      onAgregarCarrito(producto, 1);
      const id = producto.id || producto.id_producto;
      setItemAgregadoId(id);
      setTimeout(() => setItemAgregadoId(null), 1000);
    }
  };

  // Filtrado en vivo por nombre
  const productosFiltrados = productos.filter((p) => {
    const nombre = p.nombre || p.nombre_producto || "";
    return nombre.toLowerCase().includes(busqueda.toLowerCase());
  });

  return (
    <section id="productos" className="catalogo-seccion py-5">
      <div className="container">

        {/* CABECERA DE LA SECCIÓN */}
        <div className="text-center mx-auto mb-4" style={{ maxWidth: "720px" }}>
          <span className="seccion-subtitulo">VITRINA DULCE & MENÚ</span>
          <h2 className="seccion-titulo mt-2 mb-3">
            Nuestras Creaciones Artesanales
          </h2>
          <p className="seccion-descripcion">
            Postres horneados a diario con ingredientes frescos, mantequilla real,
            chocolates seleccionados y frutas de temporada.
          </p>
        </div>

        {/* BARRA DE BÚSQUEDA Y FILTRADO */}
        <div className="catalogo-toolbar mx-auto mb-5">
          <div className="search-input-wrapper position-relative">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input form-control"
              placeholder="Buscar un postre (ej: Brownie, Tarta, Cheesecake...)"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            {busqueda && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setBusqueda("")}
                title="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* ESTADO DE CARGA */}
        {cargando && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-danger"
              style={{ color: "#D47A88 !important" }}
              role="status"
            >
              <span className="visually-hidden">Cargando delicias...</span>
            </div>
            <p className="mt-3 text-muted">Preparando el menú dulce...</p>
          </div>
        )}

        {/* SIN RESULTADOS */}
        {!cargando && productosFiltrados.length === 0 && (
          <div className="text-center py-5 empty-catalog-state">
            <span className="empty-icon fs-1 d-block mb-2">🧁</span>
            <h4 className="fw-bold text-dark">No encontramos ese postre</h4>
            <p className="text-muted">
              Intenta buscar con otra palabra o revisa nuestro catálogo completo.
            </p>
            <button
              type="button"
              className="btn-hero-secundario mt-2"
              onClick={() => setBusqueda("")}
            >
              Ver todos los productos
            </button>
          </div>
        )}

        {/* GRID DE PRODUCTOS */}
        {!cargando && productosFiltrados.length > 0 && (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
            {productosFiltrados.map((producto) => {
              const nombre = producto.nombre || producto.nombre_producto;
              const id = producto.id || producto.id_producto;
              const esRecienAgregado = itemAgregadoId === id;

              return (
                <div key={id} className="col">
                  <div
                    className="producto-card h-100"
                    onClick={() => setProductoSeleccionado(producto)}
                  >
                    {/* FOTO CON BADGE FLOTANTE */}
                    <div className="producto-img-container">
                      <img
                        src={`/imagenes/${producto.imagen}`}
                        alt={nombre}
                        className="producto-img"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = "/imagenes/pastel.jpg";
                        }}
                      />
                    </div>

                    {/* INFORMACIÓN DEL POSTRE */}
                    <div className="producto-body">
                      <h5 className="producto-nombre" title={nombre}>
                        {nombre}
                      </h5>

                      <p className="producto-descripcion">
                        {producto.descripcion ||
                          "Elaborado artesanalmente con recetas exclusivas de la casa."}
                      </p>

                      <div className="producto-footer d-flex align-items-center justify-content-between mt-auto pt-3 gap-2">
                        <div className="producto-precio-wrap">
                          <span className="precio-currency">Bs.</span>
                          <span className="precio-monto">{producto.precio}</span>
                        </div>

                        <div className="d-flex align-items-center gap-1">
                          <button
                            type="button"
                            className={`btn-card-add-cart ${esRecienAgregado ? "agregado" : ""}`}
                            onClick={(e) => handleAgregarRapido(e, producto)}
                            title="Añadir 1 al carrito"
                          >
                            {esRecienAgregado ? "✓ Listo" : "🛒 +1"}
                          </button>

                          <button
                            type="button"
                            className="btn-ver-producto"
                            onClick={(e) => {
                              e.stopPropagation();
                              setProductoSeleccionado(producto);
                            }}
                          >
                            Detalle
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* MODAL DE DETALLE DEL PRODUCTO */}
        <ModalProducto
          producto={productoSeleccionado}
          onClose={() => setProductoSeleccionado(null)}
          onAgregarCarrito={onAgregarCarrito}
        />

      </div>
    </section>
  );
}

export default Productos;
