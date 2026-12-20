import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const [slug,title] = process.argv.slice(2);
if (!slug || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(slug) || ['app','components','lib','scripts','public','content','node_modules','out','summary','authoring','index','readme'].includes(slug.split('/')[0])) {
  console.error('Usage: npm run docs:new -- section/page-name "Page title"');
  process.exit(1);
}
const file=slug+'.md';
await mkdir(path.dirname(file),{recursive:true});
await writeFile(file,'---\ntitle: '+JSON.stringify(title)+'\n---\n\n',{flag:'wx'});
console.log('Created '+file+'. Edit it, then preview with npm run dev.');
