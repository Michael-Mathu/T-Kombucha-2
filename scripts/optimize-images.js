import sharp from 'sharp';
import { glob } from 'glob';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const srcDir = path.join(__dirname, '..', 'public', 'products');
const allowedExts = ['.png', '.jpg', '.jpeg'];

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function getFiles() {
  const files = await glob('*', { cwd: srcDir });
  return files.filter((file) => {
    const ext = path.extname(file).toLowerCase();
    return allowedExts.includes(ext);
  });
}

async function convert(filePath) {
  const parsed = path.parse(filePath);
  const webpPath = path.join(srcDir, `${parsed.name}.webp`);
  const avifPath = path.join(srcDir, `${parsed.name}.avif`);
  const srcFullPath = path.join(srcDir, filePath);

  const hasWebp = await exists(webpPath);
  const hasAvif = await exists(avifPath);

  if (hasWebp && hasAvif) {
    console.log(`Skip ${filePath}: webp/avif already exist`);
    return;
  }

  const transformer = sharp(srcFullPath);
  const metadata = await transformer.metadata();
  const resizeOptions = { width: 800, withoutEnlargement: true };

  if (!hasWebp) {
    await transformer.clone().resize(resizeOptions).webp({ quality: 85 }).toFile(webpPath);
    console.log(`Created ${parsed.name}.webp`);
  }

  if (!hasAvif) {
    await transformer.clone().resize(resizeOptions).avif({ quality: 75 }).toFile(avifPath);
    console.log(`Created ${parsed.name}.avif`);
  }
}

async function run() {
  const files = await getFiles();
  for (const file of files) {
    await convert(file);
  }
  console.log('Image optimization complete');
}

run();