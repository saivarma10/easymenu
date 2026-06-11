import Link from "next/link";
import { PublicMenu } from "@/components/menu/PublicMenu";

type HomeProps = {
  searchParams: Promise<{ restaurantname?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const restaurantName = params.restaurantname?.trim();

  if (!restaurantName) {
    return (
      <div className="menu-pattern flex min-h-screen items-center justify-center px-6">
        <div className="max-w-xl rounded-[2rem] border border-orange-100 bg-white/90 p-10 text-center shadow-xl backdrop-blur">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-700">EasyMenu</p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-stone-900 sm:text-5xl">
            Bengaluru dinner menus, beautifully served
          </h1>
          <p className="mt-4 text-stone-600">
            View a restaurant menu with{" "}
            <code className="rounded bg-orange-50 px-2 py-1 text-sm text-orange-800">
              ?restaurantname=bangalore-kitchen
            </code>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/?restaurantname=bangalore-kitchen"
              className="rounded-full bg-orange-700 px-6 py-3 font-medium text-white shadow-lg transition hover:bg-orange-800"
            >
              View Bangalore demo menu
            </Link>
            <Link
              href="/admin"
              className="rounded-full border border-stone-300 bg-white px-6 py-3 font-medium text-stone-700 transition hover:bg-stone-50"
            >
              Admin dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <PublicMenu slug={restaurantName} />;
}
