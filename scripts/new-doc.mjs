import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const [slug,title] = process.argv.slice(2);
if (!slug || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)+$/.test(slug) || !['infrastructure','security-labs'].includes(slug.split('/')[0])) {
  console.error('Usage: npm run docs:new -- infrastructure/section/page-name "Page title"');
  process.exit(1);
}
const file=path.join('src/content/docs',slug+'.md');
await mkdir(path.dirname(file),{recursive:true});
await writeFile(file,'---\ntitle: '+JSON.stringify(title)+'\n---\n\n',{flag:'wx'});
console.log('Created '+file+'. Edit the Markdown, then preview with npm run dev.');
