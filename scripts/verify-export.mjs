import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import redirects from './legacy-routes.json' with {type:'json'};
import { decodeAttribute, verifyRedirect, hasFragment } from './verify-urls.mjs';

const out = 'dist';
const base = '/0x636a';
const origin = 'https://0x636a-sec.github.io';
const walk = async dir => (await readdir(dir,{recursive:true,withFileTypes:true})).filter(x=>x.isFile()).map(x=>path.join(x.parentPath,x.name));
const exists=async p=>{try{return (await stat(p)).isFile()}catch{return false}};
const assets = await walk('.gitbook/assets');
for (const asset of assets) {
  const rel=path.relative('.gitbook/assets',asset);
  const target=path.join(out,'xbook-assets',rel);
  assert.deepEqual(await readFile(target),await readFile(asset),'Asset bytes differ: '+rel);
}
const htmlFiles=(await walk(out)).filter(p=>p.endsWith('.html'));
const htmlCache=new Map();
async function loadHtml(file) {
  if (!htmlCache.has(file)) htmlCache.set(file,await readFile(file,'utf8'));
  return htmlCache.get(file);
}
async function resolveFile(url) {
  assert(url.pathname.startsWith(base+'/'),'Local URL lacks Pages base: '+url.href);
  const local=path.join(out,decodeURIComponent(url.pathname.slice(base.length)));
  for (const candidate of [local,path.join(local,'index.html'),local+'.html']) {
    if (await exists(candidate)) return candidate;
  }
  return null;
}
const missing=new Set();
let urls=0, fragments=0;
for (const html of htmlFiles) {
  const source=await loadHtml(html);
  const route=path.relative(out,html).replace(/(?:^|\/)index\.html$/, '/');
  const pageUrl=origin+base+'/'+route.replace(/^\//,'');
  for(const match of source.matchAll(/<(?:[a-z][\w:-]*)\b[^<>]*?\b(?:href|src)="([^"]*)"[^<>]*>/gi)) {
    const value=decodeAttribute(match[1]);
    if (!value || value==='#' || /^(?:data|mailto|tel|javascript):/i.test(value)) continue;
    const url=new URL(value,pageUrl);
    if (url.origin!==origin) continue;
    // Astro emits a canonical /404/ for its standalone GitHub Pages error document.
    if (html===path.join(out,'404.html') && url.pathname===base+'/404/' && /^<link rel="canonical"/i.test(match[0])) continue;
    urls++;
    if (!url.pathname.startsWith(base+'/')) {missing.add(url.pathname+' (missing Pages base)'); continue;}
    const file=await resolveFile(url);
    if (!file) {missing.add(url.pathname); continue;}
    if (url.hash && file.endsWith('.html')) {
      fragments++;
      if (!hasFragment(await loadHtml(file),url.hash)) missing.add(url.pathname+url.hash);
    }
  }
}
for(const [old,target] of Object.entries(redirects)) {
  const redirectPage=path.join(out,old,'index.html');
  assert(await exists(redirectPage),'Missing redirect: '+old);
  const url=new URL(base+target,origin);
  assert(!Object.hasOwn(redirects,url.pathname.slice(base.length)),'Redirect chain: '+old);
  const file=await resolveFile(url);
  assert(file,'Missing redirect target: '+target);
  verifyRedirect(await loadHtml(redirectPage),base+target,await loadHtml(file));
}
assert.equal(missing.size,0,'Broken exported URLs: '+[...missing].join(', '));
assert(await exists(path.join(out,'pagefind/pagefind.js')),'Missing Pagefind search index');
console.log('Verified '+assets.length+' original assets, '+Object.keys(redirects).length+' redirects, '+urls+' local references, and '+fragments+' fragment references.');
