import prisma from "../lib/prisma.js";

// GET /api/videojuegos
export async function listarVideojuegos(req, res) {
  try {
    const { completado } = req.query;

    const filtros = {};
    if (completado !== undefined) {
      filtros.completado = completado === 'true';
    }

    const videojuegos = await prisma.videojuego.findMany({
      where: filtros, 
      include: { plaforma: true }
    });

    return res.status(200).json(videojuegos);
  } catch (error) {
    console.error("Error al listar videojuegos:", error);
    return res.status(500).json({ error: "No se pudieron listar los videojuegos" });
  }
}

export const obtenerVideojuegos = listarVideojuegos;

// GET /api/videojuegos/:id
export async function obtenerVideojuego(req, res) {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const videojuego = await prisma.videojuego.findUnique({
      where: { id },
      include: { plaforma: true }
    });

    if (!videojuego) {
      return res.status(404).json({ error: "Videojuego no encontrado" });
    }

    return res.json(videojuego);
  } catch (error) {
    console.error("Error al obtener videojuego:", error);
    return res.status(500).json({ error: "No se pudo obtener el videojuego" });
  }
}

export const obtenerVideojuegoPorId = obtenerVideojuego;

// POST /api/videojuegos
export async function crearVideojuego(req, res) {
  try {
const { titulo, genero, horasJugadas, completado, puntuacion, desarrollador, favorito, plataformaId } = req.body || {};
    if (!titulo || typeof titulo !== "string" || titulo.trim().length < 1) {
      return res.status(400).json({ error: "El título es obligatorio" });
    }

    const platId = Number(plataformaId);
    if (isNaN(platId)) {
      return res.status(400).json({ error: "El plataformaId debe ser un número entero válido" });
    }

    // Validación opcional para la puntuación (si se envía, aseguramos que sea número)
    let parsedPuntuacion = null;
    if (puntuacion !== undefined && puntuacion !== null && puntuacion !== "") {
      parsedPuntuacion = Number(puntuacion);
      if (isNaN(parsedPuntuacion)) {
        return res.status(400).json({ error: "La puntuación debe ser un número válido" });
      }
    }

    const videojuego = await prisma.videojuego.create({
      data: {
        titulo: titulo.trim(),
        genero: genero?.trim() || null,
        horasJugadas: Number(horasJugadas) || 0,
        completado: Boolean(completado),
        puntuacion: parsedPuntuacion,
        desarrollador: desarrollador?.trim() || "Estudio Independiente",
        favorito: Boolean(favorito),
        plataformaId: platId
      }
    });

    return res.status(201).json(videojuego);
  } catch (error) {
    console.error("Error al crear videojuego:", error);
    return res.status(500).json({ error: "No se pudo crear el videojuego" });
  }
}

// PATCH /api/videojuegos/:id
export async function actualizarVideojuego(req, res) {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const { titulo, genero, horasJugadas, completado, favorito, plataformaId } = req.body || {};
    const data = {};

    if (titulo !== undefined) data.titulo = titulo.trim();
    if (genero !== undefined) data.genero = genero?.trim() || null;
    if (horasJugadas !== undefined) data.horasJugadas = Number(horasJugadas);
    if (completado !== undefined) data.completado = Boolean(completado);
    if (favorito !== undefined) data.favorito = Boolean(favorito);
    if (plataformaId !== undefined) data.plataformaId = Number(plataformaId);

    const videojuego = await prisma.videojuego.update({
      where: { id },
      data
    });

    return res.json(videojuego);
  } catch (error) {
    console.error("Error al actualizar videojuego:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Videojuego no encontrado" });
    }
    return res.status(500).json({ error: "No se pudo actualizar el videojuego" });
  }
}

// DELETE /api/videojuegos/:id
export async function eliminarVideojuego(req, res) {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    await prisma.videojuego.delete({
      where: { id }
    });

    return res.status(204).send();
  } catch (error) {
    console.error("Error al eliminar videojuego:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Videojuego no encontrado" });
    }
    return res.status(500).json({ error: "No se pudo eliminar el videojuego" });
  }
}

export const borrarVideojuego = eliminarVideojuego;