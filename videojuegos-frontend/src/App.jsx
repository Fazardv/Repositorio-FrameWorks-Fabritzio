import { useCallback, useEffect, useState } from "react";
import { obtenerVideojuegos, crearVideojuego, modificarVideojuego, eliminarVideojuego } from "./services/videojuegosApi";
import VideojuegoItem from "./components/VideojuegoItem";
import VideojuegoForm from "./components/VideojuegoForm";

function App() {
  const [videojuegos, setVideojuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");
  const [aviso, setAviso] = useState(null);
  
  // Inicializador para leer la clave de sesión
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem("apiKey") ?? "");

  const cargarDatos = useCallback(async () => {
    try {
      setErrorCarga("");
      const datos = await obtenerVideojuegos();
      setVideojuegos(datos);
    } catch (err) {
      setErrorCarga(err.message);
    }
  }, []);

  useEffect(() => {
    cargarDatos().finally(() => setCargando(false));
  }, [cargarDatos]);

  function reintentar() {
    setCargando(true);
    cargarDatos().finally(() => setCargando(false));
  }

  function mostrarAviso(tipo, texto) {
    setAviso({ tipo, texto });
  }

  function guardarApiKey() {
    sessionStorage.setItem("apiKey", apiKey);
    mostrarAviso("ok", "API Key guardada correctamente para la sesión");
  }

  async function manejarCrear(datosNuevos) {
    try {
      const creado = await crearVideojuego(datosNuevos);
      setVideojuegos((actuales) => [...actuales, creado]);
      mostrarAviso("ok", "Videojuego creado con éxito");
      return true;
    } catch (err) {
      mostrarAviso("error", err.message);
      return false;
    }
  }

  async function manejarCambiarEstado(juego) {
    const cambios = { completado: !juego.completado };
    try {
      const actualizado = await modificarVideojuego(juego.id, cambios);
      setVideojuegos((actuales) =>
        actuales.map((j) => (j.id === juego.id ? { ...j, ...cambios, ...actualizado } : j))
      );
      mostrarAviso("ok", "Estado del videojuego actualizado");
    } catch (err) {
      mostrarAviso("error", err.message);
    }
  }

  async function manejarEliminar(id) {
    if (!window.confirm("¿Estás seguro de eliminar este videojuego?")) return;
    try {
      await eliminarVideojuego(id);
      setVideojuegos((actuales) => actuales.filter((j) => j.id !== id));
      mostrarAviso("ok", "Videojuego eliminado");
    } catch (err) {
      mostrarAviso("error", err.message);
    }
  }

  return (
    <main>
      <h1>Catálogo de Videojuegos (Frontend)</h1>

      {/* Sección para gestionar la API Key protegida en sessionStorage */}
      <section style={{ marginBottom: "1.5rem", padding: "1rem", background: "#eef2f5", borderRadius: "6px" }}>
        <h3>Acceso Protegido (API Key)</h3>
        <input
          type="password"
          value={apiKey}
          placeholder="Introduce tu x-api-key"
          onChange={(e) => setApiKey(e.target.value)}
        />
        <button onClick={guardarApiKey} style={{ marginLeft: "8px" }}>
          Guardar en sesión
        </button>
      </section>

      {/* Sistema de Avisos */}
      {aviso && (
        <div className={`aviso aviso-${aviso.tipo}`} role="status">
          {aviso.texto}
        </div>
      )}

      {/* Formulario de Creación */}
      <VideojuegoForm onCrear={manejarCrear} />

      <h2>Lista de Videojuegos ({videojuegos.length})</h2>

      {/* Renderizado condicional de carga y errores */}
      {cargando && <p>Cargando videojuegos...</p>}

      {!cargando && errorCarga && (
        <div role="alert" style={{ background: "#fde7e7", padding: "1rem", borderRadius: "6px" }}>
          <p style={{ color: "#721c24", fontWeight: "bold" }}>{errorCarga}</p>
          <button onClick={reintentar}>Reintentar conexión</button>
        </div>
      )}

      {!cargando && !errorCarga && videojuegos.length === 0 && (
        <p>No hay videojuegos registrados en la base de datos.</p>
      )}

      {!cargando && !errorCarga &&
        videojuegos.map((juego) => (
          <VideojuegoItem
            key={juego.id}
            juego={juego}
            onCambiarEstado={manejarCambiarEstado}
            onEliminar={manejarEliminar}
          />
        ))}
    </main>
  );
}

export default App;