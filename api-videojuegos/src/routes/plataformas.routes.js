import { Router } from "express";
import {
  listarPlataformas,
  obtenerPlataformaPorId,
  obtenerVideojuegosPorPlataforma,
  crearPlataforma,
  eliminarPlataforma,
  actualizarPlataforma
} from "../controllers/plataformas.controller.js";
import { comprobarApiKey } from "../middleware/apiKey.js";

const router = Router();

router.get("/", listarPlataformas);
router.get("/:id/videojuegos", obtenerVideojuegosPorPlataforma);
router.get("/:id", obtenerPlataformaPorId);

router.post("/",comprobarApiKey, crearPlataforma);
router.delete("/:id", comprobarApiKey, eliminarPlataforma);
router.patch("/:id", comprobarApiKey, actualizarPlataforma);


export default router;