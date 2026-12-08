import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const PALETA_FONDOS = [
  "rgba(212, 122, 136, 0.88)", // Rosa empolvado primario
  "rgba(197, 139, 92, 0.88)",  // Caramelo artesanal
  "rgba(181, 101, 118, 0.88)", // Frambuesa
  "rgba(221, 161, 94, 0.88)",  // Canela y miel
  "rgba(235, 152, 155, 0.88)", // Melocotón pastel
  "rgba(132, 169, 140, 0.88)", // Menta pistacho
  "rgba(142, 122, 150, 0.88)", // Arándano suave
];

const PALETA_BORDES = [
  "#D47A88",
  "#C58B5C",
  "#B56576",
  "#DDA15E",
  "#EB989B",
  "#84A98C",
  "#8E7A96",
];

function Grafico() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [vista, setVista] = useState("barras"); // "barras" | "dona" | "tabla"

  const cargarEstadisticas = () => {
    setCargando(true);
    setError(null);
    axios
      .get("http://localhost:3001/estadisticas-productos")
      .then((res) => {
        // Sanitizar y ordenar datos de mayor a menor
        const procesados = (res.data || [])
          .map((item) => ({
            producto: item.producto?.trim() ? item.producto : "Otros / Especiales",
            total: Number(item.total) || 0,
          }))
          .sort((a, b) => b.total - a.total);

        setDatos(procesados);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al cargar estadísticas:", err);
        setError("No se pudieron cargar las estadísticas de productos.");
        setCargando(false);
      });
  };

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  // Métricas calculadas
  const totalUnidades = datos.reduce((sum, item) => sum + item.total, 0);
  const productoEstrella = datos.length > 0 ? datos[0] : null;
  const cantidadVariedad = datos.length;

  // Configuración de Chart.js
  const labels = datos.map((item) => item.producto);
  const dataValues = datos.map((item) => item.total);

  const dataBarras = {
    labels,
    datasets: [
      {
        label: "Unidades Pedidas",
        data: dataValues,
        backgroundColor: PALETA_FONDOS.slice(0, datos.length),
        borderColor: PALETA_BORDES.slice(0, datos.length),
        borderWidth: 1.5,
        borderRadius: 8,
        hoverOffset: 4,
      },
    ],
  };

  const opcionesBarras = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(46, 31, 39, 0.92)",
        titleFont: { family: "'Playfair Display', serif", size: 14, weight: "bold" },
        bodyFont: { family: "'Plus Jakarta Sans', sans-serif", size: 13 },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => ` ${context.raw} unidades vendidas`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 },
          color: "#5C4A52",
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(239, 228, 220, 0.8)",
        },
        ticks: {
          stepSize: 2,
          font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 },
          color: "#7E6C74",
        },
      },
    },
  };

  const dataDona = {
    labels,
    datasets: [
      {
        label: "Distribución de Ventas",
        data: dataValues,
        backgroundColor: PALETA_FONDOS.slice(0, datos.length),
        borderColor: "#FFFFFF",
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const opcionesDona = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 },
          color: "#2E1F27",
          padding: 14,
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        backgroundColor: "rgba(46, 31, 39, 0.92)",
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => {
            const porcentaje = totalUnidades > 0 ? ((context.raw / totalUnidades) * 100).toFixed(1) : 0;
            return ` ${context.label}: ${context.raw} uds (${porcentaje}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="grafico-container-admin">
      {/* TARJETAS RESUMEN DE MÉTRICAS (KPIs) */}
      <div className="kpi-grid-admin">
        <div className="kpi-card">
          <div className="kpi-icon-wrap kpi-icon-total">🧁</div>
          <div className="kpi-info">
            <span className="kpi-label">Total Pedido</span>
            <strong className="kpi-value">{totalUnidades} uds</strong>
            <small className="kpi-detail">Histórico acumulado</small>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon-wrap kpi-icon-estrella">🏆</div>
          <div className="kpi-info">
            <span className="kpi-label">Producto Estrella</span>
            <strong className="kpi-value">
              {productoEstrella ? productoEstrella.producto : "—"}
            </strong>
            <small className="kpi-detail">
              {productoEstrella ? `${productoEstrella.total} uds pedidas` : "Sin datos"}
            </small>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon-wrap kpi-icon-variedad">📦</div>
          <div className="kpi-info">
            <span className="kpi-label">Variedad con Ventas</span>
            <strong className="kpi-value">{cantidadVariedad} productos</strong>
            <small className="kpi-detail">En catálogo activo</small>
          </div>
        </div>

        <div className="kpi-card kpi-card-action">
          <div className="kpi-icon-wrap kpi-icon-pdf">📄</div>
          <div className="kpi-info">
            <span className="kpi-label">Reporte Oficial</span>
            <a
              href="http://localhost:3001/reporte-pedidos"
              target="_blank"
              rel="noopener noreferrer"
              className="kpi-btn-download"
            >
              Descargar PDF
            </a>
            <small className="kpi-detail">Informe formal de clientes</small>
          </div>
        </div>
      </div>

      {/* CONTROLES Y PESTAÑAS DE VISTA */}
      <div className="grafico-toolbar">
        <div className="grafico-tabs">
          <button
            type="button"
            className={`btn-tab-grafico ${vista === "barras" ? "activo" : ""}`}
            onClick={() => setVista("barras")}
          >
            📊 Gráfico de Barras
          </button>
          <button
            type="button"
            className={`btn-tab-grafico ${vista === "dona" ? "activo" : ""}`}
            onClick={() => setVista("dona")}
          >
            🍩 Distribución Circular
          </button>
          <button
            type="button"
            className={`btn-tab-grafico ${vista === "tabla" ? "activo" : ""}`}
            onClick={() => setVista("tabla")}
          >
            📋 Tabla Desglosada
          </button>
        </div>

        <button
          type="button"
          className="btn-actualizar-datos"
          onClick={cargarEstadisticas}
          title="Actualizar datos en tiempo real"
        >
          🔄 Actualizar
        </button>
      </div>

      {/* ÁREA DE VISUALIZACIÓN */}
      <div className="grafico-canvas-wrapper">
        {cargando ? (
          <div className="grafico-loading-state">
            <div className="admin-spinner" />
            <p>Cargando estadísticas de pedidos en tiempo real...</p>
          </div>
        ) : error ? (
          <div className="grafico-error-state">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button
              type="button"
              className="btn-reintentar"
              onClick={cargarEstadisticas}
            >
              Reintentar
            </button>
          </div>
        ) : datos.length === 0 ? (
          <div className="grafico-empty-state">
            <span className="empty-icon">🍰</span>
            <h4>No hay registros de pedidos</h4>
            <p>Aún no se han recibido pedidos para generar el análisis gráfico.</p>
          </div>
        ) : (
          <>
            {vista === "barras" && (
              <div className="chart-wrapper">
                <Bar data={dataBarras} options={opcionesBarras} />
              </div>
            )}

            {vista === "dona" && (
              <div className="chart-wrapper chart-wrapper-dona">
                <Doughnut data={dataDona} options={opcionesDona} />
              </div>
            )}

            {vista === "tabla" && (
              <div className="admin-table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th style={{ width: "60px" }}>#</th>
                      <th>Producto</th>
                      <th style={{ width: "120px" }}>Unidades</th>
                      <th style={{ width: "140px" }}>Participación</th>
                      <th>Proporción Visual</th>
                    </tr>
                  </thead>
                  <tbody>
                    {datos.map((item, index) => {
                      const porcentaje =
                        totalUnidades > 0
                          ? ((item.total / totalUnidades) * 100).toFixed(1)
                          : 0;
                      return (
                        <tr key={item.producto}>
                          <td>
                            <span className={`ranking-badge rank-${index + 1}`}>
                              {index + 1}
                            </span>
                          </td>
                          <td className="tabla-producto-nombre">
                            <strong>{item.producto}</strong>
                            {index === 0 && (
                              <span className="badge-estrella">🏆 Más pedido</span>
                            )}
                          </td>
                          <td className="tabla-unidades">
                            <strong>{item.total}</strong> uds
                          </td>
                          <td className="tabla-porcentaje">{porcentaje}%</td>
                          <td className="tabla-progreso">
                            <div className="barra-progreso-bg">
                              <div
                                className="barra-progreso-fill"
                                style={{
                                  width: `${porcentaje}%`,
                                  backgroundColor:
                                    PALETA_BORDES[index % PALETA_BORDES.length],
                                }}
                              />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* SECCIÓN DEL REPORTE PDF */}
      <div className="reporte-pdf-banner">
        <div className="reporte-pdf-info">
          <div className="pdf-icon-circle">📑</div>
          <div>
            <h5 className="reporte-pdf-title">Reporte Detallado de Pedidos en PDF</h5>
            <p className="reporte-pdf-desc">
              Descarga el informe completo con la lista de clientes, correos, celulares, productos solicitados y estado de entrega.
            </p>
          </div>
        </div>
        <a
          href="http://localhost:3001/reporte-pedidos"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-descargar-pdf-destacado"
        >
          <span>📥</span> Descargar Informe PDF
        </a>
      </div>
    </div>
  );
}

export default Grafico;
