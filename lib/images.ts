import sharp from "sharp";

export async function convertImage(
  imagePath: string,
  outputPath: string,
  format: "jpeg" | "png" | "webp" | "avif"
) {
  let image = sharp(imagePath);

  if (format === "jpeg") {
    image = image.jpeg({ quality: 80 });
  }

  if (format === "png") {
    image = image.png();
  }

  if (format === "webp") {
    image = image.webp({ quality: 80 });
  }

  if (format === "avif") {
    image = image.avif({ quality: 70 });
  }
  await image.toFile(outputPath)
}