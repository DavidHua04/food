import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
export const LONG = 1600;
export async function listPhotos(dir = 'src/photos') {
  const all = await readdir(dir, { recursive: true, withFileTypes: true }).catch(e => { if (e.code === 'ENOENT') return []; throw e; });
  return all.filter(f => f.isFile() && f.name !== '.gitkeep').map(f => join(f.parentPath, f.name));
}
