# Catálogo de Videojuegos

Aplicación web para gestionar un catálogo de videojuegos (listar, crear, marcar favoritos o actualizar y eliminar registros) conectada a una API REST con base de datos SQLite y Prisma.

## Cómo arrancar el proyecto

Necesitas tener dos terminales abiertas (una para el backend y otra para el frontend):

### 1. Backend (`api-videojuegos`)
Asegúrate de tener configurado tu archivo `.env` a partir de `.env.example` y arranca el servidor:

```bash
cd api-videojuegos
npm install
npx prisma generate
npm run dev