"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type RestaurantSummary = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  _count: {
    categories: number;
    menuItems: number;
  };
};

export function RestaurantList({ initialRestaurants }: { initialRestaurants: RestaurantSummary[] }) {
  const router = useRouter();
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/admin/restaurants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug: slug || undefined }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error ?? "Failed to create restaurant");
      return;
    }

    setName("");
    setSlug("");
    router.refresh();
    setRestaurants((current) => [...current, { ...data, _count: { categories: 0, menuItems: 0 } }]);
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-stone-900">Restaurants</h1>
          <p className="mt-1 text-stone-600">Manage menus for each restaurant.</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          Log out
        </button>
      </div>

      <form onSubmit={handleCreate} className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-6 md:grid-cols-3">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Restaurant name"
          className="rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
          required
        />
        <input
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder="Slug (optional)"
          className="rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-amber-700 px-4 py-3 font-medium text-white hover:bg-amber-800 disabled:opacity-60"
        >
          {loading ? "Creating..." : "Create restaurant"}
        </button>
        {error ? <p className="text-sm text-red-600 md:col-span-3">{error}</p> : null}
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {restaurants.map((restaurant) => (
          <Link
            key={restaurant.id}
            href={`/admin/${restaurant.slug}`}
            className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-amber-300 hover:shadow-sm"
          >
            <h2 className="text-xl font-semibold text-stone-900">{restaurant.name}</h2>
            <p className="mt-1 text-sm text-stone-500">/{restaurant.slug}</p>
            {restaurant.description ? (
              <p className="mt-3 text-sm text-stone-600">{restaurant.description}</p>
            ) : null}
            <p className="mt-4 text-sm text-stone-500">
              {restaurant._count.categories} categories · {restaurant._count.menuItems} items
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
