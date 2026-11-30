import { Router } from "express";
import {
  listarVideojuegos,
  obtenerVideojuego,
  crearVideojuego,
  actualizarVideojuego,
  eliminarVideojuego
} from "../controllers/videojuegos.controller.js";
import { comprobarApiKey } from "../middleware/apiKey.js";

const router = Router();

// Rutas públicas (lectura)
router.get("/", listarVideojuegos);
router.get("/:id", obtenerVideojuego);

// Rutas protegidas (escritura/modificación/borrado)
router.post("/", comprobarApiKey, crearVideojuego);
router.patch("/:id", comprobarApiKey, actualizarVideojuego);
router.delete("/:id", comprobarApiKey, eliminarVideojuego);

export default router;