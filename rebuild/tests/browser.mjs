import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1120,height:780}});
const errors=[];page.on("pageerror",e=>errors.push(e.message));
try{
await page.goto("http://127.0.0.1:8765/rebuild/",{waitUntil:"networkidle"});
await page.getByRole("button",{name:"Novo jogo"}).click();
await page.waitForFunction(()=>document.querySelector("#room")?.textContent.includes("A01"));
await page.screenshot({path:"rebuild-start.png"});
await page.keyboard.down("d");
await page.waitForFunction(()=>document.querySelector("#room")?.textContent.includes("A02"),{},{timeout:12000});
await page.keyboard.up("d");
await page.keyboard.press("m");
await page.getByRole("heading",{name:"Cartografia do mangue"}).waitFor();
assert.equal(await page.locator(".mapbox svg rect").count(),36);
await page.screenshot({path:"rebuild-map.png"});
await page.getByRole("button",{name:"Voltar ao jogo"}).click();
await page.keyboard.press("Tab");
await page.getByRole("heading",{name:"Formas",exact:true}).waitFor();
assert.equal(await page.locator("#forms button").count(),11);
assert.equal(await page.locator("#forms button:disabled").count(),10);
assert.deepEqual(errors,[]);
console.log("OK: inicialização, movimento, HUD, mapa, menu de formas");
}finally{await browser.close();}
