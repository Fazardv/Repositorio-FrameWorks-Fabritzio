export function validarVideojuego(req, res, next) {
  const { titulo, plataformaId } = req.body;

  if (typeof titulo !== "string" || titulo.trim().length < 2) {
    return res.status(400).json({
      error: "El título es obligatorio y debe tener al menos 2 caracteres"
    });
  }

  if (typeof plataformaId !== "number" || !Number.isInteger(plataformaId)) {
    return res.status(400).json({
      error: "Debes proporcionar un plataformaId válido (número entero)"
    });
  }

  next();
}