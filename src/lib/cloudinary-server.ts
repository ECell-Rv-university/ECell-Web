import { v2 as cloudinary } from "cloudinary";
import type { AssetCategory, MediaAsset } from "@/src/types/asset";
export { getCloudinaryUrl } from "@/src/lib/cloudinary-url";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function getAssetsByFolder(folder: AssetCategory): Promise<MediaAsset[]> {
  const result = await cloudinary.search
    .expression(`asset_folder:${folder}`)
    .sort_by("public_id", "asc")
    .max_results(100)
    .execute();

  return result.resources.map((item: {
    public_id: string;
    secure_url: string;
    width: number;
    height: number;
    format: string;
  }) => ({
    publicId: item.public_id,
    secureUrl: item.secure_url,
    width: item.width,
    height: item.height,
    format: item.format,
  }));
}
