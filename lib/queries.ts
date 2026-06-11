import { db } from "@/lib/db";

export async function getRestaurantBySlug(slug: string) {
  return db.restaurant.findUnique({
    where: { slug },
    include: {
      categories: {
        orderBy: { sortOrder: "asc" },
        include: {
          menuItems: {
            where: { available: true },
            orderBy: { sortOrder: "asc" },
          },
        },
      },
    },
  });
}

export async function getRestaurantForAdmin(slug: string) {
  return db.restaurant.findUnique({
    where: { slug },
    include: {
      categories: {
        orderBy: { sortOrder: "asc" },
        include: {
          menuItems: {
            orderBy: { sortOrder: "asc" },
          },
        },
      },
    },
  });
}

export async function listRestaurants() {
  return db.restaurant.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: { menuItems: true, categories: true },
      },
    },
  });
}
