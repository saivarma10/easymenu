import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  await db.menuItem.deleteMany();
  await db.category.deleteMany();
  await db.restaurant.deleteMany();

  const restaurant = await db.restaurant.create({
    data: {
      slug: "bangalore-kitchen",
      name: "Namma Bengaluru Kitchen",
      description:
        "Indiranagar's favourite dinner spot — Karnataka classics, Mangalore spice, and Bangalore biryani nights.",
      themeColor: "#c2410c",
    },
  });

  const soups = await db.category.create({
    data: { name: "Soups & Rasam", sortOrder: 0, restaurantId: restaurant.id },
  });

  const starters = await db.category.create({
    data: { name: "Starters & Tandoor", sortOrder: 1, restaurantId: restaurant.id },
  });

  const biryani = await db.category.create({
    data: { name: "Biryani & Rice", sortOrder: 2, restaurantId: restaurant.id },
  });

  const curries = await db.category.create({
    data: { name: "Curries & Gravies", sortOrder: 3, restaurantId: restaurant.id },
  });

  const breads = await db.category.create({
    data: { name: "Breads & Sides", sortOrder: 4, restaurantId: restaurant.id },
  });

  const desserts = await db.category.create({
    data: { name: "Desserts & Kaapi", sortOrder: 5, restaurantId: restaurant.id },
  });

  await db.menuItem.createMany({
    data: [
      {
        name: "Tomato Saar",
        description: "Peppery tomato rasam tempered with curry leaves and ghee",
        price: 120,
        sortOrder: 0,
        imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
        categoryId: soups.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Nimbu Shorba",
        description: "Tangy lemon-coriander shorba, light and warming",
        price: 140,
        sortOrder: 1,
        imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
        categoryId: soups.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Paneer Tikka",
        description: "Chargrilled cottage cheese with mint chutney and onion laccha",
        price: 280,
        sortOrder: 0,
        imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
        categoryId: starters.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Chicken Ghee Roast",
        description: "Mangalore-style ghee roast, bold red masala, neer dosa crumble",
        price: 340,
        sortOrder: 1,
        imageUrl: "https://images.unsplash.com/photo-1603894584375-5e62a3b374cc?w=800&q=80",
        categoryId: starters.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Masala Papad",
        description: "Crispy papad topped with onion, tomato, and chaat masala",
        price: 80,
        sortOrder: 2,
        categoryId: starters.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Gobi Manchurian",
        description: "Bangalore-style Indo-Chinese favourite, crispy and saucy",
        price: 220,
        sortOrder: 3,
        imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&q=80",
        categoryId: starters.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Hyderabadi Dum Biryani",
        description: "Sealed-pot chicken biryani with raita and mirchi salan",
        price: 380,
        sortOrder: 0,
        imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
        categoryId: biryani.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Veg Pulao",
        description: "Fragrant basmati rice with garden vegetables and fried cashews",
        price: 240,
        sortOrder: 1,
        imageUrl: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80",
        categoryId: biryani.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Bisi Bele Bath",
        description: "Karnataka comfort bowl — rice, lentils, vegetables, and ghee",
        price: 210,
        sortOrder: 2,
        imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008296f12?w=800&q=80",
        categoryId: biryani.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Curd Rice",
        description: "Cooling curd rice with mustard tempering and pomegranate",
        price: 160,
        sortOrder: 3,
        categoryId: biryani.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Mangalore Fish Curry",
        description: "Coastal coconut-red chilli curry with fresh seer fish",
        price: 420,
        sortOrder: 0,
        imageUrl: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b9a2?w=800&q=80",
        categoryId: curries.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Palak Paneer",
        description: "Creamy spinach gravy with soft paneer cubes",
        price: 280,
        sortOrder: 1,
        imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
        categoryId: curries.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Coorg Pandi Curry",
        description: "Kodagu-style pork curry, slow simmered with kachampuli",
        price: 360,
        sortOrder: 2,
        imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
        categoryId: curries.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Dal Tadka",
        description: "Yellow lentils finished with ghee, cumin, and garlic",
        price: 190,
        sortOrder: 3,
        imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
        categoryId: curries.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Butter Naan",
        description: "Soft tandoor naan brushed with Amul butter",
        price: 60,
        sortOrder: 0,
        imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
        categoryId: breads.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Malabar Parotta",
        description: "Flaky layered parotta, perfect for scooping gravies",
        price: 70,
        sortOrder: 1,
        imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80",
        categoryId: breads.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Ragi Mudde (2 pcs)",
        description: "Karnataka staple millet balls, best with saaru or curry",
        price: 100,
        sortOrder: 2,
        categoryId: breads.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Kesari Bath",
        description: "Saffron semolina halwa roasted in ghee with cashews",
        price: 120,
        sortOrder: 0,
        imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
        categoryId: desserts.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Filter Kaapi",
        description: "Strong South Indian filter coffee, served frothy and hot",
        price: 50,
        sortOrder: 1,
        imageUrl: "https://images.unsplash.com/photo-1514434758855-961732396559?w=800&q=80",
        categoryId: desserts.id,
        restaurantId: restaurant.id,
      },
      {
        name: "Holige (Obbattu)",
        description: "Sweet lentil-stuffed flatbread with extra ghee",
        price: 140,
        sortOrder: 2,
        categoryId: desserts.id,
        restaurantId: restaurant.id,
      },
    ],
  });

  console.log(`Seeded restaurant: ${restaurant.slug}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
