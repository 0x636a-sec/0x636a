import test from 'node:test';
import assert from 'node:assert/strict';
import { convert, generatedPath, prepare } from './prepare-docs.mjs';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

test('source mapping and local asset links retain paths',()=>{
  const files=new Set(['section/README.md','section/child.md','.gitbook/assets/image (1).png']);
  const result=convert('section/README.md','# Heading\n\n<figure><img src="../.gitbook/assets/image (1).png" alt=""><figcaption>Example</figcaption></figure>\n\n[Child](child.md)\n\nLiteral {value} and <placeholder>.\n\n```text\n{% raw %}\n```\n',files,'/xti4n');
  assert.deepEqual(result.errors,[]);
  assert.equal(generatedPath('section/README.md'),'section/index.mdx');
  assert.match(result.content,/title: "Heading"/);
  assert.match(result.content,/\/xbook-assets\/image/);
  assert.match(result.content,/child\.mdx/);
  assert.match(result.content,/Example/);
  assert.match(result.content,/{% raw %}/);
});
test('missing local image is reported',()=>{
  assert.equal(convert('README.md','# Home\n\n![Example](.gitbook/assets/not-found.png)',new Set()).errors.length,1);
});
test('preparation preserves original source and adds unlisted docs',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'xbook-'));
  try {
    await mkdir(path.join(root,'.gitbook/assets'),{recursive:true});
    await mkdir(path.join(root,'section'));
    await writeFile(path.join(root,'README.md'),'# Home\n');
    await writeFile(path.join(root,'SUMMARY.md'),'# Contents\n\n* [Home](README.md)\n');
    await writeFile(path.join(root,'section','new.md'),'# New\n');
    await writeFile(path.join(root,'.gitbook/assets','image.png'),Buffer.from([1,2,3]));
    assert.deepEqual(await prepare(root),{pages:2,assets:1});
    assert.equal(await readFile(path.join(root,'README.md'),'utf8'),'# Home\n');
    assert.deepEqual(await readFile(path.join(root,'public/xbook-assets/image.png')),Buffer.from([1,2,3]));
    assert.match(await readFile(path.join(root,'content/docs/section/meta.json'),'utf8'),/"new"/);
  } finally { await rm(root,{recursive:true,force:true}); }
});
