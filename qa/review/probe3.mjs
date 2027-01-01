import { chromium } from "/Users/disruptionengineer/Code/thinking-library/node_modules/@playwright/test/index.mjs";
const BASE="http://127.0.0.1:5173";
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const p=await ctx.newPage();
await p.goto(BASE+"/",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(1000);
await p.getByRole("button",{name:/Menu/i}).click();
await p.waitForTimeout(400);
const seq=[];
for (let i=0;i<10;i++){ await p.keyboard.press("Tab"); seq.push(await p.evaluate(()=>{const a=document.activeElement; return (a?.tagName||"")+" "+(a?.innerText||a?.getAttribute("aria-label")||"").trim().slice(0,30).replace(/\s+/g," ");})); }
console.log("TAB SEQ", JSON.stringify(seq));
// live checks
await p.goto(BASE+"/specimen",{waitUntil:"domcontentloaded"}); await p.waitForTimeout(800);
console.log("SPECIMEN TIME:", (await p.locator("main").innerText()).split("\n").filter(l=>/min/i.test(l)).slice(0,5));
await p.goto(BASE+"/about",{waitUntil:"domcontentloaded"}); await p.waitForTimeout(800);
console.log("ABOUT has two-to-six:", (await p.locator("main").innerText()).includes("Two to six is usually enough"));
await p.goto(BASE+"/workbench?recipe=one-way-door",{waitUntil:"domcontentloaded"}); await p.waitForTimeout(1000);
console.log("WB time:", await p.locator("main").innerText().then(t=>t.match(/\d+\nPARTS\n\d+\nMIN/)?.[0]));
console.log("WB in-crux:", await p.locator(".wb-item").nth(3).innerText());
console.log("WB connector:", await p.locator(".wb-connector").nth(2).innerText());
await b.close();
