import prisma from "../lib/prisma.js";

// GET /api/plataformas
export async function listarPlataformas(req, res) {
  try {
    const plataformas = await prisma.plataforma.findMany({
      orderBy: { id: "asc" }
    });
    return res.json(plataformas);
  } catch (error) {
    console.error("Error al listar plataformas:", error);
    return res.status(500).json({ error: "No se pudieron obtener las plataformas" });
  }
}

// GET /api/plataformas/:id (Buscar una plataforma específica)
export async function obtenerPlataformaPorId(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const plataforma = await prisma.plataforma.findUnique({
      where: { id }
    });

    if (!plataforma) {
      return res.status(404).json({ error: "Plataforma no encontrada" });
    }

    return res.json(plataforma);
  } catch (error) {
    console.error("Error al obtener plataforma:", error);
    return res.status(500).json({ error: "No se pudo obtener la plataforma" });
  }
}

// GET /api/plataformas/:id/videojuegos (Consulta de relación)
export async function obtenerVideojuegosPorPlataforma(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const plataforma = await prisma.plataforma.findUnique({
      where: { id },
      include: { videojuegos: true }
    });

    if (!plataforma) {
      return res.status(404).json({ error: "Plataforma no encontrada" });
    }

    return res.json(plataforma);
  } catch (error) {
    console.error("Error al obtener videojuegos de la plataforma:", error);
    return res.status(500).json({ error: "No se pudieron obtener los videojuegos de la plataforma" });
  }
}

// POST /api/plataformas
export async function crearPlataforma(req, res) {
  try {
    const { nombre, empresa } = req.body || {};

    if (typeof nombre !== "string" || nombre.trim().length < 2) {
      return res.status(400).json({ error: "El nombre de la plataforma es obligatorio" });
    }

    const plataforma = await prisma.plataforma.create({
      data: {
        nombre: nombre.trim(),
        empresa: empresa?.trim() || null
      }
    });

    return res.status(201).json(plataforma);
  } catch (error) {
    console.error("Error al crear plataforma:", error);
    return res.status(500).json({ error: "No se pudo crear la plataforma" });
  }
}

// PATCH /api/plataformas/:id (Actualizar plataforma)
export async function actualizarPlataforma(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El ID de la plataforma no es válido" });
    }

    const { nombre, empresa } = req.body || {};
    const dataToUpdate = {};

    if (nombre !== undefined) {
      if (typeof nombre !== "string" || nombre.trim().length < 2) {
        return res.status(400).json({ error: "El nombre de la plataforma debe tener al menos 2 caracteres" });
      }
      dataToUpdate.nombre = nombre.trim();
    }

    if (empresa !== undefined) {
      dataToUpdate.empresa = empresa ? empresa.trim() : null;
    }

    const plataformaActualizada = await prisma.plataforma.update({
      where: { id },
      data: dataToUpdate
    });

    return res.status(200).json(plataformaActualizada);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Plataforma no encontrada" });
    }

    console.error("Error al actualizar plataforma:", error);
    return res.status(500).json({ error: "No se pudo actualizar la plataforma" });
  }
}

export async function eliminarPlataforma(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El ID de la plataforma no es válido" });
    }

    await prisma.plataforma.delete({
      where: { id }
    });

    return res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Plataforma no encontrada" });
    }

    console.error("Error al eliminar plataforma:", error);
    return res.status(500).json({ error: "No se pudo eliminar la plataforma" });
  }
}