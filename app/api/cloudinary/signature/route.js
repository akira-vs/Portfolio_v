import { createCloudinarySignature } from "@/lib/cloudinary-signature";

export async function POST() {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const folder =
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_FOLDER ||
    process.env.NEXT_PUBLIC_CLOUDINARY_BASE_FOLDER ||
    "portfolio";

  if (!cloudName || !apiKey || !apiSecret) {
    return Response.json(
      {
        message: "Cloudinary environment variables are missing."
      },
      { status: 500 }
    );
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = {
    folder,
    timestamp
  };

  const signature = createCloudinarySignature(paramsToSign, apiSecret);

  return Response.json({
    cloudName,
    apiKey,
    folder,
    timestamp,
    signature
  });
}
