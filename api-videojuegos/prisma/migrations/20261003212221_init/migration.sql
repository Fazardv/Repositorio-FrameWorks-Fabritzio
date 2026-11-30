-- CreateTable
CREATE TABLE "Plataforma" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "empresa" TEXT
);

-- CreateTable
CREATE TABLE "Videojuego" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "genero" TEXT,
    "horasJugadas" INTEGER NOT NULL DEFAULT 0,
    "completado" BOOLEAN NOT NULL DEFAULT false,
    "creadooEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "plataformaId" INTEGER NOT NULL,
    CONSTRAINT "Videojuego_plataformaId_fkey" FOREIGN KEY ("plataformaId") REFERENCES "Plataforma" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
