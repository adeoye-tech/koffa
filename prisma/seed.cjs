
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const categories = [
  {
    name: "Hot Coffee",
    slug: "hot-coffee",
    description: "Freshly prepared hot coffee drinks.",
  },
  {
    name: "Iced Coffee",
    slug: "iced-coffee",
    description: "Chilled coffee drinks.",
  },
  {
    name: "Milkshakes",
    slug: "milkshakes",
    description: "Creamy and delicious milkshakes.",
  },
  {
    name: "Smoothies",
    slug: "smoothies",
    description: "Fresh fruit smoothies.",
  },
  {
    name: "Specialty Drinks",
    slug: "specialty-drinks",
    description: "Unique signature drinks.",
  },
  {
    name: "Refreshers",
    slug: "refreshers",
    description: "Cool and refreshing beverages.",
  },
  {
    name: "Cakes & Pastries",
    slug: "cakes-pastries",
    description: "Fresh cakes and pastries.",
  },
  {
    name: "Snacks & Sandwiches",
    slug: "snacks-sandwiches",
    description: "Delicious snacks and sandwiches.",
  },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
  where: { name: category.name },
  update: {
    slug: category.slug,
    description: category.description,
    isActive: true,
  },
  create: category,
});
  }

  console.log("All 8 KOFFA categories are ready!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
