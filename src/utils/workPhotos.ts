import fs from 'node:fs';
import path from 'node:path';

const SOURCE_DIR = path.join(process.cwd(), 'photos');
const PUBLIC_DIR = path.join(process.cwd(), 'public/images/photos');
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

export type WorkPhoto = {
	src: string;
	alt: string;
};

function listPhotos(dir: string): string[] {
	if (!fs.existsSync(dir)) return [];

	return fs
		.readdirSync(dir)
		.filter((file) => IMAGE_EXT.test(file))
		.sort((a, b) => a.localeCompare(b, 'ru'));
}

function syncFromSource(): void {
	if (!fs.existsSync(SOURCE_DIR)) return;

	fs.mkdirSync(PUBLIC_DIR, { recursive: true });

	const files = listPhotos(SOURCE_DIR);

	for (const [index, file] of files.entries()) {
		const ext = path.extname(file).toLowerCase();
		const publicName = `work-${String(index + 1).padStart(2, '0')}${ext}`;
		fs.copyFileSync(path.join(SOURCE_DIR, file), path.join(PUBLIC_DIR, publicName));
	}
}

export function getWorkPhotos(): WorkPhoto[] {
	syncFromSource();

	return listPhotos(PUBLIC_DIR).map((file, index) => ({
		src: `/images/photos/${file}`,
		alt: `Выполненная работа ${index + 1}`,
	}));
}
