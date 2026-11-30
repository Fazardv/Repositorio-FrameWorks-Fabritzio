import express from "express";
import videojuegosRouter from "./routes/videojuegos.routes.js";
import plataformasRouter from "./routes/plataformas.routes.js";
import { logger } from "./middleware/logger.js";
//agregado
import cors from "cors";


const PORT = process.env.PORT || 3000;
const app = express();
const PORT = 3000;
const origenes = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((o) => o.trim())
  : ["http://localhost:5173", "http://localhost:4173"];
app.use(cors({ origin: origenes }));
//agregado
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:4173"]
  })
);

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));

app.use(express.json());
app.use(logger);

// Ruta de comprobación rápida
app.get("/", (req, res) => {
  res.json({
    nombre: "API REST de Videojuegos y Plataformas",
    estado: "funcionando"
  });
});
//ruta de salud
app.get("/", (req, res) => res.json({ estado: "ok" }));
// Registrar routers
app.use("/api/videojuegos", videojuegosRouter);
app.use("/api/plataformas", plataformasRouter);

// Manejo de rutas inexistentes (404)
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});