function VideojuegoItem({ juego, onCambiarEstado, onEliminar }) {
  return (
    <article>
      <h3>
        {juego.titulo} {juego.favorito && "⭐"}
      </h3>
      {juego.desarrollador && <p><strong>Desarrollador:</strong> {juego.desarrollador}</p>}
      {juego.genero && <p><strong>Género:</strong> {juego.genero}</p>}
      <p><strong>Horas jugadas:</strong> {juego.horasJugadas}</p>
      
      {juego.puntuacion !== null && juego.puntuacion !== undefined && (
        <p><strong>Puntuación:</strong> {juego.puntuacion} / 10</p>
      )}

      <p><strong>Estado:</strong> {juego.completado ? "Completado 🏆" : "Pendiente ⏳"}</p>
      
      <button onClick={() => onCambiarEstado(juego)} style={{ marginRight: "0.5rem" }}>
        {juego.completado ? "Marcar Pendiente" : "Marcar Completado"}
      </button>
      <button onClick={() => onEliminar(juego.id)} style={{ background: "#ff4d4d", color: "white", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px" }}>
        Eliminar
      </button>
    </article>
  );
}

export default VideojuegoItem;