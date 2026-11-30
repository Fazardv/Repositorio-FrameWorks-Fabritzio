/*
  Warnings:

  - You are about to drop the column `titulo` on the `Plataforma` table. All the data in the column will be lost.
  - You are about to drop the column `creadooEn` on the `Videojuego` table. All the data in the column will be lost.
  - Added the required column `nombre` to the `Plataforma` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Plataforma" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "empresa" TEXT
);
INSERT INTO "new_Plataforma" ("empresa", "id") SELECT "empresa", "id" FROM "Plataforma";
DROP TABLE "Plataforma";
ALTER TABLE "new_Plataforma" RENAME TO "Plataforma";
CREATE TABLE "new_Videojuego" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "genero" TEXT,
    "horasJugadas" INTEGER NOT NULL,
    "completado" BOOLEAN NOT NULL DEFAULT false,
    "puntuacion" INTEGER,
    "desarrollador" TEXT NOT NULL DEFAULT 'Estudio Independiente',
    "favorito" BOOLEAN NOT NULL DEFAULT false,
    "plataformaId" INTEGER NOT NULL,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Videojuego_plataformaId_fkey" FOREIGN KEY ("plataformaId") REFERENCES "Plataforma" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Videojuego" ("completado", "genero", "horasJugadas", "id", "plataformaId", "titulo") SELECT "completado", "genero", "horasJugadas", "id", "plataformaId", "titulo" FROM "Videojuego";
DROP TABLE "Videojuego";
ALTER TABLE "new_Videojuego" RENAME TO "Videojuego";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
