import { NextResponse } from "next/server";
import { getAssetsByFolder } from "@/src/lib/cloudinary-server";
import type { AssetCategory } from "@/src/types/asset";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const folder = searchParams.get("folder") as AssetCategory | null;

  if (!folder) {
    return NextResponse.json({ error: "Missing folder query parameter" }, { status: 400 });
  }

  try {
    const assets = await getAssetsByFolder(folder);
    return NextResponse.json({ assets });
  } catch (error) {
    console.error("Cloudinary fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch assets" }, { status: 500 });
  }
}
