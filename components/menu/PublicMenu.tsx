import { CategoryNav } from "@/components/menu/CategoryNav";
import { MenuFooter } from "@/components/menu/MenuFooter";
import { MenuHero } from "@/components/menu/MenuHero";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { getRestaurantBySlug } from "@/lib/queries";

type PublicMenuProps = {
  slug: string;
};

export async function PublicMenu({ slug }: PublicMenuProps) {
  const restaurant = await getRestaurantBySlug(slug);

  if (!restaurant) {
    return (
      <div className="menu-pattern flex min-h-screen items-center justify-center px-6">
        <div className="max-w-md rounded-[2rem] border border-orange-100 bg-white p-8 text-center shadow-xl">
          <h1 className="font-serif text-2xl font-semibold text-stone-900">Restaurant not found</h1>
          <p className="mt-3 text-stone-600">
            We couldn&apos;t find a menu for <span className="font-medium">{slug}</span>.
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Try{" "}
            <code className="rounded bg-orange-50 px-2 py-1 text-orange-800">
              ?restaurantname=bangalore-kitchen
            </code>
          </p>
        </div>
      </div>
    );
  }

  const visibleCategories = restaurant.categories.filter(
    (category) => category.menuItems.length > 0,
  );
  const itemCount = visibleCategories.reduce(
    (total, category) => total + category.menuItems.length,
    0,
  );

  return (
    <div className="menu-pattern min-h-screen text-stone-900">
      <MenuHero
        name={restaurant.name}
        description={restaurant.description}
        logoUrl={restaurant.logoUrl}
        themeColor={restaurant.themeColor}
        itemCount={itemCount}
        categoryCount={visibleCategories.length}
      />
      <CategoryNav categories={visibleCategories} themeColor={restaurant.themeColor} />
      <main className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        {visibleCategories.map((category, index) => (
          <section
            key={category.id}
            id={category.id}
            className={`scroll-mt-28 rounded-[2rem] p-5 sm:p-8 ${
              index % 2 === 0 ? "bg-white/70 shadow-sm ring-1 ring-orange-100/80" : ""
            }`}
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-orange-700/70">Section</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {category.name}
                </h2>
                <p className="mt-2 text-sm text-stone-500">
                  {category.menuItems.length} dishes · prices in INR
                </p>
              </div>
              <div
                className="hidden h-1 w-32 rounded-full sm:block"
                style={{ background: `linear-gradient(90deg, ${restaurant.themeColor}, transparent)` }}
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {category.menuItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  name={item.name}
                  description={item.description}
                  price={item.price}
                  imageUrl={item.imageUrl}
                  themeColor={restaurant.themeColor}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
      <MenuFooter name={restaurant.name} themeColor={restaurant.themeColor} />
    </div>
  );
}
