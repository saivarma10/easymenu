import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = await request.json();
    const name = (body.name as string | undefined)?.trim();
    const description = (body.description as string | undefined)?.trim() || null;
    const categoryId = body.categoryId as string | undefined;
    const restaurantId = body.restaurantId as string | undefined;
    const price = Number(body.price);
    const imageUrl = (body.imageUrl as string | undefined)?.trim() || null;
    const available = body.available !== false;
    const sortOrder = Number(body.sortOrder ?? 0);

    if (!name || !categoryId || !restaurantId || Number.isNaN(price)) {
      return NextResponse.json({ error: "Invalid item data" }, { status: 400 });
    }

    const item = await db.menuItem.create({
      data: {
        name,
        description,
        categoryId,
        restaurantId,
        price,
        imageUrl,
        available,
        sortOrder,
      },
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 });
  }
}
