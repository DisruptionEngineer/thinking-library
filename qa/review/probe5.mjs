import { chromium } from "/Users/disruptionengineer/Code/thinking-library/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();
for (const vp of [{width:1440,height:1000},{width:390,height:844}]) {
  const ctx=await b.newContext({viewport:vp});
  const p=await ctx.newPage();
  await p.goto("http://127.0.0.1:5173/workbench",{waitUntil:"domcontentloaded"});
  await p.waitForTimeout(900);
  await p.locator("#wb-brief").fill("Should we hire a full-time designer?");
  await p.waitForTimeout(600);
  console.log(vp.width, await p.evaluate(()=>{
    const s=document.querySelector(".wb-suggest"); const r=s?.getBoundingClientRect();
    return {top:r?Math.round(r.top):null, bottom:r?Math.round(r.bottom):null, scrollY:Math.round(scrollY), h:innerHeight, visible: r ? r.top < innerHeight && r.bottom > 0 : false};
  }));
  await ctx.close();
}
await b.close();
