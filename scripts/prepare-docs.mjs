import { readdir, readFile, writeFile, mkdir, rm, cp, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { toMarkdown } from 'mdast-util-to-markdown';
import { gfmToMarkdown } from 'mdast-util-gfm';
import { mdxToMarkdown } from 'mdast-util-mdx';
import { parse as parseYaml } from 'yaml';

const parser = unified().use(remarkParse).use(remarkGfm);
const posix = path.posix;
const assetRoot = '.gitbook/assets';
const skip = new Set(['node_modules','app','components','lib','scripts','public','content','out','.next','.source','.git','.github','.gitbook']);
const exclude = new Set(['SUMMARY.md','AUTHORING.md']);
const encodePath = value => value.split('/').map(encodeURIComponent).join('/');
const decode = value => { try { return decodeURIComponent(value); } catch { return value; } };
const escapeLabel = value => value.replace(/[[\]\\]/g, '\\$&');
const plain = value => value.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const attr = (tag, name) => tag.match(new RegExp('(?:^|\\s)' + name + '="([^"]*)"','i'))?.[1] ?? '';
export const generatedPath = file => file.replace(/(^|\/)README\.md$/i,'$1index.md').replace(/\.md$/i,'.mdx');

async function walk(root, relative = '') {
  const results = [];
  for (const item of await readdir(path.join(root,relative),{withFileTypes:true})) {
    if (!relative && skip.has(item.name)) continue;
    if (item.name.startsWith('.')) continue;
    const name = posix.join(relative,item.name);
    if (item.isDirectory()) results.push(...await walk(root,name));
    else if (item.isFile() && /\.md$/i.test(name) && !exclude.has(name)) results.push(name);
  }
  return results.sort();
}
function splitFrontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return [{},text];
  return [parseYaml(match[1]) ?? {},text.slice(match[0].length)];
}
function convertGitbook(text) {
  // Preserve fenced code verbatim; only convert markup in prose.
  const parts = text.split(/(^[ \t]*`{3,}[^\n]*\n[\s\S]*?^[ \t]*`{3,}[ \t]*(?:\n|$)|^[ \t]*~{3,}[^\n]*\n[\s\S]*?^[ \t]*~{3,}[ \t]*(?:\n|$))/gm);
  return parts.map((part,i) => {
    if (i % 2) return part;
    return part
      .replace(/{%\s*file\s+src="([^"]+)"\s*%}/g,(_,url)=>'\n\n['+escapeLabel(plain(posix.basename(url)))+'](<'+url+'>)\n\n')
      .replace(/{%\s*hint(?:\s+style="([^"]+)")?\s*%}/g,(_,style)=>'\n\n**'+(style === 'warning' ? 'Warning' : style === 'danger' ? 'Caution' : style === 'success' ? 'Note' : 'Information')+'**\n\n')
      .replace(/{%\s*(?:endhint|content-ref[^%]*|endcontent-ref|code[^%]*|endcode)\s*%}/g,'\n')
      .replace(/<figure\b[^>]*>([\s\S]*?)<\/figure>/gi,(_,body)=>{
        const caption = plain(body.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1] ?? '').trim();
        const images = [...body.matchAll(/<img\b[^>]*>/gi)].map(([tag])=>'!['+escapeLabel(plain(attr(tag,'alt')) || caption)+'](<'+attr(tag,'src')+'>)');
        return '\n\n'+images.join('\n\n')+(caption?'\n\n*'+caption+'*':'')+'\n\n';
      })
      .replace(/<img\b[^>]*>/gi,tag=>'!['+escapeLabel(plain(attr(tag,'alt')))+'](<'+attr(tag,'src')+'>)')
      .replace(/<\/?(?:div|p|figcaption)\b[^>]*>/gi,'\n')
      .replace(/<\/?mark\b[^>]*>/gi,'')
      .replace(/<br\s*\/?>/gi,'\n');
  }).join('');
}
function traverse(node, visit) {
  visit(node);
  if (node.children) for (const child of node.children) traverse(child,visit);
}
function route(file) {
  const target = generatedPath(file).replace(/\.mdx$/,'').replace(/(^|\/)index$/,'');
  return '/' + encodePath(target.replace(/\/$/,'')) + (target && !target.endsWith('/') ? '/' : '');
}
export function convert(file, input, inventory, basePath = '') {
  const [meta, raw] = splitFrontMatter(input);
  const tree = parser.parse(convertGitbook(raw));
  const first = tree.children.findIndex(n => n.type === 'heading' && n.depth === 1);
  const heading = first >= 0 ? tree.children[first] : null;
  const title = meta.title || (heading ? heading.children.map(n=>n.value ?? '').join('').trim() : '') || posix.basename(file,'.md');
  if (heading && title && !meta.title) tree.children.splice(first,1);
  const errors = [];
  const assets = new Set();
  traverse(tree,node=>{
    if (node.type === 'html') { node.type='text'; }
    if (!['link','image','definition'].includes(node.type)) return;
    let url = node.url;
    if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url)) return;
    const split = url.match(/^([^?#]*)([?#].*)?$/);
    if (!split || !split[1]) return;
    const [_, part, suffix=''] = split;
    const target = posix.normalize(part.startsWith('/') ? decode(part.slice(1)) : posix.join(posix.dirname(file),decode(part)));
    if (target.startsWith(assetRoot + '/')) {
      if (!inventory.has(target)) errors.push(file+': missing asset '+target);
      assets.add(target);
      node.url = (node.type === 'image' ? '' : basePath) + '/xbook-assets/' + encodePath(target.slice(assetRoot.length+1)) + suffix;
      return;
    }
    if (inventory.has(target) && /\.md$/i.test(target)) {
      const from = posix.dirname(generatedPath(file));
      node.url = posix.relative(from,generatedPath(target)) + suffix;
      return;
    }
    if (/\.md$/i.test(target) || node.type === 'image') errors.push(file+': unresolved local reference '+url);
  });
  if (typeof meta.cover === 'string' && /^https:\/\//.test(meta.cover)) {
    tree.children.unshift({type:'paragraph',children:[{type:'image',url:meta.cover,alt:''}]});
  }
  const front = ['---','title: '+JSON.stringify(title)];
  if (typeof meta.description === 'string') front.push('description: '+JSON.stringify(meta.description));
  front.push('---','');
  return {content:front.join('\n')+'\n'+toMarkdown(tree,{extensions:[gfmToMarkdown(),mdxToMarkdown()]}),errors,assets};
}

export async function prepare(root, basePath = '') {
  const pages = await walk(root);
  const assets = new Set();
  for (const item of await readdir(path.join(root,assetRoot),{recursive:true,withFileTypes:true})) {
    if (item.isFile()) assets.add(posix.join(assetRoot,path.relative(path.join(root,assetRoot),path.join(item.parentPath,item.name)).split(path.sep).join('/')));
  }
  const inventory = new Set([...pages,...assets]);
  const output = path.join(root,'content/docs');
  const publicAssets = path.join(root,'public/xbook-assets');
  const converted = new Map();
  const failures=[];
  const dirs=new Map();
  function ensureDir(dir) {
    if (!dirs.has(dir)) dirs.set(dir,{pages:new Set(),title:dir === '.' ? 'XBook' : posix.basename(dir).replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())});
    return dirs.get(dir);
  }
  function addPage(file) {
    const dest = generatedPath(file);
    let dir=posix.dirname(dest);
    ensureDir(dir).pages.add(posix.basename(dest,'.mdx'));
    while(dir!=='.') {
      const parent=posix.dirname(dir);
      ensureDir(parent).pages.add(posix.basename(dir));
      dir=parent;
    }
  }
  for (const file of pages) {
    const result=convert(file,await readFile(path.join(root,file),'utf8'),inventory,basePath);
    failures.push(...result.errors);
    if(converted.has(generatedPath(file))) failures.push('Conflicting documentation path: '+generatedPath(file));
    converted.set(generatedPath(file),result.content);
  }
  // SUMMARY.md controls order; remaining pages (including new docs) are appended.
  const summary = await readFile(path.join(root,'SUMMARY.md'),'utf8');
  for(const match of summary.matchAll(/^\s*[-*]\s+\[(.*?)\]\(([^)]+)\)/gm)) {
    const file=decode(match[2].replace(/^<|>$/g,''));
    if (!inventory.has(file)) { failures.push('SUMMARY.md: missing page '+file); continue; }
    addPage(file);
    if (/\/README\.md$/i.test(file)) ensureDir(posix.dirname(file)).title=match[1];
  }
  for(const file of pages) addPage(file);
  for(const [dir,info] of dirs) {
    if(info.pages.has('index')) info.pages=new Set(['index',...info.pages]);
  }
  if(failures.length) throw new Error(failures.join('\n'));
  // Never modify the original source or assets.
  await rm(output,{recursive:true,force:true});
  await rm(publicAssets,{recursive:true,force:true});
  for(const [file,value] of converted) {
    const destination=path.join(output,file);
    await mkdir(path.dirname(destination),{recursive:true});
    await writeFile(destination,value);
  }
  for(const [dir,info] of dirs) {
    await mkdir(path.join(output,dir),{recursive:true});
    await writeFile(path.join(output,dir,'meta.json'),JSON.stringify({title:info.title,pages:[...info.pages]},null,2)+'\n');
  }
  await cp(path.join(root,assetRoot),publicAssets,{recursive:true});
  for(const file of assets) {
    const dest=path.join(publicAssets,file.slice(assetRoot.length+1));
    if((await stat(dest)).size !== (await stat(path.join(root,file))).size) throw new Error('Asset copy mismatch: '+file);
  }
  return {pages:converted.size,assets:assets.size};
}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
  const base=process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.GITHUB_ACTIONS==='true'&&process.env.GITHUB_REPOSITORY?'/'+process.env.GITHUB_REPOSITORY.split('/')[1]:'');
  console.log('Prepared XBook:',await prepare(root,base));
}
