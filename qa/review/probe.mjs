import { chromium } from "/Users/disruptionengineer/Code/thinking-library/node_modules/@playwright/test/index.mjs";
const BASE="http://127.0.0.1:5173";
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:1000}});
const p=await ctx.newPage();
const out={};
for (const brief of ["Should I reply to Sam now?", "Is it raining?", "What should we have for lunch?", "Why is my coffee cold?", "Can I skip the gym today?", "Should I take the 3pm train or the 4pm?"]) {
  await p.goto(BASE+"/workbench", {waitUntil:"networkidle"});
  await p.locator("#wb-brief").fill(brief);
  await p.waitForTimeout(500);
  out[brief]={
    suggest: await p.locator(".wb-suggest").innerText().catch(()=>"(no suggestion panel)"),
    stackName: await p.locator(".wb-stack-name").innerText().catch(()=>null),
    count: await p.locator(".wb-item").count(),
    toast: await p.locator(".toast").innerText().catch(()=>null),
  };
  if (brief.startsWith("Should I reply")) await p.screenshot({path:"/Users/disruptionengineer/Code/thinking-library/qa/review/shots/desk-wb-trivial.png"});
}
console.log(JSON.stringify(out,null,1));
await b.close();
