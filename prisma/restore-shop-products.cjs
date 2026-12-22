
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const products = [
  // Original Hot Coffee products
  {
    name: "Classic Cappuccino",
    slug: "classic-cappuccino",
    category: "hot-coffee",
    price: 3500,
    description: "Rich espresso with steamed milk and silky foam.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=85",
  },
  {
    name: "Vanilla Cappuccino",
    slug: "vanilla-cappuccino",
    category: "hot-coffee",
    price: 4000,
    description: "Our classic cappuccino with smooth vanilla flavour.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&q=85",
  },
  {
    name: "Caramel Cappuccino",
    slug: "caramel-cappuccino",
    category: "hot-coffee",
    price: 4500,
    description: "Creamy cappuccino with sweet caramel.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=85",
  },
  {
    name: "Classic Latte",
    slug: "classic-latte",
    category: "hot-coffee",
    price: 4000,
    description: "Espresso blended with creamy steamed milk.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
  },
  {
    name: "Vanilla Latte",
    slug: "vanilla-latte",
    category: "hot-coffee",
    price: 4500,
    description: "A smooth latte with a touch of vanilla.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85",
  },
  {
    name: "Hazelnut Latte",
    slug: "hazelnut-latte",
    category: "hot-coffee",
    price: 4800,
    description: "A rich latte with delicious hazelnut flavour.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=85",
  },
  {
    name: "Single Espresso",
    slug: "single-espresso",
    category: "hot-coffee",
    price: 2500,
    description: "A concentrated shot of freshly brewed coffee.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=85",
  },
  {
    name: "Double Espresso",
    slug: "double-espresso",
    category: "hot-coffee",
    price: 3500,
    description: "A double shot for a stronger coffee experience.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=85",
  },
  {
    name: "Classic Mocha",
    slug: "classic-mocha",
    category: "hot-coffee",
    price: 4500,
    description: "Espresso, chocolate and steamed milk.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&q=85",
  },

  // Original Iced Coffee products
  {
    name: "Iced Caramel Latte",
    slug: "iced-caramel-latte",
    category: "iced-coffee",
    price: 5000,
    description: "Chilled espresso, milk and caramel.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
  },
  {
    name: "Iced Vanilla Latte",
    slug: "iced-vanilla-latte",
    category: "iced-coffee",
    price: 5000,
    description: "Cold, creamy vanilla coffee.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=85",
  },

  // Original Milkshakes
  {
    name: "Chocolate Milkshake",
    slug: "chocolate-milkshake",
    category: "milkshakes",
    price: 5500,
    description: "Thick chocolate milkshake topped with cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=85",
  },
  {
    name: "Strawberry Milkshake",
    slug: "strawberry-milkshake",
    category: "milkshakes",
    price: 5500,
    description: "Creamy milkshake with strawberry flavour.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800&q=85",
  },
  {
    name: "Oreo Milkshake",
    slug: "oreo-milkshake",
    category: "milkshakes",
    price: 6000,
    description: "A delicious blend of milk and chocolate cookies.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=85",
  },

  // Original Smoothies
  {
    name: "Mango Smoothie",
    slug: "mango-smoothie",
    category: "smoothies",
    price: 5000,
    description: "A refreshing tropical mango blend.",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=85",
  },
  {
    name: "Strawberry Banana Smoothie",
    slug: "strawberry-banana-smoothie",
    category: "smoothies",
    price: 5500,
    description: "Strawberry and banana blended together.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800&q=85",
  },

  // New Specialty Drinks
  {
    name: "Matcha Latte",
    slug: "matcha-latte",
    category: "specialty-drinks",
    price: 5500,
    description: "Smooth Japanese matcha blended with creamy milk.",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=85",
  },
  {
    name: "Classic Chai Latte",
    slug: "classic-chai-latte",
    category: "specialty-drinks",
    price: 5000,
    description: "A warming blend of spiced tea and steamed milk.",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=85",
  },

  // New Refreshers
  {
    name: "Strawberry Lemonade",
    slug: "strawberry-lemonade",
    category: "refreshers",
    price: 4000,
    description: "A cool and fruity strawberry lemonade.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800&q=85",
  },
  {
    name: "Peach Iced Tea",
    slug: "peach-iced-tea",
    category: "refreshers",
    price: 4000,
    description: "Refreshing iced tea with sweet peach flavour.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=85",
  },

  // New Cakes & Pastries
  {
    name: "Carrot Cake",
    slug: "carrot-cake",
    category: "cakes-pastries",
    price: 4500,
    description: "Moist carrot cake with a smooth cream cheese topping.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85",
  },
  {
    name: "Butter Croissant",
    slug: "butter-croissant",
    category: "cakes-pastries",
    price: 3000,
    description: "A golden, flaky croissant baked with rich butter.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=85",
  },

  // New Snacks & Sandwiches
  {
    name: "Chicken Sandwich",
    slug: "chicken-sandwich",
    category: "snacks-sandwiches",
    price: 5500,
    description: "A tasty sandwich filled with chicken and fresh vegetables.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=85",
  },
  {
    name: "Avocado Toast",
    slug: "avocado-toast",
    category: "snacks-sandwiches",
    price: 4500,
    description: "Toasted bread topped with creamy avocado.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=85",
  },
];

async function main() {
  let created = 0;
  let updated = 0;
  let skipped = 0;

  for (const item of products) {
    const category = await prisma.category.findUnique({
      where: { slug: item.category },
    });

    if (!category) {
      console.log(`Category not found: ${item.category}`);
      continue;
    }

    const existing = await prisma.product.findUnique({
      where: { slug: item.slug },
    });

    if (existing) {
      // Restore the image only when the product has no image.
      if (!existing.image) {
        await prisma.product.update({
          where: { slug: item.slug },
          data: { image: item.image },
        });
        updated++;
      } else {
        skipped++;
      }
    } else {
      await prisma.product.create({
        data: {
          name: item.name,
          slug: item.slug,
          description: item.description,
          price: item.price,
          image: item.image,
          categoryId: category.id,
          isAvailable: true,
        },
      });
      created++;
    }
  }

  console.log("KOFFA product restoration completed!");
  console.log(`New products created: ${created}`);
  console.log(`Existing products given images: ${updated}`);
  console.log(`Existing products with images preserved: ${skipped}`);
}

main()
  .catch((error) => {
    console.error("Restoration failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
