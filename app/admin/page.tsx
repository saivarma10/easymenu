import { RestaurantList } from "@/components/admin/RestaurantList";
import { listRestaurants } from "@/lib/queries";

export default async function AdminPage() {
  const restaurants = await listRestaurants();

  return (
    <div className="min-h-screen bg-stone-100 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <RestaurantList initialRestaurants={restaurants} />
      </div>
    </div>
  );
}
