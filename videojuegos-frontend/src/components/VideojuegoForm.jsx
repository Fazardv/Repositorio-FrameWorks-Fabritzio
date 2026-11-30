import { useEffect, useState } from "react";
import { obtenerPlataformas } from "../services/videojuegosApi";

function VideojuegoForm({ onCrear }) {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [horasJugadas, setHorasJugadas] = useState(0);
  const [puntuacion, setPuntuacion] = useState("");
  const [desarrollador, setDesarrollador] = useState("");
  const [favorito, setFavorito] = useState(false);
  const [plataformaId, setPlataformaId] = useState(1);
  const [plataformas, setPlataformas] = useState([]);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    obtenerPlataformas().then(setPlataformas).catch(() => {});
  }, []);

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setEnviando(true);

    const creada = await onCrear({
      titulo: titulo.trim(),
      genero: genero.trim() || null,
      horasJugadas: Number(horasJugadas),
      puntuacion: puntuacion ? Number(puntuacion) : null,
      desarrollador: desarrollador.trim() || "Estudio Independiente",
      favorito: Boolean(favorito),
      plataformaId: Number(plataformaId),
    });

    setEnviando(false);
    if (creada) {
      setTitulo("");
      setGenero("");
      setHorasJugadas(0);
      setPuntuacion("");
      setDesarrollador("");
      setFavorito(false);
    }
  }

  return (
    <form onSubmit={manejarSubmit}>
      <h2>Añadir nuevo Videojuego</h2>
      <label>
        Título *
        <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required minLength={2} placeholder="Ej. Hollow Knight" />
      </label>
      <label>
        Desarrollador
        <input type="text" value={desarrollador} onChange={(e) => setDesarrollador(e.target.value)} placeholder="Ej. Team Cherry" />
      </label>
      <label>
        Género
        <input type="text" value={genero} onChange={(e) => setGenero(e.target.value)} placeholder="Ej. Metroidvania" />
      </label>
      <label>
        Horas jugadas
        <input type="number" value={horasJugadas} onChange={(e) => setHorasJugadas(e.target.value)} min={0} />
      </label>
      <label>
        Puntuación (opcional)
        <input type="number" value={puntuacion} onChange={(e) => setPuntuacion(e.target.value)} min={1} max={10} placeholder="Ej. 9" />
      </label>
      <label style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
        <input type="checkbox" checked={favorito} onChange={(e) => setFavorito(e.target.checked)} style={{ width: "auto" }} />
        Marcar como favorito ⭐
      </label>
      <label>
        Plataforma
        <select value={plataformaId} onChange={(e) => setPlataformaId(e.target.value)} required>
          {plataformas.map((p) => (
            <option key={p.id} value={p.id}>{p.nombre}</option>
          ))}
        </select>
      </label>
      <button type="submit" disabled={enviando}>
        {enviando ? "Guardando..." : "Crear Videojuego"}
      </button>
    </form>
  );
}

export default VideojuegoForm;