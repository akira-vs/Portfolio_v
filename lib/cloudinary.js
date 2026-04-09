const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const baseFolder = process.env.NEXT_PUBLIC_CLOUDINARY_BASE_FOLDER || "portfolio";

function normalizePublicId(publicId) {
  return publicId
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function buildCloudinaryUrl(resourceType, publicId, transformations = []) {
  if (!cloudName) {
    return null;
  }

  const transformationPath = transformations.length ? `${transformations.join(",")}/` : "";
  const normalizedPublicId = normalizePublicId(publicId);

  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transformationPath}${normalizedPublicId}`;
}

export function getCloudinaryImageUrl(publicId) {
  return buildCloudinaryUrl("image", `${baseFolder}/${publicId}`, [
    "f_auto",
    "q_auto"
  ]);
}

export function getCloudinaryVideoUrl(publicId) {
  return buildCloudinaryUrl("video", `${baseFolder}/${publicId}`, [
    "f_auto",
    "q_auto"
  ]);
}
