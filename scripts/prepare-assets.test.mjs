import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { prepareAssets } from './prepare-assets.mjs';
test('copies even filenames with spaces and preserves bytes',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'xbook-assets-'));
  try {
    await mkdir(path.join(root,'.gitbook/assets'),{recursive:true});
    await writeFile(path.join(root,'.gitbook/assets/image (1).png'),Buffer.from([1,2,3]));
    await prepareAssets(root);
    assert.deepEqual(await readFile(path.join(root,'public/xbook-assets/image (1).png')),Buffer.from([1,2,3]));
  } finally { await rm(root,{recursive:true,force:true}); }
});
