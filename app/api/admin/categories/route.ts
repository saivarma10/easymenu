import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = await request.json();
    const name = (body.name as string | undefined)?.trim();
    const restaurantId = body.restaurantId as string | undefined;
    const sortOrder = Number(body.sortOrder ?? 0);

    if (!name || !restaurantId) {
      return NextResponse.json({ error: "Name and restaurantId are required" }, { status: 400 });
    }

    const category = await db.category.create({
      data: { name, restaurantId, sortOrder },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
