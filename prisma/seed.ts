import { PrismaClient } from "@prisma/client";
import countries from "../src/data/countries.json";

const prisma = new PrismaClient();

async function main() {
  for (const country of countries) {
    await prisma.country.upsert({
      where: { name: country.name },
      create: {
        name: country.name,
        code: country.code,
      },
      update: {
        code: country.code,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
