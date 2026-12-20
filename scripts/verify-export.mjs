import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import redirects from './legacy-routes.json' with {type:'json'};

const out = 'dist';
const base = '/xti4n';
const walk = async dir => (await readdir(dir,{recursive:true,withFileTypes:true})).filter(x=>x.isFile()).map(x=>path.join(x.parentPath,x.name));
const assets = await walk('.gitbook/assets');
for (const asset of assets) {
  const rel=path.relative('.gitbook/assets',asset);
  const target=path.join(out,'xbook-assets',rel);
  assert.deepEqual(await readFile(target),await readFile(asset),'Asset bytes differ: '+rel);
}
const exists=async p=>{try{return (await stat(p)).isFile()}catch{return false}};
const missing=new Set();
let urls=0;
for (const html of (await walk(out)).filter(p=>p.endsWith('.html'))) {
  const source=await readFile(html,'utf8');
  for(const match of source.matchAll(/\b(?:href|src)="(\/xti4n[^"]*)"/g)) {
    const pathname=decodeURIComponent(new URL(match[1],'https://cjacobe92.github.io').pathname);
    const local=path.join(out,pathname.slice(base.length));
    urls++;
    if (!await exists(local) && !await exists(path.join(local,'index.html')) && !await exists(local+'.html')) missing.add(pathname);
  }
}
for(const [old,target] of Object.entries(redirects)) {
  const redirectPage=path.join(out,old,'index.html');
  assert(await exists(redirectPage),'Missing redirect: '+old);
  assert((await readFile(redirectPage,'utf8')).includes('url='+base+target),'Invalid redirect destination: '+old);
  assert(await exists(path.join(out,target,'index.html')),'Missing redirect target: '+target);
}
assert.equal(missing.size,0,'Broken exported URLs: '+[...missing].join(', '));
assert(await exists(path.join(out,'pagefind/pagefind.js')),'Missing Pagefind search index');
console.log('Verified '+assets.length+' original assets, '+Object.keys(redirects).length+' legacy routes, and '+urls+' local references.');
