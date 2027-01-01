import { chromium } from "/Users/disruptionengineer/Code/thinking-library/node_modules/@playwright/test/index.mjs";
const BASE="http://127.0.0.1:5173", OUT="/Users/disruptionengineer/Code/thinking-library/qa/review/shots";
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:1000},permissions:["clipboard-read","clipboard-write"]});
const p=await ctx.newPage();
const out={};

// picker on one-way-door
await p.goto(BASE+"/workbench?recipe=one-way-door",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(1200);
await p.getByRole("button",{name:/Add another part/i}).click();
await p.waitForTimeout(500);
await p.screenshot({path:OUT+"/desk-picker.png"});
out.picker = {
  head: await p.locator(".picker__group-head").allInnerTexts(),
  rows: await p.locator(".picker-row").allInnerTexts(),
};
await p.keyboard.press("Escape");
await p.waitForTimeout(300);
out.pickerEsc = { dialogs: await p.getByRole("dialog").count(), focus: await p.evaluate(()=>document.activeElement?.outerHTML?.slice(0,120)) };

// compile without brief: clear brief, compile
await p.locator("#wb-brief").fill("");
await p.waitForTimeout(300);
out.emptyBriefButtons = await p.locator("button:visible").allInnerTexts();
const compile = p.getByRole("button",{name:/Compile the run sheet/i});
out.compileEnabledEmpty = await compile.isEnabled();
// check what validation happens
await compile.click().catch(()=>{});
await p.waitForTimeout(500);
out.emptyBriefAfterCompile = { url:p.url(), toast: await p.locator(".toast").innerText().catch(()=>null), text: (await p.locator("main").innerText()).slice(0,400) };

// empty workbench, try compile
await p.goto(BASE+"/workbench",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(1000);
out.blankWorkbench = {
  buttons: await p.locator("button:visible, a.btn:visible").allInnerTexts(),
  body: (await p.locator("main").innerText()).slice(0,1200),
};
const c2=p.getByRole("button",{name:/Compile the run sheet/i});
out.blankCompileCount=await c2.count();

// hash anchor from home
await p.goto(BASE+"/",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(1000);
await p.locator('a.hero__rules-link').click();
await p.waitForTimeout(800);
out.hashAnchor = { url:p.url(), scrollY: await p.evaluate(()=>window.scrollY), rulesTop: await p.locator("#rules").evaluate(el=>Math.round(el.getBoundingClientRect().top)) };

// about TOC anchor
await p.goto(BASE+"/about",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(800);
await p.locator(".about-toc a").nth(3).click();
await p.waitForTimeout(800);
out.aboutToc = { url:p.url(), scrollY: await p.evaluate(()=>window.scrollY), rulesTop: await p.locator("#rules").evaluate(el=>Math.round(el.getBoundingClientRect().top)) };

// library search nice-to-haves
await p.goto(BASE+"/library",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(800);
await p.getByRole("searchbox").fill("frame");
await p.waitForTimeout(300);
out.librarySearchFrame = await p.locator(".part-card").allInnerTexts();
out.libSearchClear = await p.locator(".lib-search__clear").count();
await p.getByRole("searchbox").press("Escape");
await p.waitForTimeout(200);
out.libAfterEsc = await p.getByRole("searchbox").inputValue();

// part page: every part specimen label
await p.goto(BASE+"/parts/premortem",{waitUntil:"domcontentloaded"});
await p.waitForTimeout(800);
out.partPremortemSpecLabel = await p.locator(".part-hero__plate").innerText().catch(()=>null);
out.partSpecimenNo = await p.locator("text=/SPECIMEN NO\\./").first().innerText().catch(()=>null);

// links scan from all pages
const internal = new Set();
for (const r of ["/","/library","/parts/frame","/stacks","/specimen","/about","/workbench"]) {
  await p.goto(BASE+r,{waitUntil:"domcontentloaded"});
  await p.waitForTimeout(600);
  const hs = await p.locator("a[href]").evaluateAll(els=>els.map(e=>e.getAttribute("href")));
  hs.filter(h=>h && (h.startsWith("/")||h.startsWith("#"))).forEach(h=>internal.add(h.split("#")[0]||r));
}
out.internalLinks = [...internal];
out.linkStatus = {};
for (const h of [...internal].filter(h=>h.startsWith("/"))) {
  const res=await p.request.get(BASE+h);
  out.linkStatus[h]=res.status();
}

console.log(JSON.stringify(out,null,1));
await b.close();
