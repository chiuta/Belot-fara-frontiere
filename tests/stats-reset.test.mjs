// Resetarea statisticilor locale (Belot). Rulare: node tests/stats-reset.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const seed = JSON.stringify({romanian: {played: 5, won: 3, lost: 2}});
const {browser, page, st} = await launch({reducedMotion: "reduce", init: `try{localStorage.setItem('bff_stats', ${JSON.stringify(seed)})}catch(e){}`});
await page.waitForTimeout(1000);
await page.click("#tab-play").catch(() => {});
const line = () => page.textContent("#statsline");
const key = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("bff_stats") || "{}")));
check("butonul există, are text și e focusabil", await page.$eval("#statsreset", b => b.textContent.trim().length > 3 && b.tabIndex >= 0));
await page.evaluate(() => { const o = {}; const v = (window.B || {}).VARIANTS; Object.keys(v || {}).forEach(k => o[k] = {played: 4, won: 2, lost: 2}); localStorage.setItem("bff_stats", JSON.stringify(o)); });
await page.reload(); await page.waitForTimeout(800);
await page.evaluate(() => document.querySelector("#statsreset").click());
await page.waitForTimeout(300);
await page.waitForSelector("dialog[open].fff-dlg", {state: "attached"}); check("apare confirmare (nu se șterge direct)", (await page.evaluate(() => localStorage.getItem("bff_stats"))) !== "{}");
await page.keyboard.press("Escape"); await page.waitForTimeout(300);
check("Anulare păstrează datele", (await page.evaluate(() => localStorage.getItem("bff_stats"))) !== "{}");
await page.evaluate(() => document.querySelector("#statsreset").click()); await page.waitForTimeout(300);
await page.waitForSelector("dialog[open].fff-dlg"); { const bs = await page.$$("dialog[open].fff-dlg button"); await bs[bs.length - 1].click(); }
await page.waitForTimeout(400);
check("după confirmare: stocarea e golită", await page.evaluate(() => localStorage.getItem("bff_stats")) === "{}");
check("linia de statistici arată 0 meciuri", /\b0\b/.test(await line()), await line());
check("0 erori/CSP/rețea", st.errs.length === 0 && st.net.length === 0, [st.errs, st.net]);
await browser.close(); summary();
