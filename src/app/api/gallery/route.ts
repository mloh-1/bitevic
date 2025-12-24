import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const GALLERY_DIR = path.join(process.cwd(), 'public', 'images', 'gallery');
const VALID_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif'];

export async function GET() {
  try {
    // Check if gallery directory exists
    if (!fs.existsSync(GALLERY_DIR)) {
      fs.mkdirSync(GALLERY_DIR, { recursive: true });
      return NextResponse.json({ images: [] });
    }

    // Read all files from gallery directory
    const files = fs.readdirSync(GALLERY_DIR);

    // Filter for valid image files
    const images = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        return VALID_EXTENSIONS.includes(ext);
      })
      .map((file) => ({
        src: `/images/gallery/${file}`,
        name: path.basename(file, path.extname(file)).replace(/[-_]/g, ' '),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    return NextResponse.json({ images });
  } catch (error) {
    console.error('Error reading gallery:', error);
    return NextResponse.json({ images: [], error: 'Failed to load gallery' }, { status: 500 });
  }
}
