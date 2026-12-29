import { readFileSync } from "node:fs";
import path from "node:path";
import type { ImageSize } from "./types";

const PUBLIC_DIRECTORY = path.join(
  /* turbopackIgnore: true */ process.cwd(),
  "public",
);

/**
 * Reads the pixel size of an image in public/, so pages can reserve its space
 * before it loads. Throws an explanation the author can act on.
 */
export function readImageSize(src: string): ImageSize {
  if (!/^\/images\/[^?#\\]+\.(?:png|jpe?g|webp)$/i.test(src) || src.includes("..")) {
    throw new Error(
      `image ${JSON.stringify(src)} is not supported. Put a PNG, JPEG or WebP file in public/images/articles and refer to it as /images/articles/name.webp.`,
    );
  }

  let data: Buffer;
  try {
    data = readFileSync(path.join(PUBLIC_DIRECTORY, src));
  } catch {
    throw new Error(
      `image ${JSON.stringify(src)} was not found. Add the file at public${src}.`,
    );
  }

  const size = pngSize(data) ?? webpSize(data) ?? jpegSize(data);
  if (!size) {
    throw new Error(
      `image ${JSON.stringify(src)} could not be read as PNG, JPEG or WebP. Export it again.`,
    );
  }
  return size;
}

function pngSize(data: Buffer): ImageSize | null {
  if (data.length < 24 || data.toString("latin1", 1, 4) !== "PNG") return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

function webpSize(data: Buffer): ImageSize | null {
  if (data.length < 30 || data.toString("latin1", 8, 12) !== "WEBP") return null;

  switch (data.toString("latin1", 12, 16)) {
    case "VP8X":
      return {
        width: data.readUIntLE(24, 3) + 1,
        height: data.readUIntLE(27, 3) + 1,
      };
    case "VP8L": {
      const bits = data.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    case "VP8 ":
      return {
        width: data.readUInt16LE(26) & 0x3fff,
        height: data.readUInt16LE(28) & 0x3fff,
      };
    default:
      return null;
  }
}

function jpegSize(data: Buffer): ImageSize | null {
  if (data.length < 4 || data.readUInt16BE(0) !== 0xffd8) return null;

  let offset = 2;
  let rotated = false;
  while (offset + 9 < data.length && data[offset] === 0xff) {
    const marker = data[offset + 1];
    const length = data.readUInt16BE(offset + 2);
    if (marker === 0xe1) rotated ||= isRotated(data.subarray(offset + 4, offset + 2 + length));

    // Start-of-frame markers hold the size. C4, C8 and CC are other segments.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      const height = data.readUInt16BE(offset + 5);
      const width = data.readUInt16BE(offset + 7);
      return rotated ? { width: height, height: width } : { width, height };
    }
    offset += 2 + length;
  }
  return null;
}

/** Cameras often store portrait photos sideways with an EXIF rotation flag. */
function isRotated(exif: Buffer): boolean {
  if (exif.length < 16 || exif.toString("latin1", 0, 4) !== "Exif") return false;

  const tiff = exif.subarray(6);
  const littleEndian = tiff.toString("latin1", 0, 2) === "II";
  const u16 = (at: number) => (littleEndian ? tiff.readUInt16LE(at) : tiff.readUInt16BE(at));
  const u32 = (at: number) => (littleEndian ? tiff.readUInt32LE(at) : tiff.readUInt32BE(at));

  const directory = u32(4);
  if (directory + 2 > tiff.length) return false;
  for (let entry = 0; entry < u16(directory); entry++) {
    const at = directory + 2 + entry * 12;
    if (at + 10 > tiff.length) return false;
    if (u16(at) === 0x0112) return u16(at + 8) >= 5;
  }
  return false;
}
