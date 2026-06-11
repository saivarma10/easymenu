import { notFound } from "next/navigation";
import { RestaurantManager } from "@/components/admin/RestaurantManager";
import { getRestaurantForAdmin } from "@/lib/queries";

type AdminRestaurantPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AdminRestaurantPage({ params }: AdminRestaurantPageProps) {
  const { slug } = await params;
  const restaurant = await getRestaurantForAdmin(slug);

  if (!restaurant) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-stone-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <RestaurantManager restaurant={restaurant} />
      </div>
    </div>
  );
}
