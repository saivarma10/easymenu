import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { slugify } from "@/lib/format";
import { listRestaurants } from "@/lib/queries";

export async function GET() {
  try {
    await requireAdmin();
    const restaurants = await listRestaurants();
    return NextResponse.json(restaurants);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = await request.json();
    const name = (body.name as string | undefined)?.trim();
    const slugInput = (body.slug as string | undefined)?.trim();
    const description = (body.description as string | undefined)?.trim() || null;
    const themeColor = (body.themeColor as string | undefined)?.trim() || "#b45309";

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const slug = slugInput ? slugify(slugInput) : slugify(name);

    if (!slug) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }

    const existing = await db.restaurant.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }

    const restaurant = await db.restaurant.create({
      data: { name, slug, description, themeColor },
    });

    return NextResponse.json(restaurant, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create restaurant" }, { status: 500 });
  }
}
