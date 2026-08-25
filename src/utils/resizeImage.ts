/** Resize/crop an image to fill a fixed box (cover), then export as JPEG data URL. */
export async function resizeImageToBox(
  file: File,
  boxWidth = 640,
  boxHeight = 640,
  quality = 0.82
): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const canvas = document.createElement("canvas");
    canvas.width = boxWidth;
    canvas.height = boxHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not process image.");

    const scale = Math.max(boxWidth / img.width, boxHeight / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const dx = (boxWidth - drawW) / 2;
    const dy = (boxHeight - drawH) / 2;

    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, boxWidth, boxHeight);
    ctx.drawImage(img, dx, dy, drawW, drawH);

    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image."));
    img.src = src;
  });
}
