import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const plataforma = await prisma.plataforma.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nombre: "PC / Steam",
    },
  });

  await prisma.videojuego.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      titulo: "Hollow Knight",
      genero: "Metroidvania",
      horasJugadas: 25,
      completado: false,
      puntuacion: 9,
      desarrollador: "Team Cherry",
      favorito: true,
      plataformaId: plataforma.id,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });