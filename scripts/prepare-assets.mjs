import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export async function prepareAssets(root) {
  const dest = path.join(root, 'public/xbook-assets');
  await mkdir(path.dirname(dest), { recursive: true });
  await rm(dest, { recursive: true, force: true });
  await cp(path.join(root, '.gitbook/assets'), dest, { recursive: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await prepareAssets(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
}
