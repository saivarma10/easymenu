"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatPrice } from "@/lib/format";

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  available: boolean;
  sortOrder: number;
  categoryId: string;
};

type Category = {
  id: string;
  name: string;
  sortOrder: number;
  menuItems: MenuItem[];
};

type Restaurant = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  logoUrl: string | null;
  themeColor: string;
  categories: Category[];
};

type ItemDraft = {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  available: boolean;
};

const emptyDraft: ItemDraft = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  available: true,
};

export function RestaurantManager({ restaurant: initialRestaurant }: { restaurant: Restaurant }) {
  const [restaurant, setRestaurant] = useState(initialRestaurant);
  const [categoryName, setCategoryName] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    initialRestaurant.categories[0]?.id ?? "",
  );
  const [draft, setDraft] = useState<ItemDraft>(emptyDraft);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const selectedCategory = useMemo(
    () => restaurant.categories.find((category) => category.id === selectedCategoryId),
    [restaurant.categories, selectedCategoryId],
  );

  async function refreshRestaurant() {
    const response = await fetch(`/api/admin/restaurants/${restaurant.slug}`);
    if (response.ok) {
      const data = (await response.json()) as Restaurant;
      setRestaurant(data);
      if (!data.categories.some((category) => category.id === selectedCategoryId)) {
        setSelectedCategoryId(data.categories[0]?.id ?? "");
      }
    }
  }

  async function updateRestaurant(partial: Partial<Restaurant>) {
    const response = await fetch(`/api/admin/restaurants/${restaurant.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(partial),
    });

    if (response.ok) {
      const data = (await response.json()) as Restaurant;
      setRestaurant((current) => ({ ...current, ...data }));
      setMessage("Restaurant updated");
    }
  }

  async function createCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: categoryName,
        restaurantId: restaurant.id,
        sortOrder: restaurant.categories.length,
      }),
    });

    if (response.ok) {
      setCategoryName("");
      await refreshRestaurant();
      setMessage("Category created");
    }
  }

  async function createItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedCategoryId) {
      return;
    }

    const response = await fetch("/api/admin/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: draft.name,
        description: draft.description,
        price: Number(draft.price),
        imageUrl: draft.imageUrl || null,
        available: draft.available,
        categoryId: selectedCategoryId,
        restaurantId: restaurant.id,
        sortOrder: selectedCategory?.menuItems.length ?? 0,
      }),
    });

    if (response.ok) {
      setDraft(emptyDraft);
      await refreshRestaurant();
      setMessage("Menu item created");
    }
  }

  async function updateItem(item: MenuItem, partial: Partial<MenuItem>) {
    const response = await fetch(`/api/admin/items/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(partial),
    });

    if (response.ok) {
      await refreshRestaurant();
      setMessage("Menu item updated");
    }
  }

  async function deleteItem(itemId: string) {
    const response = await fetch(`/api/admin/items/${itemId}`, { method: "DELETE" });
    if (response.ok) {
      await refreshRestaurant();
      setMessage("Menu item deleted");
    }
  }

  async function deleteCategory(categoryId: string) {
    const response = await fetch(`/api/admin/categories/${categoryId}`, { method: "DELETE" });
    if (response.ok) {
      await refreshRestaurant();
      setMessage("Category deleted");
    }
  }

  async function handleUpload(file: File) {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    setUploading(false);

    if (response.ok) {
      const data = (await response.json()) as { url: string };
      setDraft((current) => ({ ...current, imageUrl: data.url }));
      setMessage("Image uploaded");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin" className="text-sm text-stone-500 hover:text-stone-800">
            ← Back to restaurants
          </Link>
          <h1 className="mt-2 text-3xl font-semibold text-stone-900">{restaurant.name}</h1>
          <p className="mt-1 text-sm text-stone-500">
            Public menu:{" "}
            <Link href={`/?restaurantname=${restaurant.slug}`} className="text-amber-700 hover:underline">
              /?restaurantname={restaurant.slug}
            </Link>
          </p>
        </div>
      </div>

      {message ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </div>
      ) : null}

      <section className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-6 md:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-stone-700">Restaurant name</span>
          <input
            defaultValue={restaurant.name}
            onBlur={(event) => updateRestaurant({ name: event.target.value })}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-stone-700">Theme color</span>
          <input
            type="color"
            defaultValue={restaurant.themeColor}
            onBlur={(event) => updateRestaurant({ themeColor: event.target.value })}
            className="h-12 w-full rounded-xl border border-stone-300 px-2 py-1"
          />
        </label>
        <label className="block space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-stone-700">Description</span>
          <textarea
            defaultValue={restaurant.description ?? ""}
            onBlur={(event) => updateRestaurant({ description: event.target.value })}
            rows={3}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
          />
        </label>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-stone-900">Categories</h2>
        <form onSubmit={createCategory} className="mt-4 flex flex-wrap gap-3">
          <input
            value={categoryName}
            onChange={(event) => setCategoryName(event.target.value)}
            placeholder="New category name"
            className="min-w-[220px] flex-1 rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
            required
          />
          <button type="submit" className="rounded-xl bg-stone-900 px-4 py-3 text-white hover:bg-stone-800">
            Add category
          </button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2">
          {restaurant.categories.map((category) => (
            <div key={category.id} className="flex items-center gap-2 rounded-full border border-stone-200 px-3 py-1">
              <button
                type="button"
                onClick={() => setSelectedCategoryId(category.id)}
                className={`text-sm ${selectedCategoryId === category.id ? "font-semibold text-amber-800" : "text-stone-700"}`}
              >
                {category.name}
              </button>
              <button
                type="button"
                onClick={() => deleteCategory(category.id)}
                className="text-xs text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-stone-900">Add menu item</h2>
        {!selectedCategoryId ? (
          <p className="mt-3 text-sm text-stone-500">Create a category first.</p>
        ) : (
          <form onSubmit={createItem} className="mt-4 grid gap-4 md:grid-cols-2">
            <input
              value={draft.name}
              onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
              placeholder="Item name"
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
              required
            />
            <input
              value={draft.price}
              onChange={(event) => setDraft((current) => ({ ...current, price: event.target.value }))}
              placeholder="Price (INR)"
              type="number"
              min="0"
              step="0.01"
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
              required
            />
            <textarea
              value={draft.description}
              onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))}
              placeholder="Description"
              rows={3}
              className="md:col-span-2 rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
            />
            <input
              value={draft.imageUrl}
              onChange={(event) => setDraft((current) => ({ ...current, imageUrl: event.target.value }))}
              placeholder="Image URL"
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none ring-amber-500 focus:ring-2"
            />
            <label className="flex items-center gap-3 rounded-xl border border-dashed border-stone-300 px-4 py-3 text-sm text-stone-600">
              <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    void handleUpload(file);
                  }
                }}
              />
              {uploading ? "Uploading..." : "Upload image"}
            </label>
            <label className="flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={draft.available}
                onChange={(event) => setDraft((current) => ({ ...current, available: event.target.checked }))}
              />
              Available on menu
            </label>
            <button
              type="submit"
              className="md:col-span-2 rounded-xl bg-amber-700 px-4 py-3 font-medium text-white hover:bg-amber-800"
            >
              Add item to {selectedCategory?.name}
            </button>
          </form>
        )}
      </section>

      <section className="space-y-6">
        {restaurant.categories.map((category) => (
          <div key={category.id} className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-stone-900">{category.name}</h3>
            {category.menuItems.length === 0 ? (
              <p className="mt-3 text-sm text-stone-500">No items yet.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {category.menuItems.map((item) => (
                  <div key={item.id} className="grid gap-3 rounded-xl border border-stone-100 p-4 md:grid-cols-6">
                    <input
                      defaultValue={item.name}
                      onBlur={(event) => updateItem(item, { name: event.target.value })}
                      className="rounded-lg border border-stone-300 px-3 py-2 md:col-span-2"
                    />
                    <input
                      defaultValue={item.price}
                      type="number"
                      min="0"
                      step="0.01"
                      onBlur={(event) => updateItem(item, { price: Number(event.target.value) })}
                      className="rounded-lg border border-stone-300 px-3 py-2"
                    />
                    <input
                      defaultValue={item.imageUrl ?? ""}
                      placeholder="Image URL"
                      onBlur={(event) => updateItem(item, { imageUrl: event.target.value || null })}
                      className="rounded-lg border border-stone-300 px-3 py-2 md:col-span-2"
                    />
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          defaultChecked={item.available}
                          onChange={(event) => updateItem(item, { available: event.target.checked })}
                        />
                        Live
                      </label>
                      <button
                        type="button"
                        onClick={() => deleteItem(item.id)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                    <textarea
                      defaultValue={item.description ?? ""}
                      onBlur={(event) => updateItem(item, { description: event.target.value || null })}
                      rows={2}
                      className="rounded-lg border border-stone-300 px-3 py-2 md:col-span-6"
                    />
                    <p className="text-sm text-stone-500 md:col-span-6">{formatPrice(item.price)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
