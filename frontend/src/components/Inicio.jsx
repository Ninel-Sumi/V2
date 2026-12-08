function Inicio({ onOpenPedidos }) {
  const beneficios = [
    {
      icono: "🥣",
      titulo: "100% Artesanal y Fresco",
      descripcion:
        "Elaborado desde cero con recetas tradicionales. Horneamos bajo pedido para que disfrutes de la máxima frescura.",
      etiqueta: "Sin premezclas",
    },
    {
      icono: "🍓",
      titulo: "Ingredientes Seleccionados",
      descripcion:
        "Frutas frescas de temporada, chocolates de alta pureza y mantequilla real. Cuidamos cada detalle para garantizar el mejor sabor.",
      etiqueta: "Calidad premium",
    },
    {
      icono: "⏰",
      titulo: "Pedidos con Anticipación",
      descripcion:
        "Planifica tus eventos con 24h a 48h de antelación. Nos aseguramos de tener tu pedido listo y perfecto para tu hora señalada.",
      etiqueta: "Puntualidad",
    },
    {
      icono: "🎨",
      titulo: "Diseños Personalizados",
      descripcion:
        "Hacemos realidad tu idea para cumpleaños, bodas, bautizos, 15 años y graduaciones con temáticas y detalles únicos.",
      etiqueta: "A tu gusto",
    },
  ];

  return (
    <section id="inicio" className="inicio-seccion py-5">
      <div className="container">

        {/* CABECERA DE SECCIÓN */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "750px" }}>
          <span className="seccion-subtitulo">¿POR QUÉ DULCES TENTACIONES?</span>
          <h2 className="seccion-titulo mt-2 mb-3">
            El secreto está en el amor y los ingredientes de verdad
          </h2>
          <p className="seccion-descripcion">
            Somos un emprendimiento apasionado por endulzar tus fechas más importantes.
            Cuidamos cada receta con cariño y creatividad para crear momentos inolvidables.
          </p>
        </div>

        {/* TARJETAS DE BENEFICIOS */}
        <div className="row g-4 justify-content-center">
          {beneficios.map((item, idx) => (
            <div key={idx} className="col-lg-3 col-md-6">
              <div className="beneficio-card h-100">
                <div className="beneficio-icon-wrap">
                  <span className="beneficio-icon">{item.icono}</span>
                </div>
                <span className="beneficio-tag">{item.etiqueta}</span>
                <h4 className="beneficio-titulo">{item.titulo}</h4>
                <p className="beneficio-descripcion">{item.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        {/* BANNER INFORMATIVO / LLAMADO A LA ACCIÓN */}
        <div className="cta-banner mt-5 p-4 p-md-5 rounded-4 text-center position-relative overflow-hidden">
          <div
            className="position-relative z-1"
            style={{ maxWidth: "680px", margin: "0 auto" }}
          >
            <h3 className="cta-titulo mb-3">
              ¿Tienes una celebración o evento especial en mente?
            </h3>
            <p className="cta-descripcion mb-4">
              Cuéntanos tu idea, el número de porciones y nosotros te asesoramos
              con la torta o el paquete ideal para tu fiesta.
            </p>
            {onOpenPedidos && (
              <button
                type="button"
                className="btn-cta-pedido"
                onClick={onOpenPedidos}
              >
                Cotizar / Hacer mi Pedido Ahora
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Inicio;
