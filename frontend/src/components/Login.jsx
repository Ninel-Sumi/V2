import { useState } from "react";
import axios from "axios";

function Login({ onLogin }) {
  // Modo actual: 'login' o 'registro'
  const [modo, setModo] = useState("login");

  // LOGIN STATE
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [nivelPassword, setNivelPassword] = useState("");

  // CAPTCHA STATE
  const [num1, setNum1] = useState(() => Math.floor(Math.random() * 9) + 1);
  const [num2, setNum2] = useState(() => Math.floor(Math.random() * 9) + 1);
  const [captcha, setCaptcha] = useState("");

  // REGISTRO STATE
  const [nuevoUsuario, setNuevoUsuario] = useState("");
  const [nuevoCorreo, setNuevoCorreo] = useState("");
  const [nuevoPassword, setNuevoPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Refrescar CAPTCHA
  const refrescarCaptcha = () => {
    setNum1(Math.floor(Math.random() * 9) + 1);
    setNum2(Math.floor(Math.random() * 9) + 1);
    setCaptcha("");
  };

  // Evaluar fortaleza de contraseña
  const evaluarPassword = (pass) => {
    let fuerza = 0;
    if (pass.length >= 6) fuerza++;
    if (/[a-z]/.test(pass)) fuerza++;
    if (/[A-Z]/.test(pass)) fuerza++;
    if (/[0-9]/.test(pass)) fuerza++;
    if (/[^A-Za-z0-9]/.test(pass)) fuerza++;

    if (fuerza <= 2) setNivelPassword("Débil");
    else if (fuerza <= 4) setNivelPassword("Media");
    else setNivelPassword("Fuerte");
  };

  // Enviar Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!usuario.trim() || !password.trim()) {
      setError("⚠️ Por favor completa todos los campos");
      return;
    }

    if (parseInt(captcha) !== num1 + num2) {
      setError("⚠️ El resultado del CAPTCHA es incorrecto");
      refrescarCaptcha();
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3001/login", {
        usuario,
        password,
        captcha: num1 + num2,
        resultadoCaptcha: captcha,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "usuario",
        JSON.stringify({
          id: res.data.id,
          usuario: res.data.usuario,
          rol: res.data.rol,
        })
      );

      onLogin({
        id: res.data.id,
        usuario: res.data.usuario,
        rol: res.data.rol,
      });
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          err.response?.data?.message ||
          "Error al iniciar sesión. Verifica tus credenciales."
      );
      refrescarCaptcha();
    } finally {
      setLoading(false);
    }
  };

  // Enviar Registro
  const handleRegistro = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!nuevoUsuario.trim() || !nuevoCorreo.trim() || !nuevoPassword.trim()) {
      setError("⚠️ Completa todos los campos para el registro");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3001/usuarios", {
        usuario: nuevoUsuario,
        correo: nuevoCorreo,
        password: nuevoPassword,
      });

      setExito(res.data?.mensaje || "¡Cuenta creada exitosamente!");
      setNuevoUsuario("");
      setNuevoCorreo("");
      setNuevoPassword("");

      // Cambiar a modo login tras unos momentos
      setTimeout(() => {
        setModo("login");
        setExito("Tu cuenta está lista. Ahora puedes iniciar sesión.");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          err.response?.data?.message ||
          "Error al registrar la cuenta."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-split-card">
        <div className="row g-0 align-items-stretch">

          {/* COLUMNA IZQUIERDA: BRANDING Y PRESENTACIÓN */}
          <div className="col-lg-5 d-none d-lg-flex login-brand-column flex-column justify-content-between p-5">
            <div>
              <div className="d-flex align-items-center gap-2 mb-4">
                <span className="fs-1">🍰</span>
                <div>
                  <h4 className="brand-name mb-0 text-white">Dulces Tentaciones</h4>
                  <span className="brand-tagline text-white-50">REPOSTERÍA ARTESANAL</span>
                </div>
              </div>

              <h2 className="login-brand-title text-white mb-3">
                Endulza tus momentos especiales
              </h2>

              <p className="login-brand-desc text-white-50 mb-4">
                Accede a tu cuenta para realizar pedidos personalizados, consultar
                el estado de tus eventos y disfrutar de nuestras promociones dulces.
              </p>
            </div>

            <div className="login-brand-features">
              <div className="d-flex align-items-center gap-2 text-white-50 small mb-2">
                <span>✨</span>
                <span>Recetas 100% caseras y frescas</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-white-50 small mb-2">
                <span>🎂</span>
                <span>Tortas y mesas dulces para todo evento</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-white-50 small">
                <span>🔒</span>
                <span>Plataforma segura y pedidos con anticipación</span>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: FORMULARIO INTERACTIVO */}
          <div className="col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-center">

            {/* LOGO EN MÓVIL */}
            <div className="d-lg-none text-center mb-4">
              <span className="fs-1 d-block mb-1">🍰</span>
              <h4 className="brand-name mb-0">Dulces Tentaciones</h4>
              <small className="text-muted">REPOSTERÍA CASERA</small>
            </div>

            {/* SELECTOR DE MODO (TABS) */}
            <div className="login-mode-tabs d-flex p-1 rounded-pill mb-4">
              <button
                type="button"
                className={`btn-mode-tab flex-grow-1 ${modo === "login" ? "active" : ""}`}
                onClick={() => {
                  setModo("login");
                  setError("");
                  setExito("");
                }}
              >
                🔐 Iniciar Sesión
              </button>
              <button
                type="button"
                className={`btn-mode-tab flex-grow-1 ${modo === "registro" ? "active" : ""}`}
                onClick={() => {
                  setModo("registro");
                  setError("");
                  setExito("");
                }}
              >
                👤 Crear Cuenta
              </button>
            </div>

            {/* MENSAJES DE ESTADO */}
            {error && (
              <div className="alert alert-danger py-2 px-3 mb-3 rounded-3 small text-center">
                {error}
              </div>
            )}

            {exito && (
              <div className="alert alert-success py-2 px-3 mb-3 rounded-3 small text-center">
                {exito}
              </div>
            )}

            {/* ========================================================
               FORMULARIO: INICIAR SESIÓN
            ======================================================== */}
            {modo === "login" && (
              <form onSubmit={handleLogin} className="login-form-anim">
                <div className="mb-3">
                  <h4 className="form-heading mb-1">¡Bienvenid@ de nuevo! 👋</h4>
                  <p className="text-muted small">Ingresa tus datos para continuar.</p>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Usuario
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      className="form-control form-control-dulces"
                      placeholder="Tu nombre de usuario"
                      value={usuario}
                      onChange={(e) => setUsuario(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Contraseña
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">🔒</span>
                    <input
                      type="password"
                      className="form-control form-control-dulces"
                      placeholder="Tu contraseña"
                      value={password}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPassword(val);
                        evaluarPassword(val);
                      }}
                      required
                    />
                  </div>

                  {password && (
                    <div className="mt-1 d-flex align-items-center gap-2">
                      <small className="text-muted" style={{ fontSize: "0.75rem" }}>
                        Seguridad:
                      </small>
                      <span
                        className={`badge-fuerza badge-${nivelPassword.toLowerCase()}`}
                      >
                        {nivelPassword}
                      </span>
                    </div>
                  )}
                </div>

                {/* VERIFICACIÓN CAPTCHA */}
                <div className="captcha-card p-3 rounded-3 mb-4">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span className="small fw-bold text-dark d-flex align-items-center gap-1">
                      <span>🛡️</span> Verificación de seguridad
                    </span>
                    <button
                      type="button"
                      className="btn-refresh-captcha"
                      onClick={refrescarCaptcha}
                      title="Cambiar números"
                    >
                      🔄 Cambiar
                    </button>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="captcha-equation">
                      ¿Cuánto es <strong>{num1} + {num2}</strong>?
                    </div>
                    <input
                      type="number"
                      className="form-control form-control-dulces text-center fw-bold"
                      style={{ maxWidth: "120px" }}
                      placeholder="Resultado"
                      value={captcha}
                      onChange={(e) => setCaptcha(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-login-submit w-100"
                  disabled={loading}
                >
                  {loading ? "Verificando..." : "Ingresar al Sistema 🍰"}
                </button>
              </form>
            )}

            {/* ========================================================
               FORMULARIO: CREAR CUENTA
            ======================================================== */}
            {modo === "registro" && (
              <form onSubmit={handleRegistro} className="login-form-anim">
                <div className="mb-3">
                  <h4 className="form-heading mb-1">Crea tu cuenta 🍰</h4>
                  <p className="text-muted small">
                    Regístrate para agendar pedidos y cotizar celebraciones.
                  </p>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Nombre de Usuario
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      className="form-control form-control-dulces"
                      placeholder="Elige un usuario (ej: maria123)"
                      value={nuevoUsuario}
                      onChange={(e) => setNuevoUsuario(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Correo Electrónico
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">✉️</span>
                    <input
                      type="email"
                      className="form-control form-control-dulces"
                      placeholder="ejemplo@correo.com"
                      value={nuevoCorreo}
                      onChange={(e) => setNuevoCorreo(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold text-dark">
                    Contraseña
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">🔒</span>
                    <input
                      type="password"
                      className="form-control form-control-dulces"
                      placeholder="Crea una contraseña segura"
                      value={nuevoPassword}
                      onChange={(e) => setNuevoPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-login-submit w-100"
                  disabled={loading}
                >
                  {loading ? "Registrando..." : "Crear mi Cuenta ✨"}
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
