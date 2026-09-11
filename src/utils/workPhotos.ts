import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(
  process.cwd(),
  "public/images/photos"
);

export type WorkPhoto = {
  src: string;
  alt: string;
};

function listPhotos(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, "ru"));
}

export function getWorkPhotos(): WorkPhoto[] {
  return listPhotos(PUBLIC_DIR).map((file, index) => ({
    src: `/images/photos/${file}`,
    alt: `Выполненная работа ${index + 1}`,
  }));
}