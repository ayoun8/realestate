import './export-reviewed.mjs';
import {readFile,writeFile,mkdir,readdir,copyFile} from 'node:fs/promises';
const files={};
async function collect(dir){
  for(const file of await readdir('web/'+dir,{withFileTypes:true})){
    const name=dir+file.name;
    if(file.isDirectory())await collect(name+'/');
    else files['/'+name]=await readFile('web/'+name,'utf8');
  }
}
await collect('');
const source=async p=>(await readFile(p,'utf8')).replace('export ','');
const handler=`
const assets=${JSON.stringify(files)};
const types={css:'text/css',js:'text/javascript',html:'text/html',svg:'image/svg+xml'};
export default {async fetch(request) {
  const path=new URL(request.url).pathname;
  if(path.startsWith('/api/answer/')) {
    const key=path.slice('/api/answer/'.length);
    return verifyClaim(Object.hasOwn(claims,key)?claims[key]:null);
  }
  const key=path==='/'?'/index.html':path;
  if(!Object.hasOwn(assets,key))return new Response('Page not found',{status:404});
  return new Response(assets[key],{headers:{'Content-Type':types[key.split('.').pop()]+'; charset=utf-8','Cache-Control':'no-cache'}});
}};`;
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
await writeFile('dist/server/index.js',(await source('worker/claims.mjs'))+'\n'+(await source('worker/verify.mjs'))+'\n'+handler);
await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
