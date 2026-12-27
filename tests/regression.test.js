import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
import {test} from 'node:test';

for(const manifest of readdirSync(new URL('.',import.meta.url)).filter(name=>/^syntra-issue-\d+\.json$/.test(name))) {
  const data=JSON.parse(readFileSync(new URL(manifest,import.meta.url),'utf8'));
  for(const item of data.criteria) test(`${manifest} ${item.id}`,()=>{
    assert.match(item.path,/^src\/[a-z-]+\.js$/);
    assert.match(item.function,/^[A-Za-z_$][A-Za-z0-9_$]*$/);
    const context=createContext(Object.create(null),{codeGeneration:{strings:false,wasm:false}});
    runInContext(readFileSync(new URL('../'+item.path,import.meta.url),'utf8'),context,{timeout:250});
    const result=runInContext(`${item.function}(...${JSON.stringify(item.args)})`,context,{timeout:250});
    assert.deepEqual(JSON.parse(JSON.stringify(result)),item.expected);
  });
}
