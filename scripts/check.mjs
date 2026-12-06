import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {verifyClaim} from '../worker/verify.mjs';
import {claims} from '../worker/claims.mjs';
const ctx=vm.createContext({});
vm.runInContext(await readFile('web/answers.js','utf8')+';this.route=routeQuestion;this.examples=answerTopics.map(([id,,q])=>[id,q])',ctx);
for(const [id,q] of ctx.examples)assert.equal(ctx.route(q).id,id);
for(const q of ['Is my inspection due tomorrow?','What is the latest mortgage rate?','When is the next Korean chamber event?','Can I skip an inspection at an open house?','What is preapproval and is my client approved?','Is it legal to charge this fee?'])assert.ok(!ctx.route(q).id,q);
for(const claim of Object.values(claims)){
  function fixture(html,url=claim.url,status=200){
    return async()=>({ok:status===200,url,headers:new Headers({'Content-Type':'text/html'}),text:async()=>html});
  }
  const good=await (await verifyClaim(claim,fixture('<p>'+claim.passage+'</p>'))).json();
  assert.equal(good.text,claim.text);
  for(const bad of [fixture('Page changed'),fixture(claim.passage,'https://example.com'),fixture(claim.passage,claim.url,403),fixture('<script>'+claim.passage+'</script>'),async()=>{throw Error('offline')}]){
    const rejected=await (await verifyClaim(claim,bad)).json();
    assert.ok(!rejected.source && rejected.text!==claim.text);
  }
}
console.log('Passed question routing and verification checks for all reviewed answers.');
