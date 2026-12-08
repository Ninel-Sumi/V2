import { useState, useEffect } from "react";
import axios from "axios";

function ModalPedidos({ isOpen, onClose, carritoItems = [], onLimpiarCarrito }) {
  const [productos, setProductos] = useState([]);

  // Form State
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [celular, setCelular] = useState("");

  // Lista de múltiples ítems en la orden
  const [itemsOrden, setItemsOrden] = useState([]);

  // Estado del selector para agregar producto individual
  const [tipoSeleccion, setTipoSeleccion] = useState("producto"); // 'producto' | 'paquete'
  const [productoSeleccionado, setProductoSeleccionado] = useState("");
  const [cantidadSelector, setCantidadSelector] = useState(1);
  const [paqueteSeleccionado, setPaqueteSeleccionado] = useState("");

  const [comprobante, setComprobante] = useState(null);
  const [previewComprobante, setPreviewComprobante] = useState(null);

  const [enviando, setEnviando] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Estado de éxito para emisión de factura
  const [pedidoConfirmado, setPedidoConfirmado] = useState(null);
  const [descargandoPdf, setDescargandoPdf] = useState(false);

  // Precios aproximados de paquetes si se eligen
  const PRECIOS_PAQUETES = {
    Boda: 350,
    Cumpleaños: 180,
    Bautizo: 200,
    "15 años": 280,
    Graduación: 190,
    "Baby Shower": 170,
  };

  useEffect(() => {
    if (!isOpen) return;

    axios
      .get("http://localhost:3001/productos")
      .then((res) => {
        setProductos(res.data || []);
      })
      .catch((err) => {
        console.error("Error al cargar productos para pedidos:", err);
      });
  }, [isOpen]);

  // Si se abre y hay productos en el carrito, precargarlos en la orden
  useEffect(() => {
    if (isOpen) {
      if (carritoItems && carritoItems.length > 0) {
        const mapeados = carritoItems.map((item) => ({
          id: item.id || Math.random(),
          nombre: item.nombre,
          precio: Number(item.precio) || 0,
          cantidad: Number(item.cantidad) || 1,
          subtotal: (Number(item.precio) || 0) * (Number(item.cantidad) || 1),
          tipo: "producto",
        }));
        setItemsOrden(mapeados);
      } else {
        setItemsOrden([]);
      }
      setPedidoConfirmado(null);
      setErrorMsg("");
    }
  }, [isOpen, carritoItems]);

  if (!isOpen) return null;

  // Agregar ítem a la lista múltiple
  const handleAgregarItem = () => {
    setErrorMsg("");

    if (tipoSeleccion === "producto") {
      if (!productoSeleccionado) {
        setErrorMsg("⚠️ Por favor selecciona un postre de la lista.");
        return;
      }

      const prodEncontrado = productos.find(
        (p) => (p.nombre || p.nombre_producto) === productoSeleccionado
      );
      const precio = prodEncontrado ? Number(prodEncontrado.precio) : 15;
      const cant = Math.max(1, parseInt(cantidadSelector) || 1);

      // Si ya existe en la lista, aumentar cantidad
      setItemsOrden((prev) => {
        const existeIndex = prev.findIndex((i) => i.nombre === productoSeleccionado);
        if (existeIndex >= 0) {
          const copia = [...prev];
          const nuevaCant = copia[existeIndex].cantidad + cant;
          copia[existeIndex] = {
            ...copia[existeIndex],
            cantidad: nuevaCant,
            subtotal: nuevaCant * precio,
          };
          return copia;
        }
        return [
          ...prev,
          {
            id: Date.now() + Math.random(),
            nombre: productoSeleccionado,
            precio,
            cantidad: cant,
            subtotal: cant * precio,
            tipo: "producto",
          },
        ];
      });

      setProductoSeleccionado("");
      setCantidadSelector(1);
    } else {
      if (!paqueteSeleccionado) {
        setErrorMsg("⚠️ Por favor selecciona un paquete de evento.");
        return;
      }

      const precioPaquete = PRECIOS_PAQUETES[paqueteSeleccionado] || 200;

      setItemsOrden((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          nombre: `Paquete: ${paqueteSeleccionado}`,
          precio: precioPaquete,
          cantidad: 1,
          subtotal: precioPaquete,
          tipo: "paquete",
          paquete: paqueteSeleccionado,
        },
      ]);

      setPaqueteSeleccionado("");
    }
  };

  const handleEliminarItem = (id) => {
    setItemsOrden((prev) => prev.filter((i) => i.id !== id));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setComprobante(file);
      setPreviewComprobante(URL.createObjectURL(file));
      setErrorMsg("");
    }
  };

  // Cálculos financieros
  const total = itemsOrden.reduce((sum, item) => sum + item.subtotal, 0);
  const anticipo40 = (total * 0.40).toFixed(2);
  const saldo60 = (total * 0.60).toFixed(2);
  const cantidadTotalUnidades = itemsOrden.reduce(
    (sum, item) => sum + item.cantidad,
    0
  );

  // Descarga de factura en PDF desde el backend
  const descargarFacturaPdf = async (datosFactura) => {
    try {
      setDescargandoPdf(true);
      const res = await axios.post(
        "http://localhost:3001/factura-reserva-pdf",
        datosFactura,
        {
          responseType: "blob",
        }
      );

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `Factura_Reserva_DT_${datosFactura.id || "001"}.pdf`
      );
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error al descargar factura PDF:", err);
      alert("No se pudo descargar el archivo PDF. Intenta de nuevo.");
    } finally {
      setDescargandoPdf(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (itemsOrden.length === 0) {
      setErrorMsg(
        "⚠️ Debes agregar al menos un postre o paquete a tu orden antes de confirmar."
      );
      return;
    }

    if (!comprobante) {
      setErrorMsg("⚠️ Es necesario adjuntar el comprobante de pago del 40%.");
      return;
    }

    try {
      setEnviando(true);

      const resumenProductos = itemsOrden
        .map((i) => `${i.cantidad}x ${i.nombre}`)
        .join(", ");

      const algunPaquete = itemsOrden.find((i) => i.tipo === "paquete")?.paquete || "";

      const formData = new FormData();
      formData.append("nombre", nombre);
      formData.append("email", email);
      formData.append("celular", celular);
      formData.append("producto", resumenProductos.slice(0, 250));
      formData.append("cantidad", cantidadTotalUnidades || 1);
      formData.append("paquete", algunPaquete);
      formData.append("comprobante", comprobante);

      const res = await axios.post("http://localhost:3001/pedidos", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const nuevoId = res.data?.id || Math.floor(1000 + Math.random() * 9000);

      const datosReservaParaPdf = {
        id: nuevoId,
        nombre,
        email,
        celular,
        items: itemsOrden,
        total,
        anticipo: anticipo40,
        saldo: saldo60,
        fecha: new Date().toLocaleDateString("es-BO"),
      };

      setPedidoConfirmado(datosReservaParaPdf);

      // Limpiar carrito si existía
      if (onLimpiarCarrito) {
        onLimpiarCarrito();
      }

      // Descarga automática de cortesía
      setTimeout(() => {
        descargarFacturaPdf(datosReservaParaPdf);
      }, 500);

    } catch (error) {
      console.error(error);
      const msg =
        error.response?.data?.mensaje ||
        error.response?.data?.message ||
        "Error al registrar pedido. Revisa que todos los campos sean correctos.";
      setErrorMsg(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="modal-backdrop-dulces" onClick={onClose}>
      <div
        className="modal-card-dulces modal-card-pedidos-amplio"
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

        {/* PANTALLA DE ÉXITO / FACTURA EMITIDA */}
        {pedidoConfirmado ? (
          <div className="p-4 p-md-5 text-center confirmacion-reserva-wrap">
            <div className="confirmacion-badge-icon">🎉</div>
            <span className="modal-tag">RESERVA CONFIRMADA</span>
            <h3 className="modal-title mt-2 mb-2">
              ¡Muchas Gracias, {pedidoConfirmado.nombre}!
            </h3>
            <p className="text-muted small mx-auto mb-4" style={{ maxWidth: "520px" }}>
              Tu pedido <strong>N° DT-{String(pedidoConfirmado.id).padStart(5, "0")}</strong> ha sido registrado en nuestro sistema. El comprobante de reserva en formato PDF se ha generado con éxito.
            </p>

            {/* RESUMEN DE LA FACTURA / RESERVA */}
            <div className="resumen-factura-card p-4 mx-auto mb-4 text-start">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                <strong className="text-dark">Detalle de la Reserva</strong>
                <span className="badge bg-success-subtle text-success fw-bold px-3 py-1 rounded-pill">
                  Anticipo 40% Registrado
                </span>
              </div>

              <ul className="list-unstyled mb-3">
                {pedidoConfirmado.items.map((item, idx) => (
                  <li key={idx} className="d-flex justify-content-between py-1 text-muted small">
                    <span>
                      <strong>{item.cantidad}x</strong> {item.nombre}
                    </span>
                    <strong className="text-dark">
                      Bs. {Number(item.subtotal).toFixed(2)}
                    </strong>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-top">
                <div className="d-flex justify-content-between py-1 small">
                  <span>Total de la Orden:</span>
                  <strong>Bs. {Number(pedidoConfirmado.total).toFixed(2)}</strong>
                </div>
                <div className="d-flex justify-content-between py-1 small text-success">
                  <span>Anticipo 40% (Transferido):</span>
                  <strong>Bs. {pedidoConfirmado.anticipo}</strong>
                </div>
                <div className="d-flex justify-content-between py-1 fw-bold text-danger">
                  <span>Saldo a pagar al retirar (60%):</span>
                  <span>Bs. {pedidoConfirmado.saldo}</span>
                </div>
              </div>
            </div>

            {/* BOTONES DE FACTURA PDF */}
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <button
                type="button"
                className="btn-descargar-factura-pdf"
                onClick={() => descargarFacturaPdf(pedidoConfirmado)}
                disabled={descargandoPdf}
              >
                {descargandoPdf ? "⏳ Generando PDF..." : "📄 Descargar Factura / Comprobante PDF"}
              </button>

              <button
                type="button"
                className="btn-modal-cerrar"
                onClick={onClose}
              >
                Volver a la Tienda
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 p-md-5">

            {/* CABECERA */}
            <div className="text-center mb-4">
              <span className="modal-tag">RESERVA & PEDIDOS MULTI-PRODUCTO</span>
              <h3 className="modal-title mt-1 mb-2">🍰 Registrar Pedido</h3>
              <p className="text-muted small mx-auto" style={{ maxWidth: "600px" }}>
                Selecciona uno o varios postres con sus cantidades (ej: 3 galletas, 5 muffins, 1 pastel) y adjunta tu comprobante del 40% para emitir tu factura de reserva.
              </p>
            </div>

            {/* ALERTA DE ERROR */}
            {errorMsg && (
              <div className="alert alert-danger py-2 px-3 mb-4 rounded-3 text-center small">
                {errorMsg}
              </div>
            )}

            {/* LAYOUT EN 2 COLUMNAS */}
            <div className="row g-4 align-items-start">

              {/* COLUMNA IZQUIERDA: DATOS Y SELECCIÓN MÚLTIPLE */}
              <div className="col-lg-7">

                {/* SECCIÓN 1: DATOS PERSONALES */}
                <div className="form-seccion-box mb-4">
                  <h6 className="form-seccion-titulo mb-3">
                    👤 1. Datos de Contacto
                  </h6>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-dark">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-dulces"
                      placeholder="Ej: Laura Morales"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                    />
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-dulces"
                        placeholder="ejemplo@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">
                        Número de celular / WhatsApp
                      </label>
                      <input
                        type="tel"
                        className="form-control form-control-dulces"
                        placeholder="Ej: 71234567"
                        value={celular}
                        onChange={(e) => setCelular(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* SECCIÓN 2: SELECCIÓN MÚLTIPLE DE PRODUCTOS */}
                <div className="form-seccion-box">
                  <h6 className="form-seccion-titulo mb-3">
                    🍩 2. Seleccionar Postres y Cantidades
                  </h6>

                  {/* TABS TIPO DE PRODUCTO */}
                  <div className="tipo-pedido-tabs d-flex gap-2 mb-3">
                    <button
                      type="button"
                      className={`btn-tab-pedido flex-grow-1 ${
                        tipoSeleccion === "producto" ? "active" : ""
                      }`}
                      onClick={() => setTipoSeleccion("producto")}
                    >
                      🧁 Postres Individuales
                    </button>
                    <button
                      type="button"
                      className={`btn-tab-pedido flex-grow-1 ${
                        tipoSeleccion === "paquete" ? "active" : ""
                      }`}
                      onClick={() => setTipoSeleccion("paquete")}
                    >
                      🎁 Paquete para Evento
                    </button>
                  </div>

                  {/* SELECTOR INDIVIDUAL */}
                  {tipoSeleccion === "producto" && (
                    <div className="seleccion-animada mb-3 p-3 bg-light rounded-3 border">
                      <div className="row g-2 align-items-end">
                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-dark mb-1">
                            Elige un postre
                          </label>
                          <select
                            className="form-select form-control-dulces"
                            value={productoSeleccionado}
                            onChange={(e) => setProductoSeleccionado(e.target.value)}
                          >
                            <option value="">-- Selecciona un postre --</option>
                            {productos.map((item) => {
                              const id = item.id || item.id_producto;
                              const nom = item.nombre || item.nombre_producto;
                              return (
                                <option key={id} value={nom}>
                                  {nom} (Bs. {item.precio})
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div className="col-6 col-md-3">
                          <label className="form-label small fw-semibold text-dark mb-1">
                            Cantidad
                          </label>
                          <div className="qty-picker-dulces">
                            <button
                              type="button"
                              className="btn-qty-circulo"
                              onClick={() =>
                                setCantidadSelector((c) => Math.max(1, c - 1))
                              }
                              aria-label="Disminuir"
                            >
                              −
                            </button>
                            <span className="qty-numero-display">
                              {cantidadSelector}
                            </span>
                            <button
                              type="button"
                              className="btn-qty-circulo"
                              onClick={() => setCantidadSelector((c) => c + 1)}
                              aria-label="Aumentar"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="col-6 col-md-3">
                          <button
                            type="button"
                            className="btn-anadir-orden-inline w-100"
                            onClick={handleAgregarItem}
                          >
                            + Añadir
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SELECTOR PAQUETE */}
                  {tipoSeleccion === "paquete" && (
                    <div className="seleccion-animada mb-3 p-3 bg-light rounded-3 border">
                      <div className="row g-2 align-items-end">
                        <div className="col-md-9">
                          <label className="form-label small fw-semibold text-dark mb-1">
                            Elige un paquete temático
                          </label>
                          <select
                            className="form-select form-control-dulces"
                            value={paqueteSeleccionado}
                            onChange={(e) => setPaqueteSeleccionado(e.target.value)}
                          >
                            <option value="">-- Elige un paquete --</option>
                            <option value="Boda">💍 Boda (Mesa dulce & Torta de pisos) — Bs. 350</option>
                            <option value="Cumpleaños">🎂 Cumpleaños (Torta temática & cupcakes) — Bs. 180</option>
                            <option value="Bautizo">👶 Bautizo (Pastel & variedad dulce) — Bs. 200</option>
                            <option value="15 años">👑 15 Años (Mesa de honor completa) — Bs. 280</option>
                            <option value="Graduación">🎓 Graduación (Detalles de egresado) — Bs. 190</option>
                            <option value="Baby Shower">🍼 Baby Shower (Diseño tierno) — Bs. 170</option>
                          </select>
                        </div>

                        <div className="col-md-3">
                          <button
                            type="button"
                            className="btn-anadir-orden-inline w-100"
                            onClick={handleAgregarItem}
                          >
                            + Añadir
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LISTADO DE POSTRES AGREGADOS A LA ORDEN */}
                  <div className="orden-items-lista-wrap mt-3">
                    <span className="small fw-bold text-dark d-block mb-2">
                      📋 Resumen de tu pedido ({itemsOrden.length} postre{itemsOrden.length !== 1 ? "s" : ""}):
                    </span>

                    {itemsOrden.length === 0 ? (
                      <div className="empty-order-hint p-3 text-center rounded-3 border border-dashed">
                        <small className="text-muted">
                          Aún no has agregado postres a tu pedido. Elige arriba o selecciónalos desde el menú de la tienda.
                        </small>
                      </div>
                    ) : (
                      <div className="d-flex flex-column gap-2 mb-3">
                        {itemsOrden.map((it) => (
                          <div
                            key={it.id}
                            className="d-flex align-items-center justify-content-between p-2 px-3 rounded-3 bg-white border"
                          >
                            <div>
                              <strong className="text-dark small d-block">
                                {it.cantidad}x {it.nombre}
                              </strong>
                              <small className="text-muted">
                                Bs. {it.precio.toFixed(2)} c/u
                              </small>
                            </div>

                            <div className="d-flex align-items-center gap-3">
                              <span className="fw-bold text-dark small">
                                Bs. {it.subtotal.toFixed(2)}
                              </span>
                              <button
                                type="button"
                                className="btn-quitar-item-sm"
                                onClick={() => handleEliminarItem(it.id)}
                                title="Quitar de la lista"
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* TOTALES */}
                    {itemsOrden.length > 0 && (
                      <div className="totales-caja p-3 rounded-3 mt-2">
                        <div className="d-flex justify-content-between small text-muted mb-1">
                          <span>Total de la orden:</span>
                          <strong className="text-dark">Bs. {total.toFixed(2)}</strong>
                        </div>
                        <div className="d-flex justify-content-between small mb-1 text-primary-emphasis">
                          <span>40% de anticipo por QR:</span>
                          <strong>Bs. {anticipo40}</strong>
                        </div>
                        <div className="d-flex justify-content-between small text-muted">
                          <span>Saldo al retirar (60%):</span>
                          <span>Bs. {saldo60}</span>
                        </div>
                      </div>
                    )}
                  </div>

                </div>

              </div>

              {/* COLUMNA DERECHA: PAGO QR Y COMPROBANTE */}
              <div className="col-lg-5">

                {/* TARJETA QR DE PAGO */}
                <div className="qr-pago-card text-center mb-4">
                  <span className="qr-badge mb-2 d-inline-block">
                    💳 Anticipo 40%: <strong>Bs. {anticipo40}</strong>
                  </span>

                  <div className="qr-frame mx-auto my-2">
                    <img
                      src="/imagenes/qr.jpg"
                      alt="Código QR de Pago"
                      className="qr-img"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </div>

                  <span className="d-block small text-muted px-2">
                    Transfiere el 40% (<strong>Bs. {anticipo40}</strong>) desde tu app bancaria por QR y adjunta la captura abajo.
                  </span>
                </div>

                {/* DROPZONE / CARGA DE COMPROBANTE */}
                <div className="comprobante-upload-box mb-4">
                  <label className="form-label small fw-semibold text-dark d-block">
                    📎 Adjuntar Comprobante de Transferencia
                  </label>

                  {!previewComprobante ? (
                    <label className="upload-dropzone d-block text-center p-3">
                      <input
                        type="file"
                        className="d-none"
                        accept="image/*"
                        onChange={handleFileChange}
                        required
                      />
                      <span className="upload-icon fs-2 d-block mb-1">📸</span>
                      <span className="upload-text d-block fw-semibold text-dark small">
                        Haz clic para subir la captura
                      </span>
                      <span className="upload-hint d-block text-muted" style={{ fontSize: "0.72rem" }}>
                        Formatos soportados: JPG, PNG, WEBP
                      </span>
                    </label>
                  ) : (
                    <div className="comprobante-preview-wrap d-flex align-items-center gap-3 p-2 rounded-3 border">
                      <img
                        src={previewComprobante}
                        alt="Vista previa comprobante"
                        className="comprobante-thumb"
                      />
                      <div className="flex-grow-1 overflow-hidden">
                        <span className="d-block text-truncate fw-semibold small text-success">
                          ✅ Comprobante listo
                        </span>
                        <small className="text-muted d-block text-truncate" style={{ fontSize: "0.72rem" }}>
                          {comprobante?.name}
                        </small>
                      </div>
                      <label className="btn-cambiar-comprobante btn btn-sm btn-light">
                        Cambiar
                        <input
                          type="file"
                          className="d-none"
                          accept="image/*"
                          onChange={handleFileChange}
                        />
                      </label>
                    </div>
                  )}
                </div>

                {/* BOTONES DE ACCIÓN */}
                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn-enviar-pedido-final"
                    disabled={enviando || itemsOrden.length === 0}
                  >
                    {enviando
                      ? "⏳ Generando Factura & Reserva..."
                      : `✨ Confirmar Reserva (Bs. ${anticipo40})`}
                  </button>

                  <button
                    type="button"
                    className="btn-cancelar-pedido"
                    onClick={onClose}
                    disabled={enviando}
                  >
                    Cancelar
                  </button>
                </div>

              </div>

            </div>

          </form>
        )}

      </div>
    </div>
  );
}

export default ModalPedidos;
